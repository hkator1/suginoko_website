# QA task list — 2026-12-24 (8-agent audit of the live site + local fixes)

Branch `qa-fixes` (local only — **not pushed**). Only the `/?page_id=4` redirect-loop fix is on `main`/live.
Run `npm test` (31 tests) and `npm run serve` to test locally. Re-generate images: `python3 tools/make_variants.py && node tools/measure_img_sizes.mjs` (needs `node tools/serve.mjs 4173` running).

## Done locally (needs your visual check tomorrow)
| # | Area | Change |
|---|---|---|
| 1 | Perf (High) | Responsive WebP images: `srcset`/`sizes`, lazy-loading, width/height on all photos (`tools/make_variants.py`, `tools/measure_img_sizes.mjs`, `build.mjs optImgs`). Phone page weight 1.2–38 MB → 0.1–1.5 MB; home hero preloads a WebP. Originals stay for the lightbox. |
| 2 | SEO (High) | Proper 1200×630 share images per page (`site/images/og/`), replaces the 2 MB portrait PNG; home og:title now the full title. |
| 3 | SEO (High) | `X-Robots-Tag: noindex` for any `*.vercel.app` host (duplicate site), in `vercel.json`. |
| 4 | SEO | `/favicon.ico` added; JSON-LD now has `hasMap`, phone/email read from `site.json`. |
| 5 | SEO/A11y (Med) | Descriptive Japanese alt text on ~78 photos (group-level: month/class heading). Decorative images stay `alt=""`. **Review wording per photo when you have time** (edit in `site/pages/*.html`). |
| 6 | Perf/Privacy (Med) | About-page YouTube embed → `youtube-nocookie.com` (no YouTube cookies on page load) + Japanese iframe title. |
| 7 | UI (Med) | Header: one row at 740–1100 px (was wrapping to 2–3 rows), hamburger at 600–739 px (CTA was clipped). |
| 8 | UI (Low) | Phrase-aware Japanese line breaks (`word-break: auto-phrase`), balanced headings (fixes 404 title wrap), print stylesheet (no header/hero, badge colours kept). |
| 9 | UX (Low) | Lightbox: browser Back button now closes the viewer instead of leaving the page (+ test). |
| 10 | Build | Deterministic builds (content-hash cache-bust, `lastmod` from git), build **fails** on any unresolved `{{key}}`, `engines: node>=20`, values HTML-escaped. |
| 11 | Docs | README/SPEC/SEO/Handoff updated (production is suginokoschool.com, 7 pages, analytics, site.json date keys). |

## Pushed to main already
- `/?page_id=4` redirect loop fixed (old WordPress home URL looped forever).

## Needs your input / decision (not changed)
1. **Google Form is closed** (`/closedform`). Turn on “Accepting responses” before 2027-01-05.
2. **Opening days for structured data** (`openingHoursSpecification`): site says 8:00–18:00 but not which days. Tell me (e.g. Mon–Fri) and I'll add it. Also `sameAs` (Instagram/Facebook/YouTube channel URLs) and `priceRange`.
3. **Google Business Profile**: claim/verify; directories (MapQuest, childcarecenter.us) still show stale/“closed”.
4. **Search Console**: submit `https://suginokoschool.com/sitemap.xml`; request removal of the old `/2026/05/11/hello-world/` if still indexed.
5. News page text says “contact by email”; meta says “email or phone”. Add phone to the page text?
6. Home notice vs enrollment page wording (“締切” vs “まで”, “新入園児” vs “年少クラス新入園児”) — align?
7. Heading levels (home h4/h6, class h3→h6, events month headings are bullet strings, meals only has the h1 “食育”): fixing changes theme styling, so needs visual review — left as is.
8. Hero is very tall at 600–820 px; footer has a large empty band on some pages — design decisions, left as is.

## Deferred / bigger (do not do without a review)
- Purge unused CSS / inline critical CSS (4 render-blocking files, ~270 KB raw / ~35 KB br).
- CSP header (needs allow-list for Google Maps, YouTube, Vercel); HSTS preload.
- Full image re-compression of originals (repo has 41 files > 1 MB; originals are still shipped for the lightbox).
- English summary page, FAQ/tuition page, per-photo hand-written alt text.
- Cross-browser testing: Firefox/WebKit could not run under the installed Playwright; test Safari/iPhone manually.

## Accessibility audit (axe) — added after the last report
Fixed locally (invisible): skip link and menu dialog now in Japanese; dropdown-arrow tap area enlarged.
**Not changed (visible colour/markup changes — need your review):**
- Colour contrast below WCAG AA: header CTA blue (#4b90ab, 3.5:1), green labels/buttons (#4d8c5e, ~3.9:1), orange notice pill (2.7:1), Maps button (2.8:1), class headings. Fix = slightly darker blue (~#2f6f8c) and green (~#3a7a4c).
- Schedule tables on 園での生活 lack header cells; nested `<header>` elements (template); mobile menu focus trap; heading order (see item 7 above).
