# Other public WordPress URLs (not in the main menu)

Checked live on 2026-12-18 with same-origin fetch from a logged-out browser. Status = final status after redirects.

| URL | Status | What it is | Suggested handling after migration |
|---|---|---|---|
| /2026/05/11/hello-world/ | 200 | Default WordPress sample post "Hello World! – すぎのこスクール" (English boilerplate + comment form). **Listed in sitemap.xml**, so it may be indexed. | Do not recreate. 301 → / (or 410). Owner decision. |
| /?page_id=1088 | 200 after redirect → /給食/ | Legacy menu link (still used by the live 給食 menu item) | 301 → /給食/ |
| /image_123927839/ (and one per gallery photo) | 200 | WordPress attachment pages for every uploaded image (`data-permalink` on each gallery image) | Let 404, or catch-all 301 to the page that used the image. Owner decision. |
| /category/uncategorized/ | 200 | Category archive (only Hello World) | 301 → / or 404 |
| /author/ | 404 | — | — |
| /?s=test | 200 | WordPress search results page (Organization schema advertises `?s=` SearchAction) | Drop; remove SearchAction from structured data |
| /feed/ , /comments/feed/ | 200 | RSS feeds | Drop (or 410). No real posts exist. |
| /sitemap.xml | 200 | Lists /, /news/, /園での生活/, /年間行事/, /給食/, /園について/, /2026/05/11/hello-world/ | Regenerate with the 6 real pages only |
| /news-sitemap.xml | 200, empty | Jetpack news sitemap | Drop |
| /robots.txt | 200 | WordPress.com default; references both sitemaps | Replace with simple robots.txt pointing at new sitemap |
| /does-not-exist-xyz/ | 404 | Theme 404: "Page Not Found / The page you are looking for does not exist." + search box (English) | New 404 page in Japanese (owner to approve wording) |
| /wp-login.php | blocked by robots / not fetched | Admin login | Not part of new site |

## Old origin still referenced

The WordPress.com site address **https://mikiko1113-koiau.wordpress.com/** is still used live in:
- Header nav links: トップページ, 園について submenu (ごあいさつ / スタッフ紹介 / 施設紹介), 園での生活 parent, 給食 (?page_id=1088), お知らせ
- Home page buttons 「園について」 and 「園での生活」
- The home hero image URL (web_cover_….png)
- `EditURI` link tag (xmlrpc.php?rsd)

On the new site, every one of these must become a relative internal path.

## Not verified (needs owner / DNS check)

- Whether www.suginokoschool.com redirects to the apex (cross-origin request; check with `curl -I https://www.suginokoschool.com/` from your own machine).
- Whether mikiko1113-koiau.wordpress.com redirects to suginokoschool.com (it is the WordPress.com primary-domain redirect; normally yes).
