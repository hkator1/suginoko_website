# Routes and redirect map (draft — owner approval needed)

Verified live 2026-12-18. Japanese slugs must be served exactly; hosts differ in how they match percent-encoded paths, so test both forms on staging.

| Canonical route (new site) | Percent-encoded | WP page ID | Status live | Notes |
|---|---|---:|---|---|
| `/` | `/` | 4 | 200 | |
| `/園について/` | `/%E5%9C%92%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/` | 1454 | 200 | anchors #goaisatsu #staff #shisetsu |
| `/園での生活/` | `/%E5%9C%92%E3%81%A7%E3%81%AE%E7%94%9F%E6%B4%BB/` | 59 | 200 | anchors #hoikuen #yochien; add #class (or retarget menu) after owner decides |
| `/年間行事/` | `/%E5%B9%B4%E9%96%93%E8%A1%8C%E4%BA%8B/` | 179 | 200 | |
| `/給食/` | `/%E7%B5%A6%E9%A3%9F/` | 1088 | 200 | |
| `/news/` | `/news/` | 10 | 200 | |

Trailing slash: WordPress uses trailing slashes everywhere; keep them (configure the host to add them).
WordPress emits lowercase percent-encoding (`%e5%9c%92…`) in menus and uppercase in the address bar; both must resolve.

## Proposed redirects (301)

| From | To | Evidence |
|---|---|---|
| `/?page_id=1088` | `/給食/` | Live menu uses it; WordPress redirects it today |
| `/?page_id=4` | `/` | WP default page-ID URLs (wp.me shortlinks resolve to these) |
| `/?page_id=1454` | `/園について/` | same |
| `/?page_id=59` | `/園での生活/` | same |
| `/?page_id=179` | `/年間行事/` | same |
| `/?page_id=10` | `/news/` | same |
| `/2026/05/11/hello-world/` | `/` (or 410 Gone) | default sample post, listed in sitemap.xml |
| `/category/uncategorized/` | `/` | archive of the sample post |
| `/feed/`, `/comments/feed/` | `/` or 410 | no real posts |
| `/<attachment-slug>/` (e.g. `/image_123927839/`) | 404 (default) | WP attachment pages; low value. Owner decision |
| `www.suginokoschool.com/*` | `suginokoschool.com/*` | canonical is non-www (`<link rel=canonical>`); verify current www behavior with curl before cutover |

Query-string redirects (`?page_id=`) need host support: Netlify `_redirects` supports query matching; Cloudflare Pages needs a Function/Worker or Bulk Redirect rule; Vercel supports `has: [{type: "query"}]` in `vercel.json`.

## Short links

`wp.me/Phf7vG-*` shortlinks point at WordPress.com and will keep resolving to the page-ID URLs above as long as the WordPress.com site exists. After WordPress is cancelled they will break. They are unlikely to be widely shared; low priority.
