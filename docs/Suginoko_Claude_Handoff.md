# Suginoko School — WordPress migration handoff for Claude

## 0. Start here (instruction to Claude)

You are helping the owner of Suginoko School's website migrate the existing Japanese-language website from WordPress.com to a maintainable, independently hosted website. **The first task is an audit and migration plan, not implementation.** Work in Plan mode if using Claude Code. Read this entire handoff and all companion files. Survey the current live website, compare it to the supplied WordPress data, and present a specific plan based on what is actually there.

**Live website:** https://suginokoschool.com/   
**Owner's objective:** Recreate the existing site faithfully with its original content, photos, branding, navigation, and functions while making future edits much faster and easier. Avoid manually copying one Webflow element at a time. The owner has authorized recreation of their own website and assets, not replacement with a new design.  
**Critical guardrail:** Do not edit the existing WordPress website, publish anything, change DNS, cancel a subscription, transfer the domain, submit real booking inquiries, or alter mail settings during the audit. Do not deploy until the owner approves the implementation and then the cutover separately.

### What to deliver before writing code
1. An inventory of all live, discoverable pages, menus, anchors, images, styles, embeds, integrations, and site settings. Compare it with the exports, highlight discrepancies and unknowns.
2. Desktop, tablet, and mobile screenshots of every public page; document responsive behavior. Capture public visitor view while logged out, not the WordPress admin toolbar.
3. An asset migration plan: actual files the new site needs, source, download/approval status, and local destination. Identify missing images or unavailable files; do not substitute photos silently.
4. A route and redirect map, including Japanese paths, URL encoding, and confirmed legacy URLs. Document any existing SEO metadata.
5. A recommendation for architecture, hosting, cost, and how school staff will edit announcements, pictures, and page text; explain tradeoffs and choose a minimum-complexity approach. Confirm staff editing requirements first.
6. An implementation sequence with components, pages, data structures, responsive behavior, and acceptance tests.
7. A safe staging, DNS cutover and rollback procedure, with a checklist of owner decisions and unresolved blockers.
8. Stop and wait for approval. Do not start the rebuild merely because the audit is complete.

## 1. Background and existing infrastructure

- Name: すぎのこスクール / Suginoko School. Current design is the owner's own website.
- Primary public address: https://suginokoschool.com/
- WordPress.com uses an old underlying site address appearing throughout the export: https://mikiko1113-koiau.wordpress.com/. It is a migration source, not the target canonical domain.
- WordPress.com Personal plan had expired on December 4, 2026, and its domain connection showed expired December 6. The owner renewed WordPress in December 2026 and confirmed the site was restored. This was a WordPress service/connection issue, not expiration of the domain registration.
- ICANN/RDAP lookup supplied by the owner confirmed Namecheap as registrar, expiration December 13, 2027 UTC, and nameservers DNS1.REGISTRAR-SERVERS.COM and DNS2.REGISTRAR-SERVERS.COM. Recheck before cutover. Exact current DNS record values are not in the XML or verified in this pack.
- Keep the domain registered at Namecheap. There is no need to transfer it to another registrar or change its name. WordPress currently hosts the site; a new host will eventually replace WordPress as the web endpoint.
- An attempted visual import into Webflow did not produce a faithful, useful result. Prefer an AI-assisted clean rebuild using the exported structured content, live HTML/CSS evidence, and media files. Avoid spending time on repeating the failed import approach.
- WordPress administration and Namecheap credentials remain private and owner-controlled. Never request passwords, recovery codes, or API keys in a chat; never include credentials in source control.

## 2. Files, XML, and backups

