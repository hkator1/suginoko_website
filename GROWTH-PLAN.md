# Suginoko School — Technical, SEO & Growth Plan (Jan–Apr 2027)

Written 2026-12-24. Design changes are deliberately excluded (new year, separate track).
Status legend: ✅ done · 🟡 partly · ⬜ to do · 👤 needs the owner (accounts/decisions only you can do) · 🤖 Claude can do it in this repo.

---

## 0. Honest goals and numbers

**Baseline (old WordPress site, Jun 1–Dec 23 2026, from `reference/wordpress-baseline/`):** 3,780 views, 1,024 visitors (~150/month), 418 views from search engines, 264 direct, ~81+79 from two referrers (benchurl, youmaga.com), 20 Facebook. 3.3K of views from the US, 350 from Japan. Home page 1.5K views, 園について 598, クラス案内 527, 年間行事 265, お知らせ 223, 給食 149.

**Realistic targets** (a single-location preschool serving a niche community, ~Eastside Seattle):

| Metric | Today | 3 months | 6 months |
|---|---|---|---|
| Monthly visitors | ~150 | 600–1,500 (4–10x) | 1,500–3,000 (10–20x) |
| Google Business Profile views | unknown (claim first) | measured | +50–100% |
| Tour/enrollment inquiries (email, phone, form clicks) | unknown | tracked | +100%+ |
| Google reviews | ? | 15+ | 30+ |

**100x is not a realistic goal** for a school that can only enroll a few dozen children. The metric that matters is *qualified local inquiries and tours*, not raw visits. Everything below is aimed at "Japanese-speaking and Japan-curious families within ~25 miles searching for childcare", in both Japanese and English. Rankings take 2–6 months to settle, so judge progress at 90 days, not 2 weeks.

---

## 1. What is already done (live as of 2026-12-24)

✅ Fast static site on Vercel, HTTPS, clean URLs, `www`/`http` redirects
✅ Unique title / description / canonical per page, `robots.txt`, `sitemap.xml`
✅ JSON-LD (school/LocalBusiness with address, phone, email, map link)
✅ 1200×630 share images, favicon, `ja` language tags
✅ Responsive WebP images + lazy loading (phone page weight 1–38 MB → 0.1–1.5 MB)
✅ Cookie-free YouTube embed, privacy-friendly analytics with click tracking (form, email, phone, map, enrollment link)
✅ Duplicate `*.vercel.app` copy blocked from indexing; old WordPress `?page_id=` URLs redirect
✅ ~78 photos with Japanese alt text; invisible a11y fixes; 31 automated tests

---

## 2. Phase 1 — Foundations that unlock everything else (this week) 👤

These cost nothing and are the highest-return items. Local rankings are driven mainly by Google Business Profile and reviews (Whitespark 2026 survey ranks the *primary GBP category* first of ~187 factors; BrightLocal puts GBP signals ~32% and reviews ~20% of local-pack weight).

