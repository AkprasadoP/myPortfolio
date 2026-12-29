# Ashish Prasad — Portfolio

Portfolio for [Ashish Prasad](https://akprasad-portfolio.vercel.app/), software engineer (backend / AI / systems), SDE-1 at Classplus.

Daylight comic theme: newsprint paper, ink outlines, flat red / periwinkle / yellow, poster type (Anton) and mono labels (JetBrains Mono). The Spider-Man side lives in small details (caption boxes, halftone dots, a corner web, a few easter eggs) while every heading stays plain English.

Colours are CSS variables in `src/index.css`. Wrap any block in `.theme-ink` to flip it to the dark palette.

## Stack

- React 18 + Vite
- Tailwind CSS v4
- Framer Motion (light use)
- Radix Toast + Web3Forms
- Deployed on Vercel

## Quick start

```bash
git clone https://github.com/AkprasadoP/myPortfolio.git
cd myPortfolio
cp .env.example .env
# add your Web3Forms access key to .env
npm install
npm run dev
```

Dev server: http://localhost:5173

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run lint` — ESLint

## Contact form

The contact form uses [Web3Forms](https://web3forms.com). The access key is loaded from `VITE_WEB3FORMS_ACCESS_KEY` (see `.env.example`). Restrict the key to your domain in the Web3Forms dashboard. Set the same variable in Vercel for production.

## Sections

1. Home — ticker, name over a two-ink portrait (`public/projects/portrait.jpg`)
2. About — build / break / fix, summary, four measured results
3. Experience — expandable role log
4. Work — sideways project rail (LivePulse, BlastRadius and GenRAG first), then the LivePulse architecture deep dive
5. Open source — merged upstream fixes
6. Work with me — three offerings (can be switched off, see below)
7. Stack — tools by layer
8. Problem solving — live LeetCode stats (`src/lib/leetcode-live.js`, bundled snapshot fallback)
9. Lab — current interests + opt-in web-shooter game
10. Contact — current role, links, Web3Forms message form

## Two switches

Both are at the top of `src/data/site.js`:

- `CLASSPLUS_PROMOTED` — month the SDE-1 role began. Empty means both Classplus roles show without a changeover date.
- `OPEN_TO_PROJECTS` — shows the "Work with me" section, its menu entry and the "Discuss a project" button. Set it to `false` to hide all three.

Content lives in `src/data/site.js`; the LivePulse deep-dive copy lives in `src/data/livepulse.js`.

## Interactive pieces

| Component | Path | Where |
|-----------|------|--------|
| `LivePulseDeepDive` | `src/components/LivePulseDeepDive.jsx` | Work — animated architecture trace, lock-race and failure-window step-throughs |
| `WebShooterGame` | `src/components/WebShooterGame.jsx` | Lab — loads only when a visitor presses play (or `⌘K` → play game) |
| `MixtapePlayer` | `src/components/MixtapePlayer.jsx` | In the footer; from 1024px up, a small record in the page margin (`/public/audio`) |
| `CommandPalette` | `src/components/CommandPalette.jsx` | `⌘K` — jump to sections, résumé, music, game |
| `SuitUp` + `KonamiWatcher` | `src/components/ui/` | Easter egg: ↑↑↓↓←→←→BA |
| `CornerWeb` | `src/components/ui/CornerWeb.jsx` | Static line-art web in the About section |

## SEO

`index.html` carries Open Graph / Twitter tags, a 1200×630 card (`public/og-card.jpg`) and Person JSON-LD. `public/robots.txt` and `public/sitemap.xml` are served as-is.