### Included in this handoff
| File | Purpose |
|---|---|
| Suginoko_Claude_Handoff.md | This brief and the instructions for audit, rebuild, and cutover |
| site-content.json | All six published page bodies, exact WordPress block markup, template parts, page templates, navigation, theme/global styles JSON and available page-level SEO/template settings |
| wordpress-public-content.xml | Sanitized, XML-shaped extraction of the public content and referenced attachment entries. Original block markup preserved; internal editor/account metadata omitted. Not a complete WordPress restore/import backup. |
| public-assets.csv | 138 attachment entries that match content references, including candidate brand assets for visual verification. Asset ID, title, source URL, references, and available alt text |
| upload-url-references.csv | 169 distinct upload URLs found inside the export markup, including link/image variants. All match attachment paths after URL normalization. This does not prove the URLs still load. |
| routes.csv | Canonical page paths, WordPress page IDs, known anchors and query aliases to test |

### Original exports (keep in a separate PRIVATE backup folder)
The owner already downloaded:
- WordPress.2026-12-16.xml — full content export (approx. 1.4 MB), containing 286 records: 271 media attachment records, 6 published pages, 1 default Hello World post, 3 template parts, 2 templates, 2 navigation entries, and 1 global-styles record.
- WordPress.2026-12-16 (2).xml — media-only export (approx. 639 KB); all 271 attachment IDs and URLs are duplicates of the full export.

Important: **XML contains content and references to media, not the image/video binaries.** It is not the equivalent of the rendered site or a complete backup of every WordPress setting, plugin, or database. The full XML includes internal account/editor metadata and unused media records. The sanitized pack includes the material needed to begin planning without sharing all of that. Keep the originals offline/local and outside the public repository; when necessary use them locally in Claude Code with the owner's authorization, rather than uploading entire raw exports or sensitive data into public tooling.

### Owner's asset backup steps
1. Sign in to WordPress.com, select the Suginoko site, and open Tools → Export (or locate Export in the dashboard).
2. Obtain the actual media library archive using the separate **Export Media Files** option where available. WordPress.com documents this at https://wordpress.com/support/export-your-media-library/. The typical media export is a .tar archive. If unavailable, use the official supported alternative or request WordPress support; do not install plugins/change plans casually.
3. Save the archive, both original XMLs, a list of current pages, screenshots (desktop/mobile), and screenshots/export of any published site/theme settings in a private backup folder. Keep one extra backup copy.
4. Extract locally; reconcile by attachment ID, path, filename, and visual content. Do not publish the entire media library. The website features photos of children: use only photos authorized for public website publication and verify that unused/nonpublic student images, contact records, and registration information do not enter the new site/repo.
5. Download currently public referenced assets if the archive lacks them. Check live HTTP status, content type, dimensions, and visual identity. If fetching the rendered website fails, use the owner's supplied files/screenshots and flag the gap. Preserve media rights and existing alt text; request approval if changing alt text or replacing images.
6. Save approved assets locally with a stable directory/filename mapping, preserving suitable originals; resize/compress for web distribution without distorting or cropping key content. For filenames with Japanese characters or percent sequences, normalize consistently and update every reference. Do not hotlink old WordPress assets long term.
7. Confirm the live Site Logo and favicon through rendered source and screenshots. Site logo is a dynamic block, not a guaranteed attachment ID. Candidate logo IDs include 48, 302, 309, 311, 1124, and 1127; ID 1520 is titled すぎのこスクール サイトアイコン. Confirm which image is actually used.

## 3. Site inventory derived from the XML (verify against live)

Exactly six published page records, in addition to a default Hello World post. Do not assume there are no pages/URLs beyond the export; crawl the public menu, links, sitemap, and other public site routes. Record current page titles, screenshot, layout, copy, images, navigation, and behaviors for each.

