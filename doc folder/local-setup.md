# Krishi Mitra — Complete Local Setup Guide

**This guide sets up the entire project from zero to fully running locally.**  
Frontend + Backend + Database + AI — everything working together on your machine.

**Repo:** https://github.com/DB22235/Krishi_Mitra  
**Team:** InnovateX  
**Time to complete:** ~25 minutes on a fresh machine

---

## What You Will Have Running After This Guide

```
Browser (localhost:5173)  ←→  Vite Dev Server  ←→  React App
                                                         ↕
                                                  Express Server (localhost:5000)
                                                         ↕
                                                  MongoDB Atlas (cloud)
                                                         ↕
                                                  Anthropic Claude API (cloud)
```

---

## Prerequisites — Install These First

Before cloning the repo, make sure these tools are installed on your machine.

---

### 1. Node.js (v18 or higher)

**macOS:**
```bash
# Using Homebrew (recommended)
brew install node

# Or download from nodejs.org
open https://nodejs.org/en/download
```

**Windows:**
```
Download installer from https://nodejs.org/en/download
Run the .msi file and follow the wizard
```

**Ubuntu / Debian:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Verify installation:**
```bash
node -v     # Should print v18.x.x or higher
npm -v      # Should print 9.x.x or higher
```

---

### 2. Git

**macOS:**
```bash
brew install git
# Or: xcode-select --install
```

**Windows:**
```
Download from https://git-scm.com/download/win
```

**Ubuntu:**
```bash
sudo apt-get install git
```

**Verify:**
```bash
git --version
```

---

### 3. A Code Editor

VS Code is recommended:
```
https://code.visualstudio.com/download
```

Recommended VS Code extensions for this project:
- ESLint
- Tailwind CSS IntelliSense
- TypeScript and JavaScript Language Features (built-in)
- Prettier

---

### 4. Accounts You Need

Before starting, create free accounts on these services if you do not have them:

| Service | URL | What for |
|---------|-----|----------|
| MongoDB Atlas | atlas.mongodb.com | Database (free M0 tier) |
| Anthropic | console.anthropic.com | Claude API key for AI features |
| GitHub | github.com | Cloning the repo |

---

## Part 1 — Clone the Repository

```bash
# Clone the repo
git clone https://github.com/DB22235/Krishi_Mitra.git

# Enter the project folder
cd Krishi_Mitra

# Verify the structure looks right
ls
```

You should see:
```
public/     server/     src/     index.html
package.json     vite.config.ts     tsconfig.json
```

---

## Part 2 — MongoDB Atlas Setup

The database runs on MongoDB Atlas cloud (free tier). Do this before anything else — you need the connection string for the backend `.env`.

### Step 1 — Create a cluster

