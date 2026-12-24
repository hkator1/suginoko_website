# Site-wide reference: header, nav, design tokens, fonts, scripts, integrations

Captured live on 2026-12-18 from a logged-out browser. Computed values were measured at a 1024px viewport unless noted. Screenshots are in `../private/screenshots/`.

## Platform

- WordPress.com, theme **Assembler** (block theme, `wp-content/themes/h4/global.css`), Gutenberg 24.6.0, Jetpack (mu-plugin)
- WordPress.com blog ID 254801504; old site address `https://mikiko1113-koiau.wordpress.com/`
- `<html lang="en">` and og:locale `en_US`, **even though the content is Japanese**. The new site should use `lang="ja"` (owner to approve).

## Header

Screenshots: `00-header_*`, `01-home_desktop-1440_01-hero.jpg`

- White background, logo on the left, nav to the right, plus a separate pale CTA button.
- Logo: https://suginokoschool.com/wp-content/uploads/2026/07/suginoko-logo-since1997-v2.png (natural 686x226; rendered 145x48 @1024, ~155 wide setting). alt 「すぎのこスクール」; links to /.
  The Organization structured data also uses this file. This is the confirmed live Site Logo.
- Favicon / apple-touch-icon / msapplication tile: https://suginokoschool.com/wp-content/uploads/2026/09/suginoko-site-icon.jpg (served ?w=32, 192, 180, 270)
- The header is **not sticky**; it scrolls away.

### Navigation (exact live structure and hrefs)

```
トップページ                      → https://mikiko1113-koiau.wordpress.com/          (OLD ORIGIN)
園について ▾                       → https://suginokoschool.com/園について/
   ごあいさつ                      → https://mikiko1113-koiau.wordpress.com/園について/#goaisatsu   (OLD ORIGIN)
   スタッフ紹介                    → https://mikiko1113-koiau.wordpress.com/園について/#staff       (OLD ORIGIN)
   施設紹介                        → https://mikiko1113-koiau.wordpress.com/園について/#shisetsu    (OLD ORIGIN)
園での生活 ▾                       → https://mikiko1113-koiau.wordpress.com/園での生活/  (OLD ORIGIN)
   クラス案内 ›   (3rd level!)     → /園での生活/#class    (#class DOES NOT EXIST on the page)
      保育園                       → /園での生活/#hoikuen
      幼稚園                       → /園での生活/#yochien
   年間行事                        → https://suginokoschool.com/年間行事/
   給食                            → https://mikiko1113-koiau.wordpress.com/?page_id=1088  (OLD ORIGIN, legacy query)
お知らせ                           → https://mikiko1113-koiau.wordpress.com/news/      (OLD ORIGIN)
見学予約                           → mailto:contact@suginokoschool.com
[見学予約] (button)                → mailto:contact@suginokoschool.com
```

Note: 保育園 / 幼稚園 are a **third-level** flyout under クラス案内 (not siblings of クラス案内 as the handoff export suggested). See `00-header_desktop_dropdown-classes-3rd-level.jpg`.

### Nav behavior

- Desktop: submenus open on hover (and via a chevron toggle button with aria-expanded). White dropdown panel with a thin grey border, black text; the hovered item turns orange.
- Tablet (768px): **the live layout breaks**. The nav wraps onto two lines and the 見学予約 CTA text stacks one character per line (`01-home_tablet-768_01-hero-header-wraps.jpg`). Don't copy this; it's a bug to fix.
- Mobile (≤ ~600px): the nav collapses into a hamburger ("Open menu"). It opens a full-screen white overlay (`dialog "Menu"`) with every level expanded and indented, plus a close ✕ (`00-header_mobile-500_menu-open.jpg`). The 見学予約 CTA button stays visible next to the hamburger.

### Computed styles

| Element | font | size | weight | color | other |
|---|---|---|---|---|---|
| Nav link | Urbanist, sans-serif → Japanese fallback | 19.26px | 400 | #5C3A1E (rgb 92,58,30) | |
| CTA 見学予約 | Urbanist | 19.26px | 500 | #4B90AB | bg #FDFCF0, padding 12px 30.72px, **border-radius 0 16px** (leaf shape), height ≈82px |
| Body | Poppins, sans-serif | 15.63px | 400 | #4B90AB (body default) | line-height 1.5 (23.45px); bg #FFFEF5 |
| Paragraph in content | Poppins | 15.63px | 400 | #444444 | margin-top 25px |
| H2 (home sections) | Urbanist | 28.29px | 400 (wrapped in strong) | #4D8C5E green | centered, line-height 1.0 |
| H3 (home) | Urbanist | 28.29px | 500 | #D48806 orange | |
| H2 (inner pages, e.g. ごあいさつ, 保育園) | Urbanist | larger, light | 400 | #4B90AB blue | see screenshots |
| H3 (年間行事 events) | | | | #315E6F | |
| Footer | Poppins | 15.63px | | #4B90AB | centered single line 「すぎのこスクール」, no links, no platform credit visible |