| Page | Canonical path | WordPress ID | Content/requirements |
|---|---|---:|---|
| トップページ (Home) | / | 4 | Header, full-width illustrated hero, introductory copy, childcare/program sections, photo marquee, access/map, contact details, surrounding environment, footer. Export contains 33 img elements excluding separate hero template. |
| 園について (About) | /園について/ | 1454 | ごあいさつ, あゆみ, 旧ベルビュー園舎, スタッフ紹介, 施設紹介, 11 img elements, embedded YouTube. Anchors #goaisatsu, #staff, #shisetsu. |
| クラス案内 (School life/classes) | /園での生活/ | 59 | 保育園 and 幼稚園, class descriptions and daily activities, 25 img elements. Keep #hoikuen and #yochien. Menu references #class, absent in export; identify its intended section from live review and add/fix with approval. |
| 年間行事 (Annual events) | /年間行事/ | 179 | 12 event headings, 13 gallery blocks and 65 img elements in XML. Preserve exact sequence across the school year, captions and photos; verify gallery behavior on live site. |
| 給食 (Meals) | /給食/ | 1088 | 食育 and existing meal-related text/photos, 9 img elements. Menu currently uses WordPress page-ID query link; migrate to canonical path and test legacy link. |
| お知らせ (News) | /news/ | 10 | Static announcement page with two img elements and Japanese content. Preserve approved live notices; decide whether editable CMS is necessary. |

Img element counts are export counts including repeats, not unique image counts and not guarantees of rendered count. Separate template/header assets add to the page inventory.

Default sample post: Hello World!, export URL /2026/05/11/hello-world/. Do not add to primary site merely because it exists in XML. Inspect live status and whether indexed/linked; agree on redirect or retired URL behavior. Inspect author/category/tag/feed/attachment URLs only to identify public links and redirect needs; do not recreate WordPress admin functionality or publish account data.

### Navigation and header
From the exported Header Navigation, template part, and screenshot:
- トップページ → /
- 園について (dropdown, parent → /園について/)
  - ごあいさつ → /園について/#goaisatsu
  - スタッフ紹介 → /園について/#staff
  - 施設紹介 → /園について/#shisetsu
- 園での生活 (dropdown, parent → /園での生活/)
  - クラス案内 → /園での生活/#class (verify/fix existing broken anchor)
  - 保育園 → /園での生活/#hoikuen
  - 幼稚園 → /園での生活/#yochien
  - 年間行事 → /年間行事/
  - 給食 → /給食/ (old menu uses page_id=1088; test)
- お知らせ → /news/
- 見学予約 → mailto:contact@suginokoschool.com
- Separately styled 見学予約 CTA → same mailto link.
Verify exact label spellings and ordering from the actual navigation HTML/JSON; preserve menu and CTA behavior. Make mobile menu and dropdowns keyboard/touch accessible.

### Visual design and layout
- Existing theme is WordPress.com Assembler (pub/assembler). The design is warm, playful, Japanese school branding; do not redesign unless the owner explicitly asks. Current owner's screenshot shows a white header, the school train logo left, brown Japanese menu labels, blue-green booking CTA with pale background, large bright-blue illustrated hero with kids, sun, birds, flowers, and green scenery.
- Header template: white background #FFFFFF, text/link #5C3A1E, 8px top/bottom padding, constrained content width 1200px, site-logo width setting 155. Verify exact computed spacing and responsive layout, because screenshot pixels vary by viewport/device.
- Hero template: original **single** cover image (attachment ID 30), center center, cover sizing, min-height 640px in XML, dimRatio 0. Source:
  https://mikiko1113-koiau.wordpress.com/wp-content/uploads/2026/05/web_cover_e5ad90e381a9e38282e38289e38197e3818f-e7949fe3818de7949fe3818d-e882b2e381a4e792b0e5a283.png
  Do not redraw or separate the children, sun, etc. if they are flattened into the original image. Verify crop/height at desktop and mobile so faces and school name remain visible; retain any mobile-specific existing behavior.
