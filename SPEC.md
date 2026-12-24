# Suginoko School website — build spec

**Goal:** a 1:1 static replica of https://suginokoschool.com/ (WordPress.com, "Assembler" block theme), independent of WordPress, easy to edit, deployable to Vercel. **Status 2026-12-24:** deployed on Vercel and live at https://suginokoschool.com (owner switched DNS). WordPress.com site is left untouched as a fallback.

## Scope / non-goals
- Seven pages: `/`, `/園について/`, `/園での生活/`, `/年間行事/`, `/給食/`, `/news/`, plus the 2027 enrollment page `/入園募集/` (native recreation of the flyer: `enrollment.html`, `enrollment.css`, self-hosted `zen-maru.css`, text from `site.json`). Japanese copy, photos, layout, menu, CTA unchanged.
- No redesign, no rewritten copy, no new features. Deliberate differences are listed under **Known deliberate differences** and must be approved.
- Out of scope until approved: CMS/admin tool. Analytics: Vercel Web Analytics + click events (`site/js/analytics.js`) is now live.

## Architecture
- `site/pages/*.html` — one editable content fragment (`<main>…</main>`) per page.
- `site/pages.json` — per-page title, description, og tags, body class.
- `site/nav.json` — header menu + CTA (edit here, not in HTML).
- `site/partials/{header,hero,footer}.html` — shared chrome.
- `site/css/` — `wp-a.css` (shared, before), `page-<name>.css` (per page), `wp-b.css` (shared, after), `site.css` (**our overrides — put new CSS here**).
- `site/js/site.js` — mobile menu, dropdowns, image lightbox. No dependencies.
- `site/images`, `site/fonts` — self-hosted assets (no WordPress CDN).
- `build.mjs` — dependency-free generator: `site/` → `dist/` (clean URLs, sitemap, robots, canonical, og). Vercel: build command `node build.mjs`, output dir `dist`.
- `tools/` — one-off extraction (`extract.py`, `css.py`, `optimize.py`) and QA tools (`compare.mjs`, `serve.mjs`, `shot.mjs`).

## Acceptance criteria (all automated unless noted)
1. All six routes build; titles/descriptions/canonicals match live. `tests/static.test.mjs`
2. Menu labels/order/links match live; every internal link and `#anchor` resolves. static
3. No WordPress/Jetpack/wp.com/Gravatar/stats URLs in output; all assets local; every `<img>` has alt. static
4. No console errors, failed requests or horizontal overflow at 1440/768/390 on every page. `tests/e2e.test.mjs`
5. Every image decodes. e2e
6. Header horizontal on desktop; dropdown opens on hover/focus, Esc closes; mobile hamburger overlay works. e2e
7. Anchors scroll to sections; marquee animates and honors reduced-motion; map iframe is 500px tall; lightbox opens/navigates/closes. e2e
8. Visual: live vs local screenshot + DOM geometry comparison (`tools/compare.mjs`) — text, fonts, colors, image files/rects, links, page heights within tolerance; pixel diff reviewed. Manual review of diff images.
9. Owner approval before any DNS/Vercel production change.

## Known deliberate differences (need owner sign-off)
| Item | Live | Local | Reason |
|---|---|---|---|
| Map | Apple MapKit via Jetpack | Google Maps embed, same coordinates/zoom, 500px | Jetpack block is WP-only |
| 給食 menu link | `?page_id=1088` on old WP origin | `/給食/` | legacy link |
| Menu links | mixed old-origin/absolute URLs | relative paths | no WP origin dependency |
| クラス案内 `#class` | anchor did not exist (dead) | `id="class"` at top of class page | brief: fix after confirming |
| Gallery lightbox | Jetpack Carousel (with EXIF/comments) | simple viewer: arrows, dots, swipe, Esc | Jetpack is WP-only |
| Reduced motion | marquee ignores it | marquee stops, scrollable | accessibility |
| Tracking | WordPress.com stats scripts | Vercel Web Analytics (cookieless) + click events | owner request 2026-12-24 |
| Header CTA | 見学予約 (mailto) button | 2027年度 入園募集 → /入園募集/ (見学予約 stays as menu text link); also in mobile hamburger | owner request 2026-12-18 |
| Home notice | none | 2027 enrollment notice under hero + form button | owner request |
| New page | none | /入園募集/ (native HTML/CSS recreation of the PDF flyer, originals extracted from the PDF) | owner request |
| Tablet/phone header | CTA button wrapped vertically | nowrap, compact menu | UX fix |
| SEO | basic WP metadata | unique titles/descriptions, JSON-LD, hidden h1s, key alt text, 404, icons, manifest | owner request |
| Images | WP-served variants | local copies of originals, capped at 2560px (JPEG q90); marquee uses 840² crops | performance |

## Open decisions
CMS/editing workflow; Google Business Profile; Search Console. Hello-World post URL now returns 404 (decided: no redirect needed).
