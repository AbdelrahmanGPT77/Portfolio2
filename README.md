# Abdelrahman Mostafa — Portfolio

Data Analyst & Machine Learning Engineer portfolio built with React, TypeScript, Vite, Tailwind CSS, GSAP, and Lenis.

## Project Structure

- `index.html` — Entry HTML, metadata, and Google Fonts (`Manrope`, `Space Grotesk`, `Barlow Condensed`, `Caveat`)
- `public/favicon.svg` — Site monogram favicon
- `public/images/` — Optimized WebP portrait & certificate images (`profile.webp`, `cert-ai-eng.webp`, `cert-hcia-ai.webp`, `cert-web-design.webp`, `stars.svg`)
- `src/assets/images/` — Project dashboard & visualization cover artwork
- `src/data/portfolio.ts` — Profile, training timeline, skills, toolkit, certificates, and project data
- `src/hooks/usePortfolioAnimations.ts` — GSAP ScrollTrigger & Lenis smooth scroll orchestration
- `src/components/` — `Navbar.tsx`, `LanyardBadge.tsx`, `Sections.tsx`, `ProjectDetail.tsx`, `Icons.tsx`
- `src/App.tsx` — Main portfolio view, project detail routes, and page transitions

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy to Vercel

1. Push this repository to GitHub (`https://github.com/AbdelrahmanGPT77`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep Framework Preset as **Vite** (`npm run build`, output directory `dist`).
4. Add a `vercel.json` rewrite if you want direct reloads on `/projects/*` routes:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```
5. Click **Deploy**.

## Deploy to GitHub Pages

1. In `vite.config.ts`, set `base: '/<repo-name>/'` (or `'/'` for `<username>.github.io`).
2. Run `npm run build` and publish `dist/` via `gh-pages` or a GitHub Actions workflow deploying `dist` to GitHub Pages.
