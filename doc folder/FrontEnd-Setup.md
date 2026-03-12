# Krishi Mitra — Frontend Setup Guide

**Stack:** React + Vite + TypeScript + Tailwind CSS v4 + shadcn/ui  
**Repo:** https://github.com/DB22235/Krishi_Mitra  
**Live:** https://krishi-mitra-blond.vercel.app

---

## Prerequisites

Make sure the following are installed on your machine before proceeding:

| Tool | Minimum Version | Check Command |
|------|----------------|---------------|
| Node.js | v18.0.0+ | `node -v` |
| npm | v9.0.0+ | `npm -v` |
| Git | Any recent | `git --version` |

---

## 1. Clone the Repository

```bash
git clone https://github.com/DB22235/Krishi_Mitra.git
cd Krishi_Mitra
```

---

## 2. Install Dependencies

Run this from the **root of the project** (not inside `/server`):

```bash
npm install
```

This installs all frontend dependencies defined in the root `package.json`, including:

- `react` + `react-dom`
- `react-router` (v7)
- `motion` (motion/react — NOT framer-motion)
- `lucide-react`
- `tailwindcss` + `@tailwindcss/vite`
- `@vitejs/plugin-react`
- `typescript`
- All `shadcn/ui` component dependencies

> **Note:** If you see peer dependency warnings, they are safe to ignore. Do not use `--force` or `--legacy-peer-deps` unless a specific package requires it.

---

## 3. Environment Configuration

Create a `.env` file in the **project root** (same level as `vite.config.ts`):

```bash
touch .env
```

Add the following variables:

```env
# Backend API URL
# For local development:
VITE_API_URL=http://localhost:5000

# For production (Railway deployment):
# VITE_API_URL=https://your-railway-url.up.railway.app

# Anthropic Claude API Key (required for AI Scheme Advisor)
VITE_ANTHROPIC_API_KEY=sk-ant-your-key-here
```

> **Important:** All Vite environment variables MUST be prefixed with `VITE_` to be accessible in the browser. Never expose secret keys in frontend code in production — use a backend proxy instead.

### Finding your variable usage in code

Anywhere in the codebase, environment variables are accessed as:

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
const claudeKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
```

---

## 4. Run Locally (Development Server)

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173
```

Vite's dev server supports **Hot Module Replacement (HMR)** — changes reflect instantly without a full reload.

> **Note:** The backend server must also be running locally for auth (login/signup) and chat features to work. See the Backend Setup section below.

---

## 5. Run Backend Locally (Required for Auth + Chat)

Open a **separate terminal** and run:

```bash
cd server
npm install
npm run dev
```

The backend will start at `http://localhost:5000`.

Make sure your `server/.env` file exists with:

```env
MONGO_URI=mongodb+srv://your-cluster-url
JWT_SECRET=your-jwt-secret-key
PORT=5000
```

---

## 6. Project Structure

```
Krishi_Mitra/
├── public/
│   ├── logo.png
│   ├── manifest.json          ← PWA manifest
│   └── service-worker.js      ← PWA service worker
├── src/
│   ├── main.tsx               ← App entry point
│   ├── context/
│   │   ├── UserContext.tsx    ← Global farmer profile state
│   │   └── LanguageContext.tsx← Hindi/English toggle
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.tsx         ← All route definitions
│   │   ├── screens/           ← All page components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── SchemeDiscovery.tsx
│   │   │   ├── SchemeDetail.tsx
│   │   │   ├── Chat.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── SignUp.tsx
│   │   │   ├── OnboardingProfile.tsx
│   │   │   ├── OnboardingFarmDetails.tsx
│   │   │   ├── ApplicationTracking.tsx
│   │   │   ├── ApplicationWizard.tsx
│   │   │   ├── Notifications.tsx
│   │   │   ├── Profile.tsx
│   │   │   └── Splash.tsx
│   │   └── components/
│   │       ├── BottomNav.tsx
│   │       └── SchemeCard.tsx
│   ├── data/                  ← State scheme JSON files
│   │   ├── AndhraPradesh.json
│   │   ├── ArunachalPradesh.json
│   │   ├── Assam.json
│   │   ├── Gujarat.json
│   │   ├── bihar.json
│   │   ├── jharkhand.json
│   │   ├── kerala.json
│   │   ├── maharashtra.json
│   │   └── schemes/           ← Individual scheme detail JSONs
│   │       └── NOS-SWD.json
│   └── styles/
│       ├── index.css
│       ├── theme.css
│       ├── auth.css
│       ├── tailwind.css
│       └── fonts.css
├── server/                    ← Express backend (separate)
│   ├── index.js
│   ├── package.json
│   ├── config/db.js
│   ├── models/
│   ├── routes/
│   └── middleware/
├── .env                       ← YOUR env file (not committed)
├── .env.example               ← Template (safe to commit)
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.ts         ← (if exists)
└── package.json
```

