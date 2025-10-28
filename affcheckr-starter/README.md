# AffCheckr — Tri‑lingual Starter (EN/ES/DE)

**What this is:** A ready-to-deploy Next.js app with:
- Link Scanner (/api/scan) that audits affiliate links on any page
- Disclosure Generator (EN/ES/DE)
- i18n routing: /en, /es, /de
- Tailwind styling

## Local run (optional)
1) Install Node 18+
2) `npm install`
3) `npm run dev` → open http://localhost:3000

## 1‑click deploy to Vercel (recommended)
1) Create a free Vercel account
2) Create a new project and import this folder (or push it to GitHub and import the repo)
3) Accept defaults → Deploy
4) Open your new URL → /en

## Notes
- Free tier: limited to ~100 outbound links per scan (in code)
- The scanner uses HEAD requests for basic health checks (no heavy crawling)
- Add Stripe/auth later if you want Pro billing
