# すぎのこスクール website

Static site (no framework, no runtime dependencies) that replicates the original WordPress site and is deployed on Vercel from this repo (`main` → auto-deploy). **Production is https://suginokoschool.com** (DNS already points to Vercel; the Vercel project is `suginoko_web`). `suginokoweb.vercel.app` is a staging copy marked noindex.

## Edit things (then `git push` — Vercel redeploys in ~1 min)
| To change | Edit |
|---|---|
| Page text / photos | `site/pages/<page>.html` (home, about, class, events, meals, news, enrollment) |
| Menu, header button | `site/nav.json` |
| Form URL, email, phone, and ALL 2027-enrollment dates/text (age, open/close, notification, hours, fee) | `site/site.json` (used as double-brace keys in pages, partials and `pages.json`). Dates appear in several keys (`enrollOpen`, `enrollClose`, `enrollPeriodShort`, `enrollPeriodFull`, `enrollNoticePeriod`) — update them together; the build fails if a key is missing |
| Home enrollment banner (under hero) | `site/partials/enrollment-notice.html` — to hide it, remove the `${isHome?notice:''}` part of the page template in `build.mjs` |
| Page titles / descriptions / social tags | `site/pages.json` |
| Extra CSS | `site/css/site.css` (the `wp-a/page-*/wp-b` CSS is the original theme output — avoid editing) |
| New image | drop into `site/images/...`, reference as `/images/...` (keep JPEGs ≤ 2000px) |

## Run / test locally
```
npm install
npm run build          # site/ → dist/
npm run serve          # http://localhost:8766
npm test               # 30 static + browser E2E tests (needs Chrome for Testing from Playwright cache, or CHROME=/path)
npm run compare        # pixel/DOM comparison against the live WordPress site (while it is still up)
```
Docs: `SPEC.md` (requirements, deliberate differences, acceptance criteria), `SEO.md` (keywords, what was done, next steps), `Handoff.md` (current status + original migration notes).

## Deploy
Vercel project is connected to this GitHub repo; `vercel.json` sets build (`node build.mjs`), output (`dist`), clean URLs, trailing slashes, legacy `?page_id=` redirects, cache and security headers. **Rollback:** Vercel dashboard → Deployments → promote a previous deployment. Analytics: Vercel Web Analytics + click events via `site/js/analytics.js` (enable in the Vercel project's Analytics tab; skipped on localhost and for bots). Open QA items live in `QA-TASKS.md`.