---

## 7. Available Scripts

Run all commands from the **project root**:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at localhost:5173 |
| `npm run build` | Build production bundle into `/dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run type-check` | Run TypeScript compiler check (no emit) |

---

## 8. Build for Production

```bash
npm run build
```

This outputs a fully optimised static bundle into the `/dist` folder:

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── ... (all public/ files copied here)
```

### Preview the production build locally

```bash
npm run preview
```

Opens at `http://localhost:4173` — this is the closest simulation to how Vercel serves it.

---

## 9. Deploy to Vercel

### Automatic (recommended)

Vercel auto-deploys on every push to `main`. No manual steps needed once set up.

### Manual deploy via CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Vercel Environment Variables

Go to **Vercel Dashboard → Project → Settings → Environment Variables** and add:

```
VITE_API_URL        = https://your-railway-backend.up.railway.app
VITE_ANTHROPIC_API_KEY = sk-ant-your-key-here
```

> Vercel automatically injects these at build time.

---

## 10. Vite Configuration Reference

Current `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') }
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
```

**Do NOT add `vite-plugin-pwa`** — the PWA is manually configured via `public/manifest.json` and `public/service-worker.js`.

---

## 11. Adding New State Scheme JSONs

To add schemes for a new state:

1. Open Chrome and navigate to:
```
https://www.myscheme.gov.in/api/v1/search?lang=en&from=0&size=100&schemeCategory=Agriculture%2CRural%20%26%20Environment&beneficiaryState=STATE_NAME&beneficiaryState=All&occupation=Farmer
```
Replace `STATE_NAME` with the state name (e.g. `Rajasthan`).

2. Press `Cmd+A` → `Cmd+C` and paste into a new file at:
```
src/data/Rajasthan.json
```

3. Register it in `SchemeDiscovery.tsx` modules map:
```typescript
const modules = {
  // ... existing states
  'Rajasthan': () => import('@/data/Rajasthan.json'),
};
```

---

## 12. Adding New Scheme Detail JSONs

1. Open Chrome and navigate to:
```
https://www.myscheme.gov.in/api/v1/schemes/SCHEME-SLUG
```

2. Copy the full response and save as:
```
src/data/schemes/SCHEME-SLUG.json
```
Example: `src/data/schemes/pm-kisan.json`

The `SchemeDetail.tsx` screen auto-discovers all files via `import.meta.glob`.

---

## 13. Common Issues & Fixes

**`Module not found: @/...`**  
The `@` alias is configured in `vite.config.ts`. If it fails, ensure the alias points to `./src`.

**`motion/react not found`**  
This project uses `motion/react`, NOT `framer-motion`. Install with:
```bash
npm install motion
```

**`tailwindcss classes not applying`**  
This project uses Tailwind v4 with the Vite plugin (not PostCSS). Do not add a `postcss.config.js` or `tailwind.config.js` — these break Tailwind v4.

**`CORS error when calling backend`**  
Ensure your Express server has the correct CORS origins:
```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://krishi-mitra-blond.vercel.app',
    /\.vercel\.app$/
  ],
  credentials: true
}))
```

**`localStorage` not persisting on iOS Safari**  
Enable "Website Data" in Safari settings, or test in Chrome mobile.

**`White screen on Vercel deploy`**  
Check that `VITE_API_URL` is set in Vercel environment variables and rebuild after adding it.

---

## 14. Tech Stack Summary

| Category | Technology |
|----------|-----------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4 + inline styles |
| UI Components | shadcn/ui |
| Animation | motion/react |
| Icons | lucide-react |
| State | React Context (UserContext, LanguageContext) |
| AI | Anthropic Claude API (claude-sonnet-4-20250514) |
| Backend | Express.js + MongoDB Atlas |
| Auth | JWT |
| Frontend Host | Vercel |
| Backend Host | Railway |
| PWA | Manual (manifest.json + service-worker.js) |

---

*Last updated: March 2026 — Team InnovateX*