1. 👤 **Google Search Console** — add `suginokoschool.com` as a *Domain* property (verify via DNS TXT at Namecheap), submit `https://suginokoschool.com/sitemap.xml`, use *URL Inspection → Request indexing* on all 7 pages. This is also how we'll track rankings (see §8).
2. 👤 **Google Business Profile (GBP)** — claim/verify "Suginoko School". Name exactly as on the site (no keyword stuffing; Whitespark flags it as a negative). Primary category: **Preschool** (or *Child care agency*/*Kindergarten* — choose after checking what top competitors use); add secondary categories. Add: address, phone `425-869-7651`, website `https://suginokoschool.com/`, hours, "Japanese language" attribute, photos (exterior, classrooms, activities — with family consent), service area, short human-written description (avoid AI-boilerplate), Q&A, and a weekly Post (events/enrollment). Add the **2027 enrollment** as a post with the `/入園募集/` link.
3. 👤 **Reviews** — ask enrolled/alumni families for honest Google reviews (a QR code/short link to the review form; put it on the enrollment flyer and in a newsletter). Target 15 in 90 days, then a steady trickle (recency and sustained flow are ranking factors). Reply to every review. Never buy or incentivize reviews.
4. 👤 **Fix conflicting listings (NAP consistency)** — search results currently show: MapQuest marking the school **Closed**, a childcarecenter.us listing under an old name/address ("Suginoko Horizons Childcare, Bellevue", licensed 2006), and **two different phone numbers** (425-462-5426 vs 425-869-7651). Claim/correct: MapQuest, childcarecenter.us, Care.com, GuideStar, Yelp, Apple Business Connect, Bing Places, Facebook, Youmaga/Napost listings. Name, Address, Phone must be identical everywhere.
5. 👤 **Bing Webmaster Tools** (import from Search Console, 2 min) and **Apple Business Connect** (Apple Maps/Siri).
6. 👤 **Google Form** — switch "Accepting responses" ON before **2027-01-05** (currently redirects to `/closedform`, so every click is a lost inquiry).
7. 👤 Decide the **10:00 vs 13:00** time on the enrollment page; give me opening **days**, social profile URLs (Facebook, Instagram, YouTube), and a **tuition range** if you're willing to publish one → I add them to structured data (§3).

---

## 3. Phase 2 — Technical SEO (Claude, in this repo) 🤖

### 3.1 Structured data (quick win, high value)
- ⬜ `openingHoursSpecification` (days + 8:00–18:00), `sameAs` (socials, GBP URL), `priceRange`, `foundingDate: 1997`, `areaServed`, `knowsLanguage: ["ja","en"]`, `numberOfEmployees`/`audience` (age range 1–5), `geo` coordinates
- ⬜ Upgrade type to `["Preschool","ChildCare","LocalBusiness"]` (check which schema.org types validate best)
- ⬜ `BreadcrumbList` on inner pages; `WebSite` + `Organization` with logo; `Event` markup for open house/tours; `FAQPage` on the new FAQ page
- ⬜ Validate with Google's Rich Results Test and Schema.org validator; add a test that JSON-LD parses and has required fields

### 3.2 Titles, descriptions, headings (after keyword step, §4)
- ⬜ Rewrite titles/descriptions to lead with the searched phrase and the city (e.g. "レドモンドの日本語保育園・幼稚園 | すぎのこスクール"; English equivalents on the English page). Keep titles ≤ ~30 JP characters / 60 Latin, descriptions ≤ ~110 JP chars / 155 Latin (class, meals and about descriptions are currently too short: 65–73 chars)
- ⬜ Fix heading hierarchy on all pages (one h1, no skipped levels; home currently jumps h1→h4/h6, 園での生活 skips to h5/h6, 年間行事 uses bullet strings as headings, 給食 only has "食育"). Needs CSS so visual look doesn't change → visual review
- ⬜ Add a short intro paragraph with natural keywords on 給食 and お知らせ (thin pages)
- ⬜ Internal linking: each page links to the 2–3 most related pages with descriptive anchor text; "tour/apply" CTA on every page

### 3.3 International / bilingual setup
The site is Japanese-only, but many local families search in English ("Japanese preschool Redmond", "bilingual daycare Bellevue"). This is probably the single biggest *traffic* opportunity.
- ⬜ English pages under `/en/` (home/about, programs by age, daily schedule, enrollment & tours, FAQ, contact). Real translations, not machine-only
- ⬜ `hreflang` annotations (`ja`, `en`, `x-default`) + language switcher + separate sitemap entries
- ⬜ Add `/en/` pages to the build (`pages.json` + `site.json`), tests for hreflang reciprocity

### 3.4 Indexing & crawl hygiene
- ⬜ `sitemap.xml`: add `<image:image>` entries for key photos; keep `lastmod` real (already from git)
- ⬜ `robots.txt` check, add `Sitemap:` line (✅ present), ensure no `noindex` leaks to production (test exists for vercel.app only → add production assertion)
- ⬜ 301 map for **every** old WordPress URL pattern (post URLs, `/category/`, `?p=`, attachments `B_suginoko1` etc. — attachment pages got views on WP). Check Search Console "Pages → Not found (404)" weekly in month 1
- ⬜ Trailing-slash/canonical consistency check; drop query strings from `page_id` redirects
- ⬜ Link the map directly to `https://www.google.com/maps?q=…` (removes a redirect hop)

### 3.5 Performance (Core Web Vitals — a ranking signal, and mobile speed matters for parents on phones)
- 🟡 Images done. Remaining:
  - ⬜ Inline critical CSS and defer the rest (`wp-a.css` is 168 KB raw / 4 render-blocking files) and purge unused theme CSS
  - ⬜ Re-compress the **originals** (41 files > 1 MB still shipped for the lightbox) to ≤ 400 KB; generate AVIF as the first `srcset` source
  - ⬜ Preload only the true LCP image per page (`/入園募集/`, `/news/` need `fetchpriority=high`)
  - ⬜ Marquee on home: fewer eager images, `content-visibility:auto` on below-the-fold sections
  - ⬜ Measure with PageSpeed Insights / CrUX real-user data in Search Console (field data takes 28 days to appear); budget: LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on mobile
  - ⬜ Add a CI check (Lighthouse CI or the existing Playwright script) that fails if a page exceeds a weight budget

### 3.6 Security, reliability, headers
- ⬜ Content-Security-Policy (report-only first; allow Google Maps, YouTube-nocookie, Vercel analytics), HSTS `includeSubDomains; preload` (only once all subdomains are HTTPS), `Permissions-Policy`, `Referrer-Policy`
- ⬜ Custom 404 helpful links (✅ exists), uptime monitor (UptimeRobot/Better Stack, free), alert on build failures
- ⬜ DNS: confirm SPF/DKIM/DMARC for `contact@suginokoschool.com` (deliverability of inquiry replies) 👤
- ⬜ Dependabot / `npm audit` in CI (no runtime deps today — low risk)

### 3.7 Accessibility (also helps SEO/UX)
- ⬜ Contrast: darken CTA blue (#4b90ab → ~#2f6f8c), green (#4d8c5e → ~#3a7a4c), orange pill, Maps button (WCAG AA 4.5:1) — **visible → review**
- ⬜ Schedule tables get `<th scope>` / captions; one `<header>` landmark; mobile-menu focus trap; remaining alt text for the ~80 images still `alt=""` that are not decorative
- ⬜ Add automated axe check to the test suite

### 3.8 Analytics & measurement
- ✅ Vercel Analytics + click events. ⬜ Add events: scroll depth on `/入園募集/`, "tour page viewed", language switch, outbound social clicks, 404s
- ⬜ Add **UTM links** (👤 use in newsletters, flyers, GBP posts, social) so sources are identifiable: `?utm_source=flyer&utm_medium=qr&utm_campaign=2027-enroll`
- ⬜ Optional: Google Analytics 4 (free, gives audience/acquisition reports) — needs a cookie/privacy-notice decision. Plausible/Umami are privacy-friendly alternatives
- ⬜ Privacy policy page (also needed if a form/analytics is used) — 👤 approve wording

### 3.9 Conversion (turning visits into tours)
- ⬜ A dedicated **"見学予約 / Book a tour"** page with a short form (name, child age, preferred dates) that emails the school; the Google Form is the fallback. Spam protection (honeypot / Cloudflare Turnstile)
- ⬜ Click-to-call and click-to-email in a sticky mobile bar
- ⬜ Add enrollment deadlines/open-house dates as `Event` schema and as a visible banner (✅ home notice exists)
- ⬜ Track conversion goals in Vercel Analytics and review monthly

---

## 4. Phase 3 — Keyword & content strategy 🤖 + 👤

**Search landscape observed (2026-12-24 searches):** English "Japanese preschool Redmond WA" returns directory pages (MapQuest, GuideStar, childcarecenter.us, Care.com, Youmaga town info) — not your own site, and several show the school as closed or under an old address. Japanese queries return Youmaga (Japanese-language local community site) and Napost listings for competitors: **Asia Pacific Language School (Bellevue; JA/ZH/EN; open houses)**, **Megumi Preschool (Bellevue; ages 3 months–5)**, **BCA Bilingual Preschool (Bellevue)**, and Nozomi Japanese Christian Fellowship (Redmond). Your own site is a strong brand-name result but is not yet competing for generic queries — that is the opportunity.

### 4.1 Target keyword clusters (to validate with Search Console data + Google Keyword Planner/Trends)
| Intent | Japanese | English |
|---|---|---|
| Core local | レドモンド 保育園 / 日本語 幼稚園 レドモンド / ベルビュー 日本語 保育 / シアトル 日本語 プリスクール / イーストサイド 日本語 幼児教育 | Japanese preschool Redmond / Japanese daycare Bellevue / bilingual preschool Eastside / Japanese immersion preschool Seattle |
| Programs | 1歳 2歳 保育 / 年少 年中 年長 クラス / 日本語 補習 前 | toddler program ages 1–5 / Japanese kindergarten prep |
| Trust / details | 給食 手作り 日本食 / 季節行事 / 見学 | Japanese lunch preschool / tours / tuition |
| Brand | すぎのこスクール / Suginoko School Redmond | Suginoko preschool reviews |
| Seasonal | 2027年度 入園募集 / オープンハウス | 2027 preschool enrollment Redmond |

### 4.2 Content to add (one page = one intent)
1. ⬜ **English home + programs page** (highest priority, §3.3)
2. ⬜ **FAQ** (ja + en): ages accepted, hours, tuition ranges, lunch, language mix, bilingual vs immersion, transition to kindergarten/Japanese Saturday school, licensing, tours. Real answers from you → FAQPage schema
3. ⬜ **Tuition & enrollment steps** (ja + en) — pages that publish clear fees convert better and rank for "cost" queries
4. ⬜ **Teachers / staff** page with qualifications (Japan/US credentials already mentioned) — builds E-E-A-T
5. ⬜ **Neighborhood pages**: "Japanese preschool near Redmond / Bellevue / Kirkland / Sammamish / Issaquah" — genuinely useful (drive time, how to get there), not doorway spam
6. ⬜ **News/blog**: one short post per month (event recap + photo + date). Fresh content, internal links, and shareable. Seasonal posts (open house, Hinamatsuri, Undokai, Setsubun)
7. ⬜ **Licensing & safety** statement: WA DCYF license number/status link (verify current license at DCYF "Child Care Check"; directories show a 2006 initial license) 👤
8. ⬜ **Photo/video gallery** with captions and a school-intro video (✅ YouTube exists) on the English page too

Write for parents, not for algorithms: avoid keyword stuffing, avoid AI-boilerplate (Google/Whitespark flag it); use real names, places, and details from the school.

---

## 5. Phase 4 — Authority and backlinks 👤 (Claude drafts outreach text)

Backlinks that matter for a local school are relevant *and* local. Target 15–25 quality links in 6 months. Never buy links.

1. **Local/Japanese community**: Youmaga (youmaga.com — already sends ~79 visits), Napost, Seattle Japanese community calendars, US Lighthouse magazine (already referred), Japanese Chamber of Commerce of Washington, Japan America Society of the State of Washington, Seattle Japanese school/補習校 community boards, Consulate-General of Japan in Seattle "life in Seattle" resources
2. **Chambers and civic**: Redmond Chamber of Commerce, Bellevue Chamber, City of Redmond/Bellevue family resource pages, Eastside Parent/ParentMap directories, Seattle's Child, Redmond Reporter/Patch event listings
3. **Education/childcare directories**: WA DCYF "Child Care Check", Child Care Aware of Washington, Winnie, Care.com, Yelp, ParentMap Preschool Guide, Apple/Bing/Foursquare
4. **Events as link magnets**: open house, Japanese cultural events (Obon, Tanabata, mochi tsuki) → submit to community calendars with a link to `/年間行事/`
5. **Partners**: Japanese bookstores/restaurants/grocers (Uwajimaya, Mitsuwa), Seattle Japanese schools, pediatric/dental offices serving the community — mutual "recommended by" links
6. **Press/story pitches**: "Founded 1997 — 29 years of Japanese early education on the Eastside" to local papers/Japanese-American press; alumni stories
7. **Social proof**: Facebook page (ensure it links to the site; ✅ `facebook.com/suginokoschool` already clicked 4×), Instagram, YouTube channel with the same NAP; GBP posts
8. **Reclaim old WordPress link equity**: sites that linked to `mikiko1113-koiau.wordpress.com` (877 clicks!) should be asked to update the link to `https://suginokoschool.com/`; keep the WordPress site up with a clear "moved" notice/link until links migrate (don't change it without approval — see guardrails)
9. Track new/lost backlinks in Search Console → Links (free) monthly.

---

## 6. 90-day calendar

| When | Action |
|---|---|
| **Week 1 (by Jan 5)** | GSC + Bing + GBP claim & verify; Google Form ON; fix MapQuest/directories; collect socials/hours/tuition from owner; UTM links on flyers |
| **Week 2** | Claude: structured-data upgrade, redirects audit, a11y contrast (reviewed), CSP report-only; start review requests |
| **Weeks 3–4** | Keyword validation in GSC; rewrite titles/descriptions; FAQ page (ja); tuition/enrollment page; tour-booking page |
| **Month 2** | English `/en/` pages + hreflang; 5–10 directory/community listings with links; GBP weekly posts; first monthly news post |
| **Month 3** | Neighborhood pages; critical-CSS/AVIF performance pass; first ranking/traffic review; outreach to Youmaga/chambers/ParentMap; ask WordPress-link owners to update |
| **Monthly after** | 1 news post, 2 GBP posts/week, new reviews, GSC review, fix 404s, update `lastmod`, check Core Web Vitals |

---

## 7. Risks & guardrails
- Do not change the WordPress site or Namecheap DNS without approval (the DNS TXT for Search Console is a one-line add you do yourself).
- Don't publish children's names/faces without family consent; use group photos and permission forms.
- Don't promise rankings; local results depend on competition and reviews.
- Keep the NAP (name, address, phone, hours) identical everywhere; change it in `site/site.json` and the GBP together.
- Any wording change on the enrollment page should come from you (dates/times are owner-confirmed values).

---

## 8. How to track progress (set up in Phase 1)
1. **Google Search Console** — Performance → queries/pages/CTR/average position; Pages (indexing); Core Web Vitals; Links. Export monthly into a sheet.
2. **GBP Insights** — searches, views on Search vs Maps, calls, direction requests, website clicks.
3. **Vercel Analytics** — visitors, top pages, referrers, custom events (application form, email, phone, map, enrollment link).
4. **Rank snapshots** — manually check 10 target queries monthly in an incognito window set to Redmond/Bellevue (or free rank trackers); log position in a sheet.
5. **Funnel** — visitors → `/入園募集/` views → form/email/phone clicks → tours booked → enrollments (ask families "how did you find us?" at tour; log it).
6. **Scorecard** each month: visitors, search impressions/clicks, avg position for core queries, GBP actions, reviews count/rating, inquiries, tours.

---

## 9. Task checklist (copy into your tracker)
**Owner 👤:** GSC verify · Bing · GBP claim/verify/complete · Apple Business Connect · fix MapQuest/childcarecenter/other listings · review-request flow + QR · turn Google Form ON · confirm 10:00/13:00 · hours/days · socials · tuition (optional) · license number · photo consent · outreach emails (drafts provided) · monthly news content · privacy-policy approval.
**Claude 🤖:** structured data · titles/descriptions · headings · English pages + hreflang · FAQ/tuition/tour/staff/neighborhood pages · image/CSS performance · CSP/HSTS · accessibility fixes · redirects audit · analytics events + UTMs · tests/CI budgets · monthly report template.

---
*Sources used in this research:* [Whitespark Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/), [BrightLocal Google local algorithm](https://www.brightlocal.com/research/google-local-algorithm/), [Uberall local ranking factors](https://uberall.com/en-gb/resources/blog/the-most-important-local-search-ranking-factors-you-need-to-know-now), [Vida preschool SEO guide](https://vida.io/blog/preschool-seo-company), [Youmaga town info](https://www.youmaga.com/town-info/en/4202), [MapQuest Suginoko listing](https://mapquest.com/us/washington/suginoko-preschool-24330845), [childcarecenter.us listing](https://childcarecenter.us/provider_detail/suginoko_horizons_childcare_bellevue_wa), [WA DCYF licensing](https://dcyf.wa.gov/services/early-learning-providers/operating-licensed-child-care). Competitor and listing details come from web-search snippets and may be outdated; verify before acting. Vendor SEO claims are opinion; Whitespark/BrightLocal are expert surveys, not Google statements.

---

## 10. Old domain suginoko.com (checked 2026-12-24)
- Still registered (created 2008, paid through 2028-08-07, registrar Dynadot) but now on Afternic nameservers and serving a live page — i.e. owned by someone else, likely listed for sale. Wayback Machine has snapshots of the old site (e.g. 2025-11-07).
- **Best option:** buy it back (check the Afternic/Dynadot listing), then 301-redirect `suginoko.com` and `www.suginoko.com` to `https://suginokoschool.com/` to pass old link value.
- **If not obtainable:** find pages that linked to suginoko.com (Wayback, Common Crawl, Ahrefs Webmaster Tools) and ask those sites to update links to suginokoschool.com. Prioritise Japanese community sites, directories, press.
- Do not use look-alike domains as a substitute.