1. Go to [atlas.mongodb.com](https://atlas.mongodb.com) and sign in
2. Click **Build a Database**
3. Choose **M0 FREE** tier
4. Provider: **AWS**, Region: **Mumbai (ap-south-1)** — closest to India
5. Cluster name: `krishi-mitra-cluster`
6. Click **Create**

### Step 2 — Create a database user

1. In the left sidebar click **Database Access**
2. Click **Add New Database User**
3. Authentication: **Password**
4. Fill in:
   - Username: `krishimitra_admin`
   - Password: click **Autogenerate Secure Password** and **copy it immediately**
5. Role: **Atlas Admin**
6. Click **Add User**

> Save this password somewhere safe. You will need it in the connection string.

### Step 3 — Allow network access

1. In the left sidebar click **Network Access**
2. Click **Add IP Address**
3. Click **Allow Access from Anywhere** — this adds `0.0.0.0/0`
4. Click **Confirm**

### Step 4 — Get the connection string

1. In the left sidebar click **Database**
2. Click **Connect** on your cluster
3. Choose **Connect your application**
4. Driver: **Node.js**, Version: **5.5 or later**
5. Copy the connection string. It looks like:
```
mongodb+srv://krishimitra_admin:<password>@krishi-mitra-cluster.xxxxx.mongodb.net/
```
6. Replace `<password>` with the password you saved in Step 2
7. Add the database name before the `?`:
```
mongodb+srv://krishimitra_admin:yourpassword@krishi-mitra-cluster.xxxxx.mongodb.net/krishi_mitra?retryWrites=true&w=majority
```
8. **Save this full string** — you will paste it as `MONGO_URI` shortly

---

## Part 3 — Get an Anthropic API Key

This powers the AI Scheme Advisor and chat features.

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign in or create an account
3. Go to **API Keys** in the left sidebar
4. Click **Create Key**
5. Name it: `krishi-mitra-local`
6. Copy the key — it starts with `sk-ant-`

> You only see the key once. Save it immediately.

---

## Part 4 — Backend Setup

### Step 1 — Navigate to the server folder

```bash
cd server
```

### Step 2 — Install backend dependencies

```bash
npm install
```

Expected output ends with something like:
```
added 87 packages in 8s
```

### Step 3 — Create the backend environment file

```bash
# Make sure you are inside /server
touch .env
```

Open `.env` in your editor and paste:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB Atlas — paste your full connection string here
MONGO_URI=mongodb+srv://krishimitra_admin:yourpassword@krishi-mitra-cluster.xxxxx.mongodb.net/krishi_mitra?retryWrites=true&w=majority

# JWT
JWT_SECRET=krishi-mitra-super-secret-jwt-key-2025-change-this-in-production
JWT_EXPIRES_IN=7d

# CORS — Frontend origins
CLIENT_URL=http://localhost:5173
CLIENT_URL_PROD=https://krishi-mitra-blond.vercel.app

# Anthropic Claude API
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Replace:
- `yourpassword` with the MongoDB password from Part 2
- The full `MONGO_URI` with your actual connection string
- `ANTHROPIC_API_KEY` with your key from Part 3

### Step 4 — Verify the backend config files exist

```bash
ls
```

You should see:
```
index.js     package.json     .env     config/     models/     routes/     middleware/
```

If `config/db.js` is missing, create it:

```bash
mkdir -p config
cat > config/db.js << 'EOF'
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
EOF
```

### Step 5 — Start the backend server

```bash
npm run dev
```

**Success looks like:**
```
[nodemon] starting `node index.js`
MongoDB Connected: krishi-mitra-cluster.xxxxx.mongodb.net
Server running on port 5000
```

**Verify it is running:**

Open a new terminal and run:
```bash
curl http://localhost:5000/health
```

Expected:
```json
{"status":"ok","timestamp":"2025-03-11T10:00:00.000Z"}
```

> Keep this terminal open. The backend must stay running while you use the app.

---

## Part 5 — Frontend Setup

Open a **new terminal window** (keep the backend terminal running).

### Step 1 — Navigate back to the project root

```bash
# From the server folder:
cd ..

# Confirm you are in the root
ls
# Should show: src/  server/  public/  package.json  vite.config.ts
```

### Step 2 — Install frontend dependencies

```bash
npm install
```

Expected output ends with:
```
added 350+ packages in 15s
```

### Step 3 — Create the frontend environment file

```bash
touch .env
```

Open `.env` in your editor and add:

```env
# Backend API URL — points to your local Express server
VITE_API_URL=http://localhost:5000

# Anthropic Claude API Key — same key as backend
VITE_ANTHROPIC_API_KEY=sk-ant-your-key-here
```

> All Vite environment variables must start with `VITE_` to work in the browser.

### Step 4 — Start the frontend dev server

```bash
npm run dev
```

**Success looks like:**
```
  VITE v5.x.x  ready in 432 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

### Step 5 — Open the app

```
http://localhost:5173
```

You should see the Krishi Mitra splash screen.

---

## Part 6 — Verify Everything Works End-to-End

Run through this checklist to confirm all parts are connected:

### Auth flow
- [ ] Go to `http://localhost:5173`
- [ ] Tap **Sign Up** and create a test account
- [ ] Check your terminal — you should see a MongoDB write happening (no errors)
- [ ] Log out and log back in — JWT should persist in localStorage

### Profile flow
- [ ] After signup, complete the onboarding profile
- [ ] Add state, land size, crops
- [ ] Navigate to Dashboard — your name and profile % should appear

### Scheme flow
- [ ] Go to Scheme Discovery
- [ ] Confirm schemes load from the local JSON files
- [ ] Tap a scheme — detail page should open
- [ ] Check the state filter is pre-filled from your profile

### Chat / AI flow
- [ ] Go to Chat
- [ ] Type a message
- [ ] Confirm a response comes back from Claude API
- [ ] If this fails, check `VITE_ANTHROPIC_API_KEY` is set correctly in the frontend `.env`

---

## Part 7 — Seed a Test User (Optional)

If you want a pre-built farmer profile to test with instead of signing up manually:

```bash
# From the /server directory
cd server

cat > scripts/seed.js << 'EOF'
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const connectDB = require('../config/db');

const seed = async () => {
  await connectDB();
  const User = require('../models/User');

  await User.deleteOne({ email: 'test@krishimitra.com' });

  await User.create({
    name:          'Ramesh Kumar Yadav',
    email:         'test@krishimitra.com',
    mobile:        '9876543210',
    password:      'Test@1234',
    state:         'Bihar',
    district:      'Patna',
    village:       'Phulwari Sharif',
    landSize:      3.5,
    landUnit:      'acres',
    landOwnership: 'Owned',
    selectedCrops: ['Wheat', 'Rice', 'Mustard'],
    irrigation:    ['Canal', 'Borewell'],
    category:      'General',
    annualIncome:  80000,
    gender:        'Male',
    age:           52,
  });

  console.log('✓ Test farmer created');
  console.log('  Email:    test@krishimitra.com');
  console.log('  Password: Test@1234');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
EOF

mkdir -p scripts
node scripts/seed.js
```

Now log in with:
- **Email:** `test@krishimitra.com`
- **Password:** `Test@1234`

---

## Part 8 — Running Both Servers Together

You need **two terminal windows open** at the same time whenever developing:

### Terminal 1 — Backend
```bash
cd Krishi_Mitra/server
npm run dev
# Keep this running
```

### Terminal 2 — Frontend
```bash
cd Krishi_Mitra
npm run dev
# Keep this running
```

### Pro tip — Use split terminals

In VS Code, press `` Ctrl+` `` to open the integrated terminal, then click the split icon to run both side by side.

---

## Part 9 — All Environment Variables Reference

### Root `.env` (frontend)

```env
VITE_API_URL=http://localhost:5000
VITE_ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxx
```

### `server/.env` (backend)

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://krishimitra_admin:password@cluster.mongodb.net/krishi_mitra?retryWrites=true&w=majority
JWT_SECRET=krishi-mitra-super-secret-jwt-key-2025
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
CLIENT_URL_PROD=https://krishi-mitra-blond.vercel.app
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxx
```

---

## Part 10 — All Available Commands

### Frontend (run from project root)

| Command | Description | URL |
|---------|-------------|-----|
| `npm run dev` | Start dev server with HMR | localhost:5173 |
| `npm run build` | Build production bundle | outputs to `/dist` |
| `npm run preview` | Preview production build | localhost:4173 |
| `npm run lint` | Run ESLint | — |
| `npm run type-check` | TypeScript check | — |

### Backend (run from `/server`)

| Command | Description | Port |
|---------|-------------|------|
| `npm run dev` | Start with nodemon (auto-restart) | 5000 |
| `npm start` | Start in production mode | 5000 |
| `node scripts/seed.js` | Seed test farmer account | — |

---

## Part 11 — Project Folder Structure

```
Krishi_Mitra/
│
├── .env                          ← Frontend env (YOU CREATE THIS)
├── .env.example                  ← Template, safe to commit
├── package.json                  ← Frontend dependencies
├── vite.config.ts                ← Vite build config
├── tsconfig.json                 ← TypeScript config
├── index.html                    ← HTML entry point
│
├── public/
│   ├── logo.png
│   ├── manifest.json             ← PWA manifest
│   └── service-worker.js         ← PWA offline support
│
├── src/
│   ├── main.tsx                  ← React entry point
│   ├── context/
│   │   ├── UserContext.tsx       ← Global farmer profile state
│   │   └── LanguageContext.tsx   ← Hindi / English toggle
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.tsx            ← All route definitions
│   │   ├── screens/              ← Page components
│   │   │   ├── Splash.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── SignUp.tsx
│   │   │   ├── OnboardingProfile.tsx
│   │   │   ├── OnboardingFarmDetails.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── SchemeDiscovery.tsx
│   │   │   ├── SchemeDetail.tsx
│   │   │   ├── Chat.tsx
│   │   │   ├── ApplicationTracking.tsx
│   │   │   ├── ApplicationWizard.tsx
│   │   │   ├── Notifications.tsx
│   │   │   └── Profile.tsx
│   │   └── components/
│   │       ├── BottomNav.tsx
│   │       └── SchemeCard.tsx
│   ├── data/                     ← State scheme JSONs (local)
│   │   ├── AndhraPradesh.json
│   │   ├── ArunachalPradesh.json
│   │   ├── Assam.json
│   │   ├── Bihar.json
│   │   ├── Gujarat.json
│   │   ├── Jharkhand.json
│   │   ├── Kerala.json
│   │   ├── Maharashtra.json
│   │   └── schemes/              ← Individual scheme detail JSONs
│   │       └── NOS-SWD.json
│   └── styles/
│       ├── index.css
│       ├── theme.css
│       ├── auth.css
│       ├── tailwind.css
│       └── fonts.css
│
└── server/                       ← Express backend
    ├── .env                      ← Backend env (YOU CREATE THIS)
    ├── .env.example
    ├── package.json
    ├── index.js                  ← Server entry point
    ├── config/
    │   └── db.js                 ← MongoDB connection
    ├── models/
    │   ├── User.js
    │   └── Chat.js
    ├── routes/
    │   ├── auth.js
    │   └── chat.js
    ├── middleware/
    │   └── authMiddleware.js
    └── scripts/
        └── seed.js               ← Test data seeder
```

---

## Part 12 — Troubleshooting

### Frontend won't start

**Error: `Cannot find module 'vite'`**
```bash
# Make sure you are in the project ROOT, not inside /server
cd Krishi_Mitra
npm install
npm run dev
```

**Error: `@/components not found`**
```bash
# Check vite.config.ts has the alias
cat vite.config.ts
# Should show: alias: { '@': path.resolve(__dirname, './src') }
```

**Error: `motion/react not found`**
```bash
npm install motion
```

**Tailwind classes not applying**  
This project uses Tailwind v4 with the Vite plugin — no `postcss.config.js` needed. If someone added one, delete it.

---

### Backend won't start

**Error: `MongoServerError: bad auth`**  
Wrong password in `MONGO_URI`. Go to Atlas → Database Access → Edit user → reset password.

**Error: `MongoNetworkError: connect ECONNREFUSED`**  
Your IP is blocked. Go to Atlas → Network Access → Add IP → Allow from Anywhere.

**Error: `Cannot find module 'dotenv'`**  
You ran `npm install` from the wrong folder. Make sure you are in `/server`:
```bash
cd server
npm install
```

**Error: `Port 5000 already in use`**
```bash
# macOS / Linux — kill whatever is using port 5000
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**Error: `JWT malformed`**  
`JWT_SECRET` in server `.env` is missing or empty. Add a value to it.

---

### App loads but features don't work

**Schemes not loading**  
Check `src/data/` folder has the JSON files. If empty, the app has no scheme data.

**Login fails with CORS error**  
The backend `CORS` config must include `http://localhost:5173`. Check `server/index.js`:
```javascript
app.use(cors({
  origin: ['http://localhost:5173', ...],
  credentials: true,
}));
```

**AI chat returns no response**  
Check `VITE_ANTHROPIC_API_KEY` is set in the root `.env` (not in `server/.env`). Restart the frontend dev server after adding it — Vite doesn't hot-reload `.env` changes.

**Profile data resets on page refresh**  
`UserContext` is not rehydrating from `localStorage`. Check that `UserContext.tsx` reads from localStorage on mount.

---

## Part 13 — Quick Start Checklist

Print this out or keep it open for your first setup:

```
□  Node.js v18+ installed
□  Git installed
□  Repo cloned: git clone https://github.com/DB22235/Krishi_Mitra.git
□  MongoDB Atlas account created
□  Atlas cluster created (Mumbai region)
□  Atlas database user created (save the password)
□  Atlas network access set to 0.0.0.0/0
□  MongoDB connection string copied and saved
□  Anthropic API key generated and saved

□  cd server && npm install
□  server/.env created with MONGO_URI, JWT_SECRET, PORT, ANTHROPIC_API_KEY
□  npm run dev (backend) — see "MongoDB Connected" message
□  curl http://localhost:5000/health — returns {"status":"ok"}

□  cd .. (back to root)
□  npm install
□  .env created with VITE_API_URL and VITE_ANTHROPIC_API_KEY
□  npm run dev (frontend)
□  Open http://localhost:5173 — see Krishi Mitra splash screen

□  Sign up for a test account
□  Complete onboarding profile
□  Verify schemes load on /schemes
□  Verify chat responds on /chat
```

---

## Part 14 — Next Steps After Local Setup

Once everything runs locally:

1. **Tag the working state in Git**
   ```bash
   git add .
   git commit -m "local setup working — v0.1"
   git tag v0.1
   git push origin main --tags
   ```

2. **Deploy the backend to Railway** — see `backend-setup.md`

3. **Update Vercel environment variables** with the Railway URL — see `frontend-setup.md`

4. **Add more state scheme JSONs** to `src/data/` using the myscheme.gov.in API

5. **Test on mobile** — open `http://YOUR_LOCAL_IP:5173` on your phone (both devices on same WiFi)

---

*Last updated: March 2026 — Team InnovateX*