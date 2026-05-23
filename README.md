# Écoute — French Listening Studio for Kaya

A Next.js app that uses real TV5 Monde YouTube videos with AI-generated comprehension exercises.

---

## Deploy to Vercel (5 minutes, free)

### Step 1 — Get a free GitHub account
If you don't have one: https://github.com/signup

### Step 2 — Upload this project to GitHub
1. Go to https://github.com/new
2. Name it `ecoute-kaya`, click **Create repository**
3. Upload all the project files (drag & drop the folder contents)

### Step 3 — Get your Anthropic API key
1. Go to https://console.anthropic.com
2. Sign up / log in → click **API Keys** → **Create Key**
3. Copy the key (starts with `sk-ant-`)

### Step 4 — Deploy on Vercel
1. Go to https://vercel.com and sign up with your GitHub account
2. Click **Add New Project** → import your `ecoute-kaya` repo
3. Before clicking Deploy, open **Environment Variables** and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from Step 3
4. Click **Deploy**

✅ Done! Vercel gives you a URL like `ecoute-kaya.vercel.app` — share it with Kaya.

---

## Local development (optional)

```bash
npm install
cp .env.example .env.local
# Edit .env.local and add your real API key
npm run dev
# Open http://localhost:3000
```

---

## Project structure

```
ecoute-kaya/
├── pages/
│   ├── index.js        ← Main app UI
│   └── api/
│       └── generate.js ← Server-side API route (API key stays here)
├── data/
│   └── videos.js       ← TV5 Monde video bank
├── .env.example        ← Environment variable template
└── package.json
```

## Adding more videos

Edit `data/videos.js` — add entries with:
- `id`: YouTube video ID (the part after `?v=` in the URL)
- `title`: Video title in French
- `cat`: one of `actualités`, `culture`, `science`, `société`, `sport`, `environnement`
- `channel`: `TV5MONDE Info` or `TV5MONDE`
