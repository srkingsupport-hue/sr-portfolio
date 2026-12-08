# SR KING Official Portfolio (`https://srkings.in`) — Handoff Guide

## 1. Main Pages & Routes
- `/` — Home (Editorial Hero + 3D Digital System Core + Selected Work + 2022–2026 Journey Preview + Areas of Work + Contact CTA)
- `/projects` — Full Project Archive
- `/projects/fampay-gateway` — SR KING FamPay Gateway Case Study + Animated Payment Flow
- `/projects/sr-king-agent` — SR KING Agent Case Study + Animated Voice Command Flow
- `/projects/private-temp-mail` — Private Temp Mail (Invite-Only) + Routing Flow
- `/projects/automation-systems` — Automation & Bot Systems + Public Repos
- `/projects/android-apps` — Android Utility Suite (with honest OS limitations)
- `/about` — Development Story (2022–2026) & Smart Work Over Hard Work
- `/services` — Honest Collaboration Areas
- `/contact` — Direct Telegram, Email & Verified Developer/Social Links
- `/sitemap.xml`, `/robots.txt`, `/health`

## 2. File & Component Map
- `server.py` — Zero-dependency Python 3.11 HTTP server injecting per-route SSR SEO tags (`title`, `description`, `canonical`, Open Graph), serving `/sitemap.xml`, `/robots.txt`, `/health`, and static assets (read-only filesystem safe).
- `Dockerfile` — Hostless.cloud container (`python:3.11-slim`, `PYTHONDONTWRITEBYTECODE=1`).
- `public/data/projects.js` — Single centralized content file for all project copy, links, statuses, logos, and architecture steps.
- `public/js/scene3d.js` — Real-time Three.js + GSAP 3D Digital System Core with PMREM studio softbox HDRI lighting and seamless 8.0s infinity-loop choreography.
- `public/js/app.js` — SPA router, page renderers, mobile drawer, and sequential architecture flow animator.
- `public/styles.css` — Obsidian, Sovereign Gold (`#D9A84E`) & Signal Emerald (`#10B981`) mobile-first design system.

## 3. How to Maintain & Update
- **Replace SR KING brand image:** Overwrite `public/assets/srking-brand.png` (and `public/favicon.png`).
- **Add or replace project logos/screenshots:** Place files in `public/assets/` and update `logo` in `public/data/projects.js`.
- **Update project status, links, or add a future project:** Edit `window.SRK_CONTENT` in `public/data/projects.js`.
- **Add a Latest Updates section:** Add an `updates: [...]` array to `public/data/projects.js` and render it in `public/js/app.js`.
- **3D Adaptive Quality & Fallback:** `scene3d.js` selects `HIGH`, `BALANCED`, or `LOW` based on CPU cores and screen width, pauses via `IntersectionObserver` + `document.hidden`, and falls back cleanly to `#heroCoreFallback` (official SR KING emblem) if `prefers-reduced-motion` is enabled or WebGL fails.

## 4. Deploy to Hostless.cloud (`srkings.in`)
1. Push extracted files to a GitHub repo and create a new Hostless.cloud app with **Build System: Docker**.
2. Add Custom Domain `srkings.in` in Hostless **Settings → Custom domains**.
3. Add the Hostless CNAME/A DNS record for `@` (`srkings.in`) in Cloudflare DNS.
