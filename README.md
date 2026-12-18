# すぎのこスクール website

Static site (no framework, no runtime dependencies) that replicates https://suginokoschool.com/ and is deployed on Vercel from this repo (`main` → auto-deploy).

## Edit things (then `git push` — Vercel redeploys in ~1 min)
| To change | Edit |
|---|---|
| Page text / photos | `site/pages/<page>.html` (home, about, class, events, meals, news, enrollment) |
| Menu, header button | `site/nav.json` |
| Enrollment form URL, email, phone | `site/site.json` (used as `{{enrollmentFormUrl}}` etc.) |
| Home enrollment banner (under hero) | `site/partials/enrollment-notice.html` — delete the file's content / remove from `build.mjs` to hide it |
| Page titles / descriptions / social tags | `site/pages.json` |
| Extra CSS | `site/css/site.css` (the `wp-a/page-*/wp-b` CSS is the original theme output — avoid editing) |
| New image | drop into `site/images/...`, reference as `/images/...` (keep JPEGs ≤ 2000px) |

## Run / test locally
```
npm install
npm run build          # site/ → dist/
npm run serve          # http://localhost:8766
npm test               # 26 static + browser E2E tests (needs Chrome for Testing from Playwright cache, or CHROME=/path)
npm run compare        # pixel/DOM comparison against the live WordPress site (while it is still up)
```
Docs: `SPEC.md` (requirements, deliberate differences, acceptance criteria), `SEO.md` (keywords, what was done, next steps), `Handoff.md` (original migration status).

## Deploy
Vercel project is connected to this GitHub repo; `vercel.json` sets build (`node build.mjs`), output (`dist`), clean URLs, trailing slashes, legacy `?page_id=` redirects, cache and security headers. **Rollback:** Vercel dashboard → Deployments → promote a previous deployment. DNS cutover is a separate, owner-approved step (see `SPEC.md`).