## Design tokens (theme palette actually defined)

```css
:root {
  --color-theme-1: #4d8c5e;  /* green: home H2, buttons 園について / 園での生活, caption labels */
  --color-theme-2: #e68a00;  /* orange: hover/active nav */
  --color-theme-3: #dc6b6b;  /* coral: class separators (園での生活) */
  --color-theme-4: #4b90ab;  /* blue: body text default, inner-page headings, CTA text */
  --color-theme-5: #fdfcf0;  /* cream: CTA background */
  --color-bg: #fffef5;       /* page background */
  --color-header-bg: #ffffff;
  --color-nav: #5c3a1e;      /* brown nav links */
  --color-text: #444444;     /* paragraph text */
  --color-muted: #666666;
  --color-accent-orange: #d48806;
  --color-events-h3: #315e6f;

  --font-body: "Poppins", sans-serif;   /* Latin glyphs only; Japanese falls back to system font */
  --font-heading: "Urbanist", sans-serif;

  --fs-small: clamp(15px, 0.938rem + ((1vw - 3.2px) * 0.089), 16px);
  --fs-medium: clamp(18px, 1.125rem + ((1vw - 3.2px) * 0.179), 20px);
  --fs-large: clamp(22px, 1.375rem + ((1vw - 3.2px) * 0.893), 32px);
  --fs-x-large: clamp(32px, 2rem + ((1vw - 3.2px) * 2.857), 64px);

  --content-size: 800px;
  --wide-size: 1440px;    /* header inner is constrained to 1200px */

  --space-20: min(25px, 5vw);
  --space-30: min(50px, 5vw);
  --space-40: min(75px, 7.5vw);
  --space-50: min(100px, 10vw);
  --space-60: min(125px, 12.5vw);
}
```

Buttons 「園について」「園での生活」: green #4d8c5e background, white text, rounded right-top/left-bottom (leaf shape like the CTA).

## Fonts

- Web fonts are loaded from **fonts.wp.com** (WordPress.com font proxy of Google Fonts):
  - Urbanist 400/500/700 (loaded), Poppins 400/700 (loaded). Many other weights are declared but unused.
  - URLs, e.g. `https://fonts.wp.com/s/urbanist/v15/L0xjDF02iFML4hGCyOCpRdycFsGxSrqDyx4fE5OrS8SlKw.woff2`
- Neither font has Japanese glyphs, so **all Japanese text renders in the visitor's system Japanese font** (Hiragino on Mac/iOS, Yu Gothic/Meiryo on Windows, Noto Sans CJK on Android). For the rebuild: self-host Urbanist + Poppins (both SIL OFL, free to self-host) and add an explicit Japanese fallback stack, for example `"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, "Noto Sans JP", sans-serif`. Owner to decide whether to add Noto Sans JP as a web font.
- Many decorative "headings" are **images with text baked in** (e.g. 五感で感じるのびのびとした体験, 9月, そのほかの行事・イベント, たのしい年間行事 banner). They have **empty alt text**. Add alt text equal to the visible words in the rebuild.

## Third-party scripts / integrations seen live

