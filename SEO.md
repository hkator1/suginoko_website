# SEO — first pass (2026-12-18)

## Keyword themes (from quick web research; verify volumes in Search Console / Google Keyword Planner)
- **JA, local intent:** レドモンド 保育園 / 幼稚園, 日本語 保育園 シアトル, イーストサイド 日本語 プリスクール, ベルビュー・カークランド 日本語 幼稚園, 日本語 プリスクール 1歳 2歳, 入園募集 2027.
- **EN, local intent:** Japanese preschool Redmond WA, Japanese daycare / childcare Eastside, bilingual (Japanese-English) preschool Redmond, Japanese language school for kids Redmond.
- Competitors/peers seen: Seattle-area Japanese preschools (e.g. Megumi Preschool), Bright Beams Academy, generic Redmond preschool directories (Care.com, Winnie).
- **Finding:** third-party directories (MapQuest, childcarecenter.us) show stale/"closed" or old "Suginoko Horizons Bellevue" listings → fix with a verified Google Business Profile and consistent name/address/phone.

## Done in code
Unique keyword-aware `<title>` + meta description per page; one `<h1>` per page (hidden h1 where design has none); canonical URLs; `lang=ja`, `og:locale=ja_JP`; Open Graph + Twitter cards; JSON-LD (`ChildCare`/`Preschool` with address, geo, phone, email, founding year 1997; `WebSite`; `WebPage`; `BreadcrumbList`); existing Google Search Console verification meta preserved; sitemap with lastmod (no Hello-World post); robots.txt; favicon set + web manifest; branded noindex 404; security headers; immutable caching for assets; legacy `?page_id=` and `/home/` 301s.

## Next (needs the owner or data)
1. Claim/verify **Google Business Profile** (category: Preschool / Child care agency; hours; photos; link the site); fix listings on MapQuest, Care.com, childcarecenter.us, Yelp, Facebook, Japanese community sites (Youmaga, 北米報知 napost).
2. Submit `https://suginokoschool.com/sitemap.xml` in the **existing Search Console** property (DNS already cut over — do this now).
3. Add meaningful **alt text** to photos (currently empty, copied 1:1; needs owner approval + per-photo review) and descriptive filenames.
4. Add an **English summary** (or `/en/` page) for English-searching parents — needs approval of copy.
5. Add opening **days** to structured data (only "8am–6pm" is published), a FAQ section (見学の流れ, 年齢, 費用) and tuition info if the owner wants it public.
6. Analytics: Vercel Web Analytics + click events are live (`site/js/analytics.js`). Optionally add GA4 later.
7. Old `/2026/05/11/hello-world/` now returns 404 on the new site (fine; ask Google to remove it in Search Console if it is still indexed).