- Global background #FFFEF5; body setting Poppins weight 400, line-height 1.5; heading setting Urbanist weight 400, line-height 1.2, letter-spacing -0.01em; h3/h4 weight 500. These are WordPress settings, not proof of which Japanese font is actually rendered. Inspect loaded font files, Japanese fallback stack, and computed sizes, colors and spacing. Review licensing if self-hosting fonts.
- Theme global style JSON contains palette, typography, layouts, button styling, block variations and settings. Convert needed styles into clear CSS tokens/components rather than recreating WordPress dependency classes. Screenshot audit and computed CSS fill in the theme's default values absent from WXR.
- Exported templates: Header, Hero Header, Footer; Pages and Page with Hero. Normal page template uses post-content padding 25px top/40px left/right/bottom; hero page template 25px top, 55px bottom, 0px horizontal padding. Check theme container widths and how blocks override these values.
- Footer contains centered すぎのこスクール text; verify exact live footer links and any platform branding visible to anonymous visitors.
- WordPress black admin toolbar in owner screenshot is logged-in-only UI. Do not reproduce it. Test logged out.

### Functional details to migrate
- Booking CTA is a direct email link, not a confirmed form. Retain existing behavior unless audit finds something different or owner asks for a new booking process. Do not replace it with a form or backend by default.
- Home includes custom HTML / moving photo marquee (IDs suginoko-marquee, suginoko-track). Inspect speed, image order, sizing, looping and responsive behavior; recreate with predictable CSS/JS, no blindly executing exported scripts. Respect prefers-reduced-motion and provide accessible static equivalent.
- Homepage Jetpack map block. WordPress-specific Jetpack block cannot be assumed to work outside WordPress; use a comparable approved embed or link, preserve location, map dimensions and access instructions, and note consent/API requirements. Inspect live source.
- About page includes YouTube link https://youtu.be/Rv9LQxut0-Y; recreate embed behavior with appropriate responsive sizing and fallback.
- Exported contact information: contact@suginokoschool.com; (425) 869-7651; 8460 160th Ave NE, Redmond, WA 98052; hours shown in Japanese as 8am–6pm; map coordinates 47.6779929, -122.1267607. Verify against live website and owner before publishing.
- Inspect Google Analytics, Google Tag Manager, Search Console, other analytics, SEO plugin metadata, cookie/consent, forms, maps, video, and any third-party integrations on the actual school site. DO NOT copy tracking IDs from unrelated websites or assume a WordPress plugin is active based on unused theme style definitions.
- Keep exact Japanese content and punctuation, original links where functional, images, FAQ/contact copy, and all section anchors. Do not translate, simplify, rewrite, or fabricate dates or school details without approval.

## 4. Recommended audit method

1. Extract the supplied ZIP into a dedicated local project folder. Open that folder in Claude Code, not the root of the owner's home directory. Keep private backups outside eventual public build output. Use planning/read-only mode initially.
2. Read site-content.json as UTF-8 and the sanitized XML. Parse WordPress block comments, their JSON attributes, nested markup, and attachment IDs. The exported markup is source/reference data rather than production-ready HTML. Compare with rendered live DOM. Reconcile templates, page hierarchy, nested galleries, dynamic blocks, inline style overrides, CSS presets and external embeds.
3. Read-only crawl: request the six paths; verify HTTP status, final URL, canonical tag, titles, meta descriptions, robots and sitemap, legacy link resolution, nav hierarchy, alt text, breakpoint behavior. Review site-wide and inspect actual public content while logged out. Avoid excessive traffic or automated form submissions.
4. Capture full-page screenshots at 1440px desktop, 768px tablet, 390px mobile, and one smaller mobile width as needed. Save baseline images outside public deployment. Record observed viewport, CSS, font, hero image behavior, navigation states, CTA, scrolling/marquee, map/YouTube and galleries. Use the owner screenshot as reference if browser access is blocked. Never fill in inaccessible sections by guessing.
5. Inventory asset references incl. src, srcset, href, CSS background, poster, icon and dynamic logo. Download/verify authorized assets after audit approval; create source-to-local manifest with dimensions, checksum, alt text, missing status. Confirm permission for public student photos. Include only referenced, approved assets in build.
6. Track each page/section to its original URL and asset references. Mark “verified live,” “from export only,” or “owner confirmation needed.” Deliver audit findings and a sequence for converting every page, not just the homepage.
7. Investigate how to retain editable content. Ask who updates announcements and how often, whether the owner is comfortable with AI-assisted code edits or school staff need a browser CMS, and what monthly budget is acceptable.