| What | Evidence | Keep? |
|---|---|---|
| Google Search Console verification | `<meta name="google-site-verification" content="6EwWIaGToundKZXkvMJNnNHno9KuKudc02kIZOt8ftg">` | **Yes:** copy the meta tag (or use DNS verification) so the existing Search Console property keeps working |
| WordPress.com Stats / Jetpack analytics | `stats.wp.com/w.js`, `_stq` pushes | Goes away with WordPress. **No Google Analytics / GTM was found.** Owner to decide on a replacement (e.g. Cloudflare Web Analytics, Plausible, GA4) |
| bilmur.min.js | WordPress.com RUM performance beacon | Drop |
| Apple MapKit JS | `cdn.apple-mapkit.com/mk/5.x.x/mapkit.js` via the Jetpack Map block (provider `mapkit`, WP.com API token) | Replace (token is WordPress.com's, not the school's) |
| YouTube embed | about page, video Rv9LQxut0-Y | Keep (use youtube-nocookie + lazy facade) |
| Jetpack Carousel | lightbox on 年間行事 gallery links | Replace with a small lightbox |
| Gravatar hovercards, Jetpack action bar ("…" Site actions button bottom-right), emoji script, related-posts CSS, wpcom reblog/likes, comment-like | platform chrome | Drop. The "…" floating button bottom-right is WordPress.com UI, not school design |
| Structured data | Organization + WebSite JSON-LD (name すぎのこスクール, logo, `inLanguage: en`, SearchAction `?s=`) | Keep Organization; consider `Preschool`/`ChildCare` type; drop the SearchAction |
| Cookie / consent banner | none seen | — |
| Forms | none; booking is mailto only | — |

## Custom CSS (Additional CSS from WordPress Customizer)

Source: `https://s0.wp.com/?custom-css=1&csblog=hf7vG&cscache=6&csrev=8`

Most of this file styles `.ng-*` classes (a month-row / photo-grid / CSS-only `:target` lightbox layout) that **no live page uses anymore**. Kept here for reference only:

```css
.wp-block-post-content .has-theme-4-color,.wp-block-post-content .has-theme-4-color strong{color:#4b90ab !important}
.ng-row{display:flex;align-items:stretch;margin-bottom:36px;border-radius:16px;overflow:visible;box-shadow:0 4px 18px rgba(0,0,0,.09)}
.ng-photo-side{flex:0 0 46%;min-width:0;padding:16px}
.ng-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%}
.ng-cell{aspect-ratio:1;min-width:0;position:relative;overflow:visible}
.ng-photo-link{display:block;width:100%;height:100%;overflow:hidden;border-radius:6px;cursor:zoom-in;line-height:0}
.ng-photo-link img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .25s}
.ng-photo-link:hover img{transform:scale(1.05)}
.ng-lb-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:9999;align-items:center;justify-content:center}
.ng-lb-overlay:target{display:flex !important}
.ng-lb-img{max-width:90vw;max-height:90vh;border-radius:10px;box-shadow:0 8px 48px rgba(0,0,0,.6);object-fit:contain}
.ng-month-num{width:62px;height:62px;border-radius:50%;font-size:1.7rem;font-weight:700}
.ng-ev-item::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--dot-color,#999)}
@media (max-width:640px){.ng-row{flex-direction:column}.ng-photo-side{flex:none;width:100%;padding:12px}.ng-info{padding:16px 18px}}
```

Home-page-specific CSS (marquee, intro text, wobble hover) is in `pages/01-home.md`.

## Responsive behavior summary (from screenshots)

| Area | Desktop 1440 | Tablet 768 | Mobile 500 |
|---|---|---|---|
| Header | one row: logo, nav, CTA | nav wraps to 2 lines; CTA text breaks per character (bug) | logo, CTA, hamburger |
| Hero (home) | full width, 640px tall, whole illustration visible | 640px tall, sides cropped | 640px tall, center crop: sun and right side cut off |
| Home intro | photo left / text right | | stacked, photo first |
| photo-4col | 4 columns | | 1 column, stacked with captions |
| Marquee | 280px tiles scrolling | | same tile size, ~1.5 tiles visible |
| Map + address | 2 columns | | stacked, map first |
| About ごあいさつ | text left / director photo right | | photo first, then text |
| Class schedule (午前/お昼/午後) | 3 columns | | stacked, 1 column |
| Event galleries | 4 square tiles, wider than the text column (alignwide) | | 2x2 grid |
| News | photo left / text right | | stacked, photo first |

## Page inventory (live vs export)

| Page | Live status | Matches handoff export? |
|---|---|---|
| / | 200 | Yes. Plus extra image (一人ひとりに寄り添う保育 band) not mentioned |
| /園について/ | 200 | Yes. Anchors #goaisatsu #staff #shisetsu exist |
| /園での生活/ | 200 (title "クラス案内") | #class missing (confirmed); nested 3rd-level nav |
| /年間行事/ | 200 | 12 month blocks + その他 section with 2 photos; uses wp gallery + Jetpack Carousel, not the .ng-* layout |
| /給食/ | 200 | Yes. `?page_id=1088` redirects here |
| /news/ | 200 | Static notice; email not linked |
| /2026/05/11/hello-world/ | 200, in sitemap | Default post, should be retired |
