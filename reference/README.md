# Live-site reference pack (for Claude Code)

Captured on 2026-12-18 from https://suginokoschool.com/ while logged out. This is a read-only audit: nothing on WordPress, DNS or email was changed.

Start with `../docs/Suginoko_Claude_Handoff.md` (the owner's brief and guardrails). Then read:

| File | What's in it |
|---|---|
| `site-wide.md` | Header/nav structure with real hrefs, computed colors/fonts/sizes, design tokens, fonts, third-party scripts, custom CSS, responsive behavior table, live-vs-export discrepancies |
| `pages/01-home.md` … `06-news.md` | Per page: title/canonical/og:image/page ID, section order, headings, anchors, every image URL with rendered size, links, embeds, page CSS, and the full visible Japanese text |
| `pages/07-other-wordpress-urls.md` | Hello World post, feeds, attachment pages, 404, old-origin links |
| `routes-and-redirects.md` | Canonical Japanese routes (encoded and decoded) and a draft 301 map |
| `assets-live-manifest.csv` | 132 upload paths referenced by the live pages and the pages that use them (not downloaded yet) |
| `devtools/extract-page.js` | Paste into the browser console on any live page to re-run the same extraction |
| `../private/screenshots/` | 47 JPG screenshots: desktop 1440, tablet 768, mobile 500 (see `../private/screenshots/INDEX.md`) |

## Key findings to act on

1. Many nav links and both home buttons point to the **old origin** `mikiko1113-koiau.wordpress.com`, and so does the home hero image. Make all of them relative paths.
2. `#class` doesn't exist on /園での生活/. 保育園/幼稚園 are a **3rd-level** submenu under クラス案内.
3. The header **breaks at tablet width** (768px): the nav wraps and the CTA text stacks one character per line. Fix this; don't copy it.
4. Japanese text renders in **system fonts** (Poppins and Urbanist have no Japanese glyphs).
5. Many section headings are **images with baked-in text and empty alt**.
6. The map is Jetpack + Apple MapKit with a WordPress.com token, so it needs a replacement.
7. No Google Analytics/GTM was found, only WordPress.com Stats. A Search Console verification meta tag exists (keep it).
8. `<html lang="en">` on a Japanese site.
9. Annual events galleries use the Jetpack Carousel lightbox. The `.ng-*` custom CSS is unused leftovers.

## Not captured / limits

- Screenshots are viewport frames plus downscaled full-page overviews. Some overviews have blank spots where lazy-loaded images hadn't loaded.
- Mobile shots are at 500px (the narrowest the capture browser allowed), not 390px.
- Media files were **not downloaded**. Use the WordPress.com media export (see the handoff) as the source of originals.
- www → apex redirect and DNS records were not checked.
