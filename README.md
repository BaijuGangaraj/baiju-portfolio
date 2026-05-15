# Baiju G — Portfolio Website

Premium Next.js + Tailwind CSS portfolio. Neural particle background, terminal typing hero,
editorial typography, filterable skills, animated timeline experience.

## 🚀 Deploy to Vercel (3 steps)

### Option A — Vercel Dashboard (easiest)
1. Zip this entire folder and go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"** or drag-and-drop the folder
3. Click **Deploy** — done in ~60 seconds

### Option B — Vercel CLI
```bash
npm install -g vercel
cd baiju-portfolio
npm install
vercel
```
Follow the prompts. Your site goes live at `https://baiju-portfolio.vercel.app`

### Option C — GitHub + Vercel (recommended for updates)
1. Push this folder to a GitHub repo
2. Go to vercel.com → "Import Project" → select the repo
3. Vercel auto-deploys on every git push

## 🛠 Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## ✏️ What to customise
- `components/Hero.js` — Update resume PDF link (`href="#"` → your PDF URL)
- `pages/index.js` — Update OG meta description/URL
- `components/Projects.js` — Add real project screenshots when available
- All contact links are already populated from your resume

## 📁 Structure
```
baiju-portfolio/
├── components/
│   ├── NeuralCanvas.js   — Interactive particle background
│   ├── Cursor.js         — Custom cursor
│   ├── Navbar.js         — Sticky nav + scroll progress
│   ├── Hero.js           — Terminal typing + stats
│   ├── MarqueeBand.js    — Scrolling skills ticker
│   ├── About.js          — Bio + profile card
│   ├── Skills.js         — Filterable 18-category skill grid
│   ├── Experience.js     — Timeline with metrics
│   ├── Projects.js       — 6 project cards
│   ├── Certifications.js — 12 certification cards
│   ├── Contact.js        — Contact links + copy-to-clipboard
│   └── Footer.js
├── pages/
│   ├── _app.js
│   └── index.js
├── styles/
│   └── globals.css       — Custom cursor, animations, glass effects
├── tailwind.config.js
├── vercel.json
└── package.json
```