## 5. Implementation (only after plan approval)

### Architecture choice
Prefer a simple, fast static or statically generated site with shared components and minimal client JS. Claude should recommend a specific stack (for example, Astro with static output and a local content collection, or Next.js static/site build if there is a concrete need) and explain why. Use neither React server infrastructure nor a separate database just for six largely static pages. A lightweight CMS or protected admin workflow is optional if staff truly need nontechnical content editing. Do not choose Webflow merely because it was the first proposed migration. Do not use an unnecessary page-builder subscription. Evaluate hosting cost, privacy, handoff, and maintainability. Vercel is familiar to the owner; an appropriate plan must support institutional/business website usage, because its Hobby plan is limited to personal noncommercial use under Vercel's terms. Consider an approved alternative if it better fits the budget. Give the school control of billing, repository and deployment ownership.

### Proposed project organization (adapt to selected framework)
- Shared Layout, Header/Navigation and MobileMenu, Footer, Hero, ContentSection, ImageGallery, Marquee, BookingLink, MapEmbed, VideoEmbed.
- One page per original canonical route, plus deliberate redirect/404 handling. Store Unicode route slugs consistently; verify URLs encoded/decoded and trailing-slash handling in chosen host.
- Editable content separated from presentation: e.g. content/pages, content/announcements, a navigation config, shared school contact config and asset metadata. For future changes, school staff should not need to find and edit scattered HTML.
- public/images (approved assets only), local optimized media, fonts if licensed and approved, global CSS variables, responsive layout styles, favicon and metadata files.
- Private repository, ignore .env*, backup archives, screenshots containing admin info, raw XMLs, scratch imports and other private data. Ensure neither build output nor source repo exposes them. Keep tokens/keys in approved secret storage only.
- Written README: install, run locally, update text/announcements/images, preview, verify, deploy/rollback. Include handoff for nontechnical editors where applicable.

### Build order
1. Create private project in approved stack, initial setup, theme tokens and layout with language attribute ja, typography and responsive rules.
2. Build header, navigation, CTA, mobile dropdown behavior/footer. Compare screenshot baseline and replace old WP URLs with correct internal paths.
3. Build homepage hero and content sections with original images/text, animations and map. Confirm visual fidelity before moving on.
4. Implement About, class/life, annual events, meals and announcements with exact public content and appropriate reusable components. Use original visual spacing and ordering; match image aspect ratios, columns, galleries and nested structure.
5. Implement functional links/anchors, map, YouTube and accessibility. Fix existing #class only after confirming intended destination. Preserve direct mailto and phone behavior.
6. Set page titles, descriptions, canonical URL, appropriate social preview images, sitemap.xml, robots.txt, favicon, existing structured data where applicable. Preserve stable routes and add server-side permanent redirects only for confirmed legacy routes, such as /?page_id=1088 if the owner confirms/actual URL resolves. Avoid redirect loops; account for query-specific redirect capabilities of host. Do not introduce unexpected new content.
7. Review actual existing tracking and consent implementation. Reconnect approved existing analytics property if appropriate; verify data, avoid duplicate tags and prevent test traffic from corrupting production analytics. Use staging noindex/access protection when possible; make sure production indexing is enabled at launch.
8. Run a production build, deploy ONLY to a private/protected preview or temporary staging hostname after approval. Keep WordPress production running untouched. Review each page side by side against baseline and get explicit sign-off.

## 6. Acceptance tests before domain cutover

