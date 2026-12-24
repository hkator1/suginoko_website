# Handoff — current status (2026-12-24)

The original migration notes follow below (kept for history; the audit it describes is complete).

**Now:** static site (see README.md) is live at https://suginokoschool.com via Vercel project `suginoko_web` (auto-deploys on push to `main`). WordPress.com is untouched. 7 pages incl. `/入園募集/`. Tests: `npm test` (30). Analytics: Vercel Web Analytics + click events. Open work and QA findings: `QA-TASKS.md`. Do not touch `docs/`, `reference/`, `private/` (another session's files).

---

# Suginoko School site migration — status handoff

Picking this up fresh: read this whole file before doing anything. No code has been written yet. Nothing has been deployed, no DNS/WordPress/email touched. This is audit-only so far, per the owner's explicit instruction (see `/Users/haruna/Downloads/Suginoko_Claude_Migration_Pack/Suginoko_Claude_Handoff.md`, section 0): **work in plan mode, verify live vs. export, present a plan, and stop for approval before writing implementation code.**

## Goal
Move https://suginokoschool.com/ off WordPress.com to an independently hosted, easy-to-edit static site, preserving the existing Japanese content, photos, branding, nav, and behavior 1:1. Owner has authorized recreating their own site/assets. No redesign, no rewriting Japanese copy, no new features, unless explicitly approved.

## Source materials available
All in `/Users/haruna/Downloads/`:
- `Suginoko_Claude_Migration_Pack/` — a pre-built handoff kit (apparently prepared by the owner in an earlier session). Contains:
  - `Suginoko_Claude_Handoff.md` — the authoritative brief. **Read this first, it has the full instructions, constraints, and acceptance criteria.**
  - `site-content.json` — 6 page bodies as raw WP block markup, template parts, theme/global-styles JSON, nav.
  - `wordpress-public-content.xml` — sanitized subset of the export.
  - `public-assets.csv` (138 rows) / `upload-url-references.csv` (169 rows) — **curated subsets, not exhaustive** (see note below).
  - `routes.csv` — canonical paths + legacy `?page_id=` aliases + anchors per page.
- `WordPress.2026-12-16.xml` (1.4MB) — full raw export: 271 attachments, 6 pages, 1 default post, 3 template parts, 2 templates, 2 nav records, 1 global-styles record. **This is the most complete source for assets** — more complete than the CSVs above.
- `WordPress.2026-12-16 (2).xml` (639KB) — media-only export, same 271 attachment IDs, duplicate of the above (minus the 6 pages/post).
- No media binaries in either XML — only URLs/metadata. Binaries still need to be fetched from wherever they're hosted (see below).

## What I verified by live-crawling suginokoschool.com just now (read-only, logged out)
Downloaded raw HTML for all 6 canonical pages + sitemap.xml + robots.txt into `scratch/site_mirror/` in this repo (home.html, news.html, class.html, events.html, meals.html, about.html, sitemap.xml, robots.txt).

- **All 6 routes return HTTP 200** and canonical URLs match `routes.csv` exactly:
  - `/` — トップページ
  - `/news/` — お知らせ
  - `/園での生活/` (percent-encoded) — クラス案内
  - `/年間行事/` — 年間行事
  - `/給食/` — 給食
  - `/園について/` — 園について
- **Nav confirmed from live DOM** (exact labels, matches the handoff doc's documented structure):
  トップページ / 園について (→ ごあいさつ, スタッフ紹介, 施設紹介) / 園での生活 (→ クラス案内, 保育園, 幼稚園) / 年間行事 / 給食 / お知らせ / 見学予約.
- **Theme confirmed as a WordPress.com block theme** ("Assembler" per the handoff) — navigation/header/hero are Gutenberg blocks, not a hand-written template. Styling comes from ~21 inline `<style>` blocks per page plus the theme's global-styles JSON (already captured in `site-content.json`), not one clean stylesheet. There is no single CSS file to lift — colors/spacing/fonts need to be read out of the global-styles JSON + computed values, as the handoff already anticipates.
- **Images**: live pages reference uploads under `wp-content/uploads/2026/05/`, `/06/`, `/07/`, and `/09/`. I confirmed the newer (`06`/`07`) filenames (e.g. `sora-illustration`, `event2.jpg`, `lunch5.png`, `ringogumi.jpg`, `kaze_1.jpg`) **do exist in the full `WordPress.2026-12-16.xml`** — so the full export is current enough. The curated `public-assets.csv`/`upload-url-references.csv` in the migration pack are only a 138/169-row subset and should **not** be treated as the complete asset list — go back to the full XML (271 attachments) when building the real asset manifest.
- `sitemap.xml` still lists `/2026/05/11/hello-world/` (the default Hello World post) as indexed — matches the handoff's flag that this needs an explicit owner decision (retire vs. redirect).
- Did not yet pull: computed CSS colors/fonts, actual image binaries, tablet/mobile screenshots, the Jetpack map block's config, the YouTube embed context, or verify the `?page_id=` legacy aliases / `#class`, `#hoikuen`, `#yochien`, `#goaisatsu`, `#staff`, `#shisetsu` anchors against live rendered sections.

## Not started yet (by design — stopped here on owner's request)
- No architecture/stack decision made.
- No asset download/manifest build.
- No screenshots captured.
- No code written, no project scaffolding beyond this repo shell.
- No plan has been presented for approval yet.

## Next steps for whoever picks this up
1. Read `Suginoko_Claude_Handoff.md` in full — it is the authoritative spec (scope, guardrails, required deliverables, acceptance tests, DNS/cutover procedure). Follow its "work in plan mode, stop before implementing" instruction.
2. Finish the audit: computed styles/fonts/colors, screenshots at 1440/768/390px, anchor verification, legacy `?page_id=` redirect checks, map/YouTube embed inspection.
3. Build the full asset manifest from the raw `WordPress.2026-12-16.xml` (271 attachments), not just the CSV subsets.
4. Present the audit + a phased rebuild plan (stack recommendation, hosting, editing workflow for staff, route/redirect map, cutover/rollback checklist) and get explicit owner sign-off before writing any implementation code or touching DNS/WordPress.

## Where things live
- This repo: `/Users/haruna/Documents/suginoko_website/` (git, currently just this file + `scratch/site_mirror/` crawl output).
- Raw exports + migration pack: `/Users/haruna/Downloads/` — keep these private, do not commit the raw XMLs or any media containing children's photos to a public repo.
