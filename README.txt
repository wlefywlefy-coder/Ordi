ORDI Smart Dashboard (Static Web App)
===========================================
Build time: 2025-11-02T12:59:33.825316Z

Files:
- index.html  — the app (open from HTTPS host for live data)
- manifest.json, service-worker.js — for Add-to-Home-Screen (PWA)

Quick Hosting (GitHub Pages)
----------------------------
1) Create a new GitHub repo (private is fine).
2) Upload these three files to the repo root.
3) In Settings → Pages, set Source to "Deploy from a branch", choose "main" and "/" root. Save.
4) Wait 1–2 minutes; open the Pages URL shown. Tap the three-dots in Safari → Add to Home Screen.

APIs used (CORS-friendly):
- Binance Spot /api/v3
- Binance Futures /fapi/v1
- CoinGecko /api/v3/global

Notes:
- If you open index.html directly from Files (file://), browsers block cross-domain requests. Host it via HTTPS (GitHub Pages/Netlify/Cloudflare Pages) to fetch data properly.