All gates must pass; record evidence, not simply “done.”
- Six pages render with the original content, images, structure and links. Visual comparison at desktop/tablet/mobile; no major unintended visual changes. All fonts, original logo/favicon, hero, galleries, colors, margins, Japanese characters, and footer verified; no cropped faces/unapproved replacement photos.
- Menu parent and dropdown links work, mobile menu works, keyboard focus/escape and touch interactions work, all anchors resolve, no links accidentally lead to old WordPress origin; booking email opens correct draft link, tel link if present; test without sending email.
- Images/assets resolve on staging, no broken links, no unintended WordPress CDN dependencies, sensible alt text, appropriate sizes; independent host works with WordPress kept unchanged. Check browser console and network requests for 4xx/5xx or JS errors.
- Map and YouTube work on target devices or provide documented equivalent; reduced-motion behavior; accessible heading structure, contrast, focus indicators, meaningful landmarks, language tag and labels. No horizontal overflow.
- Test all existing URLs and verified aliases, Unicode path encoding/case, direct links, back/forward and 404. Sitemap lists canonical production URLs. SEO metadata and current indexing settings preserved; staging not indexed.
- Verify loading and performance on mobile; optimize images/fonts/caching, avoid layout shifts, reduce unused scripts. Compare Lighthouse or equivalent baseline, if available.
- Check analytics and privacy as approved, test with synthetic data only. Do not publicize private backups, student data, unused photos, admin screens or secrets. Review repository/build output.
- Confirm owner can change one announcement, text, and one photo in the chosen editing workflow, preview and publish changes. Provide README and rollback procedure. Confirm costs.
- Owner sees and approves all staging pages, design/behavior differences, and migration plan before production switch.

## 7. Safe production launch — Namecheap stays registrar

Because the school site was recently down, keep the existing WordPress service available while rebuilding. A zero-downtime cutover is the objective, not a guarantee. DNS caches, provider validation and TLS issuance can take time. Schedule a low-traffic period and have an owner available. Obtain explicit permission before making each production change.

### Before touching DNS
- Verify WordPress site is live, old DNS values known, and renewal active. Keep billing active until new website is verified stable. Keep complete local copies.
- Confirm domain ownership and Namecheap access. Screenshot/export the current Namecheap Advanced DNS and Nameservers sections, copy exact existing records including type, host, value/target and TTL. Include all A, AAAA, CNAME, ALIAS/URL redirects, MX, TXT (SPF/DKIM/DMARC, verification), CAA and SRV records as applicable. Save securely. Also document any DNS hosted outside Namecheap if nameservers changed since lookup.
- Determine current email provider and test the existing school address with authorized test mail. If email depends on root DNS or other records, confirm with provider before changing anything. Do not change mail records.
- In chosen hosting dashboard, add both suginokoschool.com and www.suginokoschool.com to the approved project, choose canonical non-www based on existing export and live canonical, and follow current provider-specific domain verification setup. Do not assume generic IPs; copy exact new host records from the dashboard. Docs for Vercel if selected: https://vercel.com/docs/domains/working-with-domains/add-a-domain.
- Prepare a record-by-record change plan and rollback table. Identify only the web-routing records that conflict with the new host. Do not automatically remove unrelated DNS/verification entries or change nameservers. If a record serves multiple functions, stop and verify. Confirm TLS, any CAA compatibility, root/www redirects and verification requirements.
- If practical and allowed, lower only the relevant web record TTL ahead of cutover and wait for prior caches to expire. Owner approval required for even preparatory DNS changes.

### Cutover procedure
1. Keep old WordPress instance running; verify latest content matches approved staging. Confirm backup and rollback table.
2. On Namecheap → Domain List → Manage → Advanced DNS, update only the specifically approved web records for root and www to provider-issued values. Remove or replace conflicting web records only as required by provider. Leave MX, SPF, DKIM, DMARC, and other unrelated records unchanged; keep registrar, nameservers and registration intact. Never enter guessed values. Namecheap's A record guide: https://www.namecheap.com/support/knowledgebase/article.aspx/319/2237/how-can-i-set-up-an-a-address-record-for-my-domain/.
3. Verify host's domain validation and HTTPS certificate issuance for root/www. Set www redirect to canonical root if appropriate. Use HTTPS only once certificate is healthy; confirm HTTP redirect.
4. Wait for DNS caching as needed; test via incognito, multiple devices/networks, and a DNS lookup. During propagation some visitors can hit old WordPress and others new hosting; both should remain functional. Check all six pages, images/embeds, SEO metadata, menu/booking and mail deliverability. Verify new site's indexability and sitemap; if applicable submit sitemap in existing Search Console property. Same domain means no domain change-of-address submission.
5. Monitor status, site errors, search traffic, and contact pathways for at least 1–2 weeks (or agreed duration) before closing WordPress. Do not cancel Namecheap registration. Only cancel WordPress hosting after explicit owner approval, successful tests, stable operation, and confirmation that no site assets, email, or other services still rely on WordPress.

