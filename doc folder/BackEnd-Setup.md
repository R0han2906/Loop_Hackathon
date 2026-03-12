# Krishi Mitra — Backend Setup Guide

**Stack:** Node.js + Express.js + MongoDB Atlas + JWT  
**Deployment:** Railway  
**Backend Root:** `/server`  
**API Base URL (local):** `http://localhost:5000`  
**API Base URL (production):** `https://your-app.up.railway.app`

---

## Prerequisites

| Tool | Minimum Version | Check Command |
|------|----------------|---------------|
| Node.js | v18.0.0+ | `node -v` |
| npm | v9.0.0+ | `npm -v` |
| Git | Any recent | `git --version` |
| MongoDB Atlas Account | Free tier works | atlas.mongodb.com |

---

## 1. Navigate to the Server Directory

The backend lives inside the `/server` folder of the same repo. Always run backend commands from here:

```bash
cd server
```

Every command in this guide assumes you are inside `/server` unless stated otherwise.

---

## 2. Install Dependencies

```bash
npm install
```

This installs:

| Package | Purpose |
|---------|---------|
| `express` | Web server framework |
| `mongoose` | MongoDB object modelling |
| `bcryptjs` | Password hashing |
| `jsonwebtoken` | JWT generation and verification |
| `cors` | Cross-origin request handling |
| `dotenv` | Environment variable loading |
| `nodemon` | Auto-restart during development |

---

## 3. Environment Configuration

Create a `.env` file inside the `/server` directory:

```bash
touch .env
```

Add the following variables:

