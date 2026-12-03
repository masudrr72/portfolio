# Masudur Rahman: Portfolio

React + Vite + Tailwind CSS v4 + Motion + Lucide. Free to host on Vercel Hobby. No backend, no paid services.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build / preview
```bash
npm run build
npm run preview    # http://localhost:4173
```

## Update content
All text, links and projects live in `src/data/portfolio.js`.
- Live demo links: set `demo: 'https://...'` on a project and a "Live Demo" button appears automatically.
- Resume: replace `public/Masudur_Rahman_Resume.pdf` with your own PDF (keep the same file name).
- Photo: replace `public/masudur.webp` (800x800) and `public/masudur-sm.webp` (480x480).
- After deploying, set the absolute URL in `index.html` for `og:image` (e.g. `https://your-site.vercel.app/og-image.jpg`).

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/masudrr72/portfolio.git   # create an empty repo first
git push -u origin main
```

## Deploy on Vercel (Hobby, free)
1. Sign in at vercel.com with GitHub.
2. Add New > Project > import the `portfolio` repo.
3. Framework preset: Vite (auto-detected). Build: `npm run build`, output: `dist`.
4. Click Deploy.

Every `git push` to `main` redeploys automatically; other branches get preview URLs.