### Rollback if site fails
1. Stop and alert owner if TLS fails, domain does not resolve, important pages or booking are broken, or email is impacted.
2. Restore exact previous web DNS records from the saved Namecheap record set with approval. Do not delete unrelated records or modify domain registration. Verify the old WordPress plan/site remains operational and monitor DNS propagation. Rollback is not instantaneous because of DNS cache.
3. Correct new staging site or host configuration, re-run acceptance tests, and request approval for another cutover. Avoid cancelling WordPress until no rollback need remains.

## 8. Practical next steps for Haruna

1. Download/extract this pack into a folder named Suginoko-Migration on your computer.
2. Keep the two original .xml files and media archive in a separate private backup folder, not in a public GitHub repository. You can start the audit immediately with this pack; the media archive is required for a reliable independent rebuild, not necessarily for planning.
3. Open the extracted folder in Claude Code, switch to Plan mode, and paste the prompt below. Ordinary Claude chat can read an attached brief, but Claude Code is preferable for inspecting a project, files, testing and later implementation.
4. If Claude cannot access the public site, provide screenshots of all six pages at desktop/mobile and relevant settings, or use authorized public browser inspection. Do not enable unrestricted account access or bypass authentication.
5. Review the plan before allowing implementation. Do not do DNS changes now.

### Ready-to-paste Claude starting prompt

Read Suginoko_Claude_Handoff.md, site-content.json, wordpress-public-content.xml, public-assets.csv, upload-url-references.csv, and routes.csv in this folder. This is my existing school website, https://suginokoschool.com/, which I created. I want to move away from WordPress while preserving the original Japanese text, all pages and their layouts, branding, photos, links, menus, mobile behavior and current functionality as closely as possible. WordPress is live now after renewal, and the domain is registered through Namecheap. I do not want downtime or manual element-by-element rebuilding.

For now, work in PLAN MODE ONLY. Audit the public live site in read-only mode, compare it with the XML-derived data, take desktop/tablet/mobile screenshots of each page if your tools allow, inspect the original layouts and responsive behavior, and identify every page, component, asset, integration and existing link/anchor. Explain anything you cannot verify. Inventory the media and tell me which originals or files I still need. Recommend the simplest maintainable stack and hosting plan with costs and a practical editing workflow for future school updates; ask me if a CMS is truly needed. Produce a complete, phased rebuild plan, route/redirect map, staging test checklist, Namecheap DNS cutover and rollback plan. Preserve my website as it is; do not redesign it, rewrite its Japanese text, replace images, or add features unless I approve. Do not write implementation code, modify WordPress, deploy, change DNS/email, cancel anything, send real inquiries or add paid services until I approve each phase. Stop after giving me the audit and detailed plan.

## Reference links
- WordPress.com actual media export: https://wordpress.com/support/export-your-media-library/
- Claude Code planning/workflow: https://code.claude.com/docs/en/how-claude-code-works
- Vercel domain configuration (if chosen): https://vercel.com/docs/domains/working-with-domains/add-a-domain
- Vercel plans: https://vercel.com/docs/plans
- Google SEO guidance on URL moves: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

This handoff is based on the original supplied exports and the owner's screenshots/domain information. It is not a completed live audit; dynamic settings, unexported files, actual rendering and integrations require verification. No production setting was changed by preparing it.