```env
# ── Server ──────────────────────────────────
PORT=5000
NODE_ENV=development

# ── MongoDB Atlas ────────────────────────────
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/krishi_mitra?retryWrites=true&w=majority

# ── JWT Auth ─────────────────────────────────
JWT_SECRET=your-super-secret-jwt-key-minimum-32-chars
JWT_EXPIRES_IN=7d

# ── Frontend Origin (CORS whitelist) ─────────
CLIENT_URL=http://localhost:5173
CLIENT_URL_PROD=https://krishi-mitra-blond.vercel.app

# ── Anthropic Claude (optional if proxying) ──
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

> **Never commit `.env` to Git.** It is already listed in `.gitignore`. Use `.env.example` (without real values) for team sharing.

### Create `.env.example` for the team

```bash
cat > .env.example << 'EOF'
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/krishi_mitra
JWT_SECRET=replace-with-strong-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
CLIENT_URL_PROD=https://your-vercel-app.vercel.app
ANTHROPIC_API_KEY=sk-ant-replace-with-your-key
EOF
```

---

## 4. MongoDB Atlas Setup

### Step 1 — Create a free cluster

1. Go to [atlas.mongodb.com](https://atlas.mongodb.com)
2. Sign up or log in
3. Click **Build a Database** → choose **M0 Free Tier**
4. Select a region close to India: `AWS / Mumbai (ap-south-1)` recommended
5. Name your cluster: `krishi-mitra-cluster`

### Step 2 — Create a database user

1. Go to **Database Access** → **Add New Database User**
2. Authentication method: **Password**
3. Username: `krishimitra_admin`
4. Password: generate a strong password (save it)
5. Role: **Read and Write to Any Database**
6. Click **Add User**

### Step 3 — Whitelist your IP

1. Go to **Network Access** → **Add IP Address**
2. For development: click **Allow Access from Anywhere** (`0.0.0.0/0`)
3. For production: add Railway's static IPs (or keep `0.0.0.0/0` for simplicity)

### Step 4 — Get your connection string

1. Go to **Database** → **Connect** → **Connect your application**
2. Driver: **Node.js**, Version: **5.5 or later**
3. Copy the connection string — it looks like:
```
mongodb+srv://krishimitra_admin:<password>@krishi-mitra-cluster.xxxxx.mongodb.net/
```
4. Replace `<password>` with your actual password
5. Add the database name at the end:
```
mongodb+srv://krishimitra_admin:yourpassword@krishi-mitra-cluster.xxxxx.mongodb.net/krishi_mitra?retryWrites=true&w=majority
```
6. Paste this as `MONGO_URI` in your `.env`

---

## 5. Server File Structure

```
server/
├── index.js                  ← Entry point, Express app setup
├── package.json
├── .env                      ← Your env file (not committed)
├── .env.example              ← Template (committed)
├── config/
│   └── db.js                 ← MongoDB connection logic
├── models/
│   ├── User.js               ← Farmer account schema
│   └── Chat.js               ← Chat history schema
├── routes/
│   ├── auth.js               ← /api/auth/* endpoints
│   └── chat.js               ← /api/chat/* endpoints
└── middleware/
    └── authMiddleware.js     ← JWT token verification
```

---

## 6. Key File References

### `config/db.js` — Database connection

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

### `index.js` — Server entry point (verified CORS config)

```javascript
const express = require('express');
const cors    = require('cors');
const dotenv  = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

// ── CORS ──────────────────────────────────────
app.use(cors({
  origin: [
    'http://localhost:5173',
    process.env.CLIENT_URL_PROD,
    /\.vercel\.app$/,
  ],
  credentials: true,
}));

// ── Middleware ────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/chat', require('./routes/chat'));

// ── Health check ──────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Start ─────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### `middleware/authMiddleware.js` — Protect routes

```javascript
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorised, no token' });
  }

  try {
    const token   = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user      = decoded;
    next();
  } catch {
    return res.status(401).json({ message: 'Token expired or invalid' });
  }
};

module.exports = { protect };
```

---

## 7. API Routes Reference

### Auth Routes — `/api/auth`

| Method | Endpoint | Body | Auth | Description |
|--------|----------|------|------|-------------|
| POST | `/api/auth/signup` | `{ name, email, password, mobile }` | None | Register new farmer |
| POST | `/api/auth/signin` | `{ email, password }` | None | Login, returns JWT |
| GET | `/api/auth/me` | — | Bearer token | Get current user profile |

### Chat Routes — `/api/chat`

| Method | Endpoint | Body | Auth | Description |
|--------|----------|------|------|-------------|
| POST | `/api/chat/send` | `{ message, context }` | Bearer token | Send message, get AI reply |
| GET | `/api/chat/history` | — | Bearer token | Fetch past chat history |
| DELETE | `/api/chat/clear` | — | Bearer token | Clear chat history |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Returns server status and timestamp |

---

## 8. MongoDB Data Models

### User Model — `models/User.js`

```javascript
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  mobile:    { type: String, unique: true, sparse: true },
  password:  { type: String, required: true },

  // Farm profile (filled during onboarding)
  state:         String,
  district:      String,
  village:       String,
  landSize:      Number,
  landUnit:      { type: String, enum: ['acres', 'hectares', 'bigha'], default: 'acres' },
  landOwnership: String,
  selectedCrops: [String],
  irrigation:    [String],
  category:      String,
  annualIncome:  Number,
  gender:        String,
  age:           Number,
  profileImage:  String,
  documents:     [{ type: String, url: String, verified: Boolean }],

  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare entered password to hash
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

### Chat Model — `models/Chat.js`

```javascript
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  role:      { type: String, enum: ['user', 'assistant'], required: true },
  content:   { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const chatSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  messages: [messageSchema],
  context:  String,  // scheme name if coming from SchemeDetail
}, { timestamps: true });

module.exports = mongoose.model('Chat', chatSchema);
```

---

## 9. Run the Server Locally

### Development mode (auto-restart on file changes)

```bash
npm run dev
```

### Production mode

```bash
npm start
```

### Expected output on successful start

```
MongoDB Connected: krishi-mitra-cluster.xxxxx.mongodb.net
Server running on port 5000
```

### Verify the server is running

```bash
curl http://localhost:5000/health
```

Expected response:
```json
{ "status": "ok", "timestamp": "2025-03-11T10:00:00.000Z" }
```

---

## 10. Available Scripts

Add these to `server/package.json` if not already present:

```json
{
  "scripts": {
    "start":      "node index.js",
    "dev":        "nodemon index.js",
    "lint":       "eslint . --ext .js",
    "test:health":"curl http://localhost:5000/health"
  }
}
```

| Command | Description |
|---------|-------------|
| `npm start` | Run server in production mode |
| `npm run dev` | Run with nodemon (auto-restart) |
| `npm run lint` | Lint all JS files |

---

## 11. Database Seeding (Optional)

There are no formal migrations since MongoDB is schema-less. However, to seed an initial test user for development:

Create `server/scripts/seed.js`:

```javascript
require('dotenv').config();
const mongoose = require('mongoose');
const User     = require('../models/User');
const connectDB = require('../config/db');

const seed = async () => {
  await connectDB();

  await User.deleteOne({ email: 'test@krishimitra.com' });

  await User.create({
    name:          'Ramesh Kumar',
    email:         'test@krishimitra.com',
    mobile:        '9876543210',
    password:      'Test@1234',
    state:         'Bihar',
    district:      'Patna',
    landSize:      3.5,
    landUnit:      'acres',
    selectedCrops: ['Wheat', 'Rice'],
    irrigation:    ['Canal'],
    category:      'General',
    annualIncome:  80000,
    gender:        'Male',
    age:           52,
  });

  console.log('Test user created: test@krishimitra.com / Test@1234');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
```

Run it:

```bash
node scripts/seed.js
```

---

## 12. Deploy to Railway

### Step 1 — Install Railway CLI

```bash
npm install -g @railway/cli
railway login
```

### Step 2 — Initialise Railway in the server directory

```bash
cd server
railway init
```

Select **Empty Project** and name it `krishi-mitra-backend`.

### Step 3 — Set environment variables on Railway

Go to **Railway Dashboard → Project → Variables** and add all variables from your `.env`:

```
PORT                = 5000
NODE_ENV            = production
MONGO_URI           = mongodb+srv://...
JWT_SECRET          = your-secret
JWT_EXPIRES_IN      = 7d
CLIENT_URL_PROD     = https://krishi-mitra-blond.vercel.app
ANTHROPIC_API_KEY   = sk-ant-...
```

> Railway automatically injects `PORT` — you can let Railway manage this or set it explicitly to 5000.

### Step 4 — Configure the root directory

In Railway Dashboard → **Settings → Source** set:
```
Root Directory: server
```

This tells Railway to run `npm start` from inside `/server`, not the repo root.

### Step 5 — Deploy

```bash
railway up
```

Or push to `main` branch if you have GitHub auto-deploy connected.

### Step 6 — Get your Railway URL

Railway gives you a URL like:
```
https://krishi-mitra-backend.up.railway.app
```

Update Vercel's `VITE_API_URL` environment variable with this URL and redeploy the frontend.

---

## 13. Update Frontend to Use Railway URL

In your Vercel project settings, update:

```
VITE_API_URL = https://krishi-mitra-backend.up.railway.app
```

Then in all frontend API calls, replace every hardcoded `localhost:5000` with:

```typescript
const API = import.meta.env.VITE_API_URL;

const res = await fetch(`${API}/api/auth/signin`, { ... });
```

Search the frontend codebase for all hardcoded URLs:

```bash
grep -r "localhost:5000" src/
```

Replace each one with `import.meta.env.VITE_API_URL`.

---

## 14. Test API Endpoints

Use these `curl` commands to verify each endpoint after deployment:

### Health check
```bash
curl https://your-railway-url.up.railway.app/health
```

### Sign up
```bash
curl -X POST https://your-railway-url.up.railway.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Farmer","email":"test@farm.com","password":"Test@1234","mobile":"9876543210"}'
```

### Sign in
```bash
curl -X POST https://your-railway-url.up.railway.app/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"test@farm.com","password":"Test@1234"}'
```

### Get current user (requires token from signin response)
```bash
curl https://your-railway-url.up.railway.app/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

---

## 15. Common Issues & Fixes

**`MongoServerError: bad auth`**  
Wrong password in `MONGO_URI`. Re-check the password in Atlas Database Access — regenerate if needed.

**`MongoNetworkError: connection timed out`**  
Your IP is not whitelisted in Atlas Network Access. Add `0.0.0.0/0` for development.

**`CORS error from frontend`**  
Ensure `CLIENT_URL_PROD` in Railway variables exactly matches your Vercel URL including `https://`. No trailing slash.

**`JWT malformed or invalid`**  
The `JWT_SECRET` on Railway does not match what was used to generate tokens. Tokens signed with old secrets become invalid. All users will need to log in again after changing the secret.

**`Cannot find module 'dotenv'`**  
Run `npm install` from inside `/server`, not from the repo root.

**`Port already in use`**  
Another process is running on port 5000. Kill it:
```bash
lsof -ti:5000 | xargs kill -9
```

**`nodemon: command not found`**  
Install nodemon globally or as a dev dependency:
```bash
npm install --save-dev nodemon
```

**Railway build fails with `npm ERR! missing script: start`**  
Ensure `package.json` inside `/server` has a `"start": "node index.js"` script. Railway looks for this exact script name.

---

## 16. Tech Stack Summary

| Category | Technology |
|----------|-----------|
| Runtime | Node.js v18+ |
| Framework | Express.js |
| Database | MongoDB Atlas (M0 Free Tier) |
| ODM | Mongoose |
| Auth | JWT (jsonwebtoken) |
| Password Hashing | bcryptjs |
| CORS | cors middleware |
| Environment | dotenv |
| Dev Server | nodemon |
| Hosting | Railway |
| AI Proxy (optional) | Anthropic Claude API |

---

*Last updated: March 2026 — Team InnovateX*