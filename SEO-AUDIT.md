# Trans Cargo: technical, on-page and schema audit + Phase 7 launch check

Audit date: 2026-11-13. Audited: the production build (`next build` + `next start`) of all 68 pages, compared with the live site www.transcargomovers.in on the same day. Everything marked **Fixed** was changed in the code during this audit and re-checked afterwards.

## 1. Summary

**SEO health score: 91 / 100** (weighted: technical 25%, content 25%, on-page 20%, schema 10%, performance 10%, images 5%, AI search readiness 5%).

| Area | Score | Why not higher |
| --- | --- | --- |
| Technical SEO | 96 | Host-level items (www/https redirects, Search Console) can only be done at launch |
| Content quality / E-E-A-T | 84 | No named author, no real customer photos, no verified review count yet (owner data) |
| On-page SEO | 97 | Nothing open |
| Structured data | 95 | Head office has no map pin (geo) until the owner shares the Google Business Profile pin |
| Performance (lab, mobile) | 86 | Homepage LCP 4.0 s on Lighthouse's simulated slow 4G (0.6 s observed locally) |
| Images | 92 | Two photos are stand-ins (pet page, Baddi/Nalagarh use brand truck photos) |
| AI search readiness | 92 | Same E-E-A-T gaps as content |

What changed in this audit, in one line each:

1. **Every page now has its own share image.** Before, only the homepage had `og:image`, so 67 pages showed no picture when shared on WhatsApp or Facebook. Now each page has a branded 1200×630 card with its own headline and photo, as a 56 to 101 KB JPEG (the old homepage PNG was 577 KB, over WhatsApp's ~300 KB preview limit).
2. **Schema graphs are complete on every page.** Inner pages pointed at the Organization, WebSite and business by `@id`, but those were only defined on the homepage, so Google saw a BlogPosting with no publisher name and Services with no provider. Each page now carries the full entities. 0 undefined references across 68 pages.
3. **One font file instead of two.** The rupee sign (₹) pulled in an extra 84 KB font file on 38 pages. It now uses the device's own font. Page weight fell by about 110 KB, First Contentful Paint went from 1.5 s to 1.2 s (mobile lab).
4. **Titles and descriptions tightened.** All 68 titles are 48 to 60 characters and all descriptions 136 to 155 characters (live site: 18 titles over 60, 25 descriptions over 160, one missing). Tricity city titles now carry a price hook ("1 BHK ₹3,500+").
5. **Sitemap upgraded**: real `lastmod` per URL and an image sitemap (58 photos). **`/llms.txt`** added for AI assistants. HSTS header added. The deprecated `Host:` line removed from robots.txt.
6. **Accessibility 100 on all tested templates** (one low-contrast label on the route strip fixed).

## 2. Phase 7 launch check

| Check | Result |
| --- | --- |
| All 65 live URLs exist in the new build with the identical slug | **Pass.** Compared against the live `sitemap.xml`: 0 missing. 3 new URLs: `/pet-moving-services`, `/testimonial`, `/faq` |
| Slugs with `,` `&` `--` (3 blog posts) | **Pass.** Served both raw and percent-encoded, canonical correct, `&` escaped in the sitemap |
| Every sitemap URL returns 200 | **Pass.** 68 of 68 |
| Sitemap = 68 URLs, no extras | **Pass** |
| Internal links | **Pass.** 69 distinct internal targets, 0 broken, 0 redirecting |
| Redirects | **Pass.** `/index.php` → `/`, `/nalagrh` → `/nalagarh`, `/about.aspx` → `/about-us` (308, treated like 301) |
| Trailing slash | **Pass.** `/mohali/` → `/mohali` (308), one URL per page |
| Unknown URLs | **Pass.** Real 404 status with `noindex` (`/blog/not-a-real-post`, `/About-Us`) |
| One H1 per page | **Pass.** 68 of 68 |
| Canonical = own URL | **Pass.** 68 of 68, absolute, `https://www.` |
| Mobile layout | **Pass.** No sideways scroll at 360 px and 375 px on any page |
| Rich Results Test | **After deploy.** Google's tool needs a public URL. A local validator against Google's required fields found 0 errors (section 5) |

## 3. Technical SEO

### Crawling and indexing

| Item | Status |
| --- | --- |
| Rendering | Every page is prerendered static HTML. Content, links, meta tags and JSON-LD are in the first HTML response; no JavaScript needed to see anything. Meta tags sit in `<head>` |
| robots.txt | Allows everything (including GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended), disallows `/api/`, lists the sitemap. **Fixed:** removed `Host:` (Yandex-only, obsolete) |
| Meta robots | `index, follow, max-image-preview:large, max-snippet:-1` on every page; 404 page `noindex` |
| Sitemap | **Fixed:** `lastmod` per URL (blog posts use their own updated date; Google only trusts lastmod when it is accurate, a single fixed date for every page is ignored); image entries for the main photo of the homepage, 7 services, 24 towns and 26 posts |
| Canonicals | Self-referencing, absolute. Query strings (`?utm_source=…`) resolve to the same canonical |
| Duplicate URLs | Trailing slash redirects; uppercase variants return 404 (no duplicate content). Old `.aspx` URL redirected |
| HTML lang | `en-IN`; `og:locale` `en_IN`. No hreflang needed (one language, one country) |
| Status codes | 68 × 200, redirects 308, unknown 404 |

### Security headers (on every response)

`Strict-Transport-Security: max-age=31536000` (**Fixed:** added), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy` (camera, mic, geolocation off), no `X-Powered-By`. A Content-Security-Policy is not set: with GTM to come it needs care, and it does not affect rankings.

### Performance (Lighthouse 12.6, mobile, simulated slow 4G, Edge headless)

| Page | Before (P / LCP / FCP) | After (P / LCP / FCP) | CLS | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 84 / 4.4 s / 1.6 s | 85 / 4.0 s / 1.3 s | 0 | 100 | 100 | 100 |
| `/household-shifting-services` | 91 / 3.4 s / 1.5 s | 91 / 2.9 s / 1.3 s | 0 | 100 | 100 | 100 |
| `/shimla` | 90 / 3.5 s / 1.5 s | 89 / 3.6 s / 1.2 s | 0 | 97 → 100 | 100 | 100 |
| `/blog/how-to-pack-and-move-a-full-kitchen…` | 93 / 3.0 s / 1.0 s | 94 / 3.0 s / 1.1 s | 0 | 100 | 100 | 100 |

- **Fixed:** the ₹ sign loaded a second Archivo file (latin-ext, 84 KB) on 38 pages. A `Rupee` font-face now maps U+20B9 to device fonts (`src/app/globals.css`). Fonts per page: 172 KB → 88 KB. Page weight, household page: 519 KB → 407 KB.
- Observed (unthrottled) LCP on this machine is 0.37 to 0.6 s. The 3 to 4 s figures are Lighthouse's model of a slow phone on slow 4G, which charges every early request (HTML ~89 KB gzipped incl. the React payload, ~160 KB JS) to the LCP. Real-user Core Web Vitals (CrUX, Search Console) after launch are what counts; check them after 28 days.
- Tried and reverted: inlining the CSS (`experimental.inlineCss`) made no measurable difference.
- Remaining ideas, low priority: serve the service-card images at the 384 px size on phones (Lighthouse estimates 39 to 90 KB saved on the homepage), and keep an eye on the homepage hero (12 KB, fine).

### AI search / GEO

- **`/llms.txt` and `/llms-full.txt`**: a curated map with key facts, and the full text of all 68 pages as Markdown, both generated from the same data as the pages (details and the GEO score in [GEO-ANALYSIS.md](GEO-ANALYSIS.md)). AI crawlers are named in robots.txt; IndexNow is ready for Bing (which feeds ChatGPT search and Copilot).
- AI crawlers are allowed. Each page answers its main question in the first two sentences, FAQs answer in 40 to 60 words, and facts carry sources: good material for AI Overviews, ChatGPT search and Perplexity.

## 4. On-page SEO

### Titles and meta descriptions

| | Live site | New build |
| --- | --- | --- |
| Titles over 60 characters | 18 | 0 (range 48 to 60) |
| Descriptions missing | 1 (`/dharampur`) | 0 |
| Descriptions over 160 characters | 25 | 0 (range 136 to 155) |
| Duplicate titles / descriptions | – | 0 / 0 |
| Wrong-city or wrong-number titles | `/packing-moving-services` ("Kolkata", 9896318411), `/mandi` ("Manali") | 0 |

**Fixed in this audit:** homepage title 64 → 55 characters ("Packers and Movers Chandigarh | Trans Cargo, Since 2018"), 17 descriptions trimmed to ≤155 (homepage included), 3 more titles shortened to ≤60, price hooks on Mohali, Panchkula, Zirakpur and Dera Bassi titles, meta keywords removed from the homepage (Google ignores them; they only show competitors the keyword list). The full old-vs-new table for all 68 URLs is in the appendix.

Rules every title follows: primary keyword first ("Packers and Movers {Town}", "{Service} in Chandigarh"), one differentiator (a price, a locality, "Local Office", "Hill Shifting"), brand last. Descriptions: what the page covers + one concrete fact (price from, distance, localities) + "Free quote".

### Headings, content, links, images

| Check | Result |
| --- | --- |
| H1 | Exactly one per page, matches the intent ("Packers and movers in Shimla") |
| Heading order | No skipped levels on any page (h1 → h2 → h3) |
| Content depth (words inside `<main>`, incl. FAQ and link blocks) | Services 1,650 to 3,740, towns 1,620 to 2,650, posts 1,740 to 2,340, company pages 815 (`/branches`) to 2,230. All above the minimum for their page type |
| Unique content on town pages | 73 to 92 percent unique per page (SITE-PLAN.md); not doorway pages |
| Internal links | Minimum 5 contextual links per page (request-quote), typical 14 to 29; long-tail anchors, none reused for the same target |
| External links | Sources only (IRCTC, Indian Railways, Akasa Air, IMD, Wikimedia Commons, Creative Commons) plus own social profiles; `target=_blank` always with `rel=noopener` |
| Image alt text | Every content image has descriptive alt text. Empty alt only on decorative images (closing CTA background, card thumbnails next to their own visible title), which is correct |
| URLs | Unchanged from the live site on purpose, including the typo slug `/blog/why-choosing-the-best-packes-…` (it has history; the title is fixed instead) |

## 5. Structured data (JSON-LD)

One `@graph` per page. **Fixed:** every inner page now ends with the three site entities (`Organization`, `WebSite`, head-office `MovingCompany`), with the same `@id` on every page, so references always resolve.

| Page type | Nodes |
| --- | --- |
| Homepage | Organization (logo, address, contact point, sameAs ×5), MovingCompany (full: address, map link, hours, price range, 24 towns + 3 states, offer catalogue of 7 services), WebSite, WebPage (description, primary image), FAQPage |
| Service (7) | WebPage (+ primary image), BreadcrumbList, Service (provider, area served, AggregateOffer only where prices are published), FAQPage, + site entities |
| Town (24) | WebPage (+ primary image), BreadcrumbList, Service (area served = the town), ImageObject with licence data for Commons photos (14), FAQPage, + site entities. Towns with a branch (Zirakpur, Dhakoli, Kharar, Patiala, Firozpur) add that branch as its own MovingCompany with geo, map and phone, and the Service is provided by the branch |
| Blog post (26) | WebPage (+ image, dateModified), BreadcrumbList, BlogPosting (headline, image, dates, author + publisher = the company with name, URL and logo, section), FAQPage, + site entities |
| Company pages | AboutPage, ContactPage, CollectionPage + ItemList (`/location`, `/blog`, `/branches`), WebPage, BreadcrumbList, FAQPage, + site entities |

Validation (local script, all 68 pages, against Google's required fields): `@context` https, one JSON-LD block per page, no null/empty/undefined values, all URLs absolute, breadcrumbs end on the page's own URL, BlogPosting headline ≤110 characters with author and publisher resolved, LocalBusiness name/address/phone/URL/image present, FAQ questions and answers present. **0 errors.** Recommended-only gaps: head-office `geo` (no confirmed pin yet) and `priceRange` on branch nodes where no prices are published.

Deliberately not marked up:
- **Review / AggregateRating**: no verified rating exists, and Google does not allow self-published reviews to earn stars.
- **LocalBusiness on towns without an office**: would be a fake address. Those pages use Service + areaServed.
- **SearchAction**: the site has no search page.
- **HowTo**: Google removed HowTo rich results in 2023.
- **FAQPage is kept** even though Google shows FAQ rich results only for government and health sites since 2023: the markup is allowed, costs nothing, mirrors visible Q&A, and Bing and AI answer engines still read it.

## 6. Social sharing (Open Graph / X)

| Tag | Status |
| --- | --- |
| `og:title`, `og:description`, `og:url`, `og:type`, `og:locale` (en_IN), `og:site_name` | All 68 pages; title and description equal the page's |
| `og:image` + width/height/type/alt | **Fixed:** all 68 pages (was 1). JPEG 1200×630, 56 to 101 KB, page-specific alt |
| `twitter:card` `summary_large_image` + `twitter:image` | All 68 pages |
| Blog posts | `og:type article` + `article:published_time`, `modified_time`, `section`, `author` |

The cards are built at build time from each page's own data (`src/lib/og.tsx`; routes `opengraph-image.tsx` next to each page), so a new page gets its card automatically. The ₹ sign is written "Rs" on cards because the card font has no rupee glyph.

## 7. Issues found and what happened

| Priority | Issue | Status |
| --- | --- | --- |
| Critical | 67 of 68 pages had no `og:image` (no preview on WhatsApp/Facebook) | Fixed |
| High | Schema on 67 pages referenced entities defined only on the homepage (BlogPosting without publisher name, Service without provider) | Fixed |
| High | Homepage share image 577 KB PNG (WhatsApp drops previews over ~300 KB) | Fixed (79 KB JPEG) |
| High | Extra 84 KB font download on 38 pages for the ₹ sign | Fixed |
| Medium | 17 descriptions over 155 and 4 titles over 60 characters (cut off in results) | Fixed |
| Medium | Sitemap used one fixed `lastmod` for every page; no image sitemap | Fixed |
| Medium | Low-contrast distance labels on the route strip (3.0:1) | Fixed |
| Medium | Climate-chart tooltips widened 16 pages beyond the phone screen | Fixed (Phase 6) |
| Low | Meta keywords on the homepage | Removed |
| Low | `Host:` line in robots.txt | Removed |
| Low | No HSTS header | Added |
| Low | No `/llms.txt` | Added |
| Low | Homepage LCP 4.0 s in the slow-4G lab model | Open: watch real-user data after launch |
| Low | Head office has no `geo` in schema | Open: needs the Google Business Profile pin |

## 8. Launch day checklist (domain switch)

1. Deploy, then make `https://www.transcargomovers.in` the only host: `http://` → `https://` and `transcargomovers.in` → `www` as single 301 hops at the host/DNS level.
2. Set `NEXT_PUBLIC_GSC_VERIFICATION`, redeploy. (GTM container GTM-MN4ZDXD3 is already in the code.) In GTM, publish a GA4 tag and a `generate_lead` conversion trigger.
3. Search Console: submit `/sitemap.xml`; URL-inspect `/`, one service, one town, one post and request indexing; run the **Rich Results Test** on those four plus `/branches`.
4. Before switching, export 16 months of Search Console queries per page. Every post and page has a new title: where an old title brings real clicks for its exact wording, put that wording back (SITE-PLAN.md, Phase 6 notes).
5. Search Console → Pages → "Not found (404)": add a redirect in `next.config.ts` for any old URL that still gets impressions (old `.aspx` pages in particular).
6. Update the website link on each Google Business Profile: main profile → `/`, Zirakpur/Dhakoli → `/zirakpur`, Kharar → `/kharar-mohali`, Patiala → `/patiala`, Firozpur → `/firozpur`.
7. Retire old NAP everywhere it is listed (Justdial, Sulekha, IndiaMART, Facebook "About"): only Shop No. 2212, MariWala Town, Manimajra, +91 98129 14134, transcargo233@gmail.com.
8. Bing Webmaster Tools: import from Search Console, submit the sitemap, then run `node scripts/indexnow.mjs` to push every URL to Bing (ChatGPT search and Copilot use Bing).
9. Share 3 pages on WhatsApp/Facebook and check the preview cards (Facebook Sharing Debugger can refresh a cached preview).
10. After 28 days: Core Web Vitals report in Search Console (real users), and Search Console clicks per page against the old site.

Owner data that would lift the score further: the head office map pin, a real Google rating and review count, real job photos (team, truck in the hills, the 3 BHK case study), a named author for the guides, and confirmed prices for the towns that show cost factors only.

## 9. How to re-run the checks

- `npm run build` then `npm run start` (restart after every build).
- Every page's tags, schema and share card can be checked by fetching the page: titles and descriptions in `<head>`, one `application/ld+json` block, `og:image` pointing at `…/opengraph-image…`.
- Lighthouse: `npx lighthouse http://localhost:3000/ --only-categories=performance,accessibility,best-practices,seo` (mobile is the default).

## Appendix: live title vs new title, all 68 URLs

| URL | Live title (chars) | New title (chars) | Description chars, live → new |
| --- | --- | --- | --- |
| `/` | Trans Cargo Packers and Movers Chandigarh \| Trusted Relocation Experts (70) | Packers and Movers Chandigarh \| Trans Cargo, Since 2018 (55) | 165 → 151 |
| `/household-shifting-services` | Household Shifting Services \| Transcargo Packers and Movers Chandigarh (70) | Household Shifting Services in Chandigarh \| Trans Cargo (55) | 231 → 148 |
| `/office-shifting-services` | Office Shifting Services Chandigarh \| Professional Office Relocation Experts (76) | Office Shifting Services in Chandigarh \| Trans Cargo (52) | 207 → 152 |
| `/packing-moving-services` | Packing Shifting services Kolkata \| 9896318411 (46) | Packing and Moving Services in Chandigarh \| Trans Cargo (55) | 57 → 149 |
| `/car-transportation-services` | Car Transportation Services \| Transcargo Packers and Movers Chandigarh (70) | Car Transportation Services in Chandigarh \| Trans Cargo (55) | 200 → 152 |
| `/bike-transportation-services` | Bike Transportation Services \| Transcargo Chandigarh (52) | Bike Transportation Services in Chandigarh \| Trans Cargo (56) | 189 → 152 |
| `/warehousing-services` | Warehousing Services \| Transcargo Packers and Movers Chandigarh (63) | Warehousing & Storage Services in Chandigarh \| Trans Cargo (58) | 210 → 155 |
| `/pet-moving-services` | *new page* | Pet Relocation & Pet Moving in Chandigarh \| Trans Cargo (55) | – → 155 |
| `/mohali` | Packers and Movers Mohali \| Trans Cargo Movers (46) | Packers and Movers Mohali \| 1 BHK ₹4,000+ \| Trans Cargo (55) | 193 → 151 |
| `/panchkula` | Packers and Movers Panchkula \| Movers Packers panchkula (55) | Packers and Movers Panchkula \| 1 BHK ₹3,500+ \| Trans Cargo (58) | 146 → 154 |
| `/zirakpur` | Packers and Movers in Zirakpur \| IBA Approved Trans Cargo Movers (64) | Packers and Movers Zirakpur \| 1 BHK ₹3,500+ \| Trans Cargo (57) | 187 → 154 |
| `/kharar-mohali` | Trans Cargo Packers and Movers Kharar Mohali \| Trusted Relocation Services (74) | Packers and Movers in Kharar, Mohali \| Trans Cargo (50) | 179 → 149 |
| `/new-chandigarh` | Packers and Movers New Chandigarh \| Trans Cargo movers and packers (66) | Packers and Movers New Chandigarh (Mullanpur) \| Trans Cargo (59) | 209 → 153 |
| `/dhakoli` | Packers and Movers Dhakoli Zirakpur \| TransCargo Movers (55) | Packers and Movers in Dhakoli, Zirakpur \| Trans Cargo (53) | 172 → 151 |
| `/dera-bassi` | Packers and Movers Dera Bassi \| Movers Packers Dera Bassi (57) | Packers and Movers Dera Bassi \| 1 BHK ₹3,500+ \| Trans Cargo (59) | 188 → 148 |
| `/pinjore` | Trans Cargo Packers and Movers Pinjore \| Reliable Shifting Services (67) | Packers and Movers in Pinjore & Kalka \| Trans Cargo (51) | 153 → 154 |
| `/shimla` | Packers and Movers Shimla \| Movers Packers Shimla (49) | Packers and Movers in Shimla \| Hill Shifting \| Trans Cargo (58) | 140 → 153 |
| `/solan` | Packers and Movers Solan \| Movers and Packers Solan (51) | Packers and Movers in Solan, Himachal \| Trans Cargo (51) | 184 → 145 |
| `/dharampur` | Packers and Movers in Dharampur Solan (37) | Packers and Movers in Dharampur, Solan \| Trans Cargo (52) | missing → 148 |
| `/baddi` | Trans Cargo Packers and Movers Baddi \| Reliable Shifting Services (65) | Packers and Movers in Baddi \| BBN Relocation \| Trans Cargo (58) | 140 → 149 |
| `/nalagarh` | Packers and Movers Nalagarh \| Movers and Packers Nalagarh (57) | Packers and Movers in Nalagarh, BBN Belt \| Trans Cargo (54) | 173 → 147 |
| `/mandi` | Trans Cargo Packers and Movers Manali \| Reliable Shifting Services (66) | Packers and Movers in Mandi, Himachal \| Trans Cargo (51) | 130 → 143 |
| `/kullu` | Packers and Movers Kullu \| Movers and Packers Kullu (51) | Packers and Movers in Kullu & Bhuntar \| Trans Cargo (51) | 160 → 148 |
| `/manali` | Packers and Movers Manali \| Trans Cargo Movers (46) | Packers and Movers in Manali \| Homes, Hotels \| Trans Cargo (58) | 204 → 147 |
| `/hamirpur` | Packers and Movers in Hamirpur (30) | Packers and Movers in Hamirpur, Himachal \| Trans Cargo (54) | 161 → 142 |
| `/palampur` | Packers and Movers Palampur \| Movers and Packers Palampur (57) | Packers and Movers in Palampur \| Kangra Valley \| Trans Cargo (60) | 205 → 140 |
| `/dharamshala` | Packers and Movers in Dharamshala \| Movers Packers Dharamshala (62) | Packers and Movers in Dharamshala, McLeod Ganj \| Trans Cargo (60) | 149 → 140 |
| `/kangra` | Packers and Movers in Kangra HP \| Household & Office Shifting \| Trans Cargo (75) | Packers and Movers in Kangra & Gaggal \| Trans Cargo (51) | 192 → 136 |
| `/patiala` | Trans Cargo Packers and Movers Patiala \| Trusted Shifting Services (66) | Packers and Movers in Patiala \| Local Office \| Trans Cargo (58) | 160 → 149 |
| `/ambala-cantt` | Packers and Movers Ambala Cantt \| Movers and packers Ambala Cantt (65) | Packers and Movers in Ambala Cantt and City \| Trans Cargo (57) | 162 → 144 |
| `/firozpur` | Packers and Movers Firozpur \| Trans Cargo Movers (48) | Packers and Movers in Firozpur (Ferozepur) \| Trans Cargo (56) | 187 → 143 |
| `/fazilka` | Packers and Movers Fazilka \| Movers Packers Fazilka (51) | Packers and Movers in Fazilka and Abohar \| Trans Cargo (54) | 208 → 139 |
| `/location` | Our Locations \| Transcargo Packers & PAN India Services (55) | Packers and Movers Service Areas \| Trans Cargo Chandigarh (57) | 220 → 155 |
| `/request-quote` | Request a Quote \| Transcargo \| Get Free Estimate (48) | Request a Free Moving Quote \| Trans Cargo Packers and Movers (60) | 210 → 144 |
| `/contact` | Contact Us \| Transcargo Packers and Movers \| Get Free Quote (59) | Contact Trans Cargo Packers and Movers Chandigarh (49) | 168 → 144 |
| `/about-us` | About Us \| Transcargo Packers and Movers \| Trusted Relocation Experts (69) | About Trans Cargo Packers and Movers Chandigarh \| Since 2018 (60) | 88 → 152 |
| `/branches` | Our Branches \| Transcargo Packers and Movers & PAN India Network (64) | Trans Cargo Offices: Chandigarh, Zirakpur, Kharar, Patiala (58) | 64 → 155 |
| `/faq` | *new page* | Packers and Movers FAQ: Cost, Booking, Claims \| Trans Cargo (59) | – → 155 |
| `/why-choose-us` | Why Choose Us \| TransCargo (26) | Why Choose Trans Cargo Packers and Movers in Chandigarh (55) | 23 → 151 |
| `/working-process` | Working Process \| TransCargo (28) | Our Shifting Process, Step by Step \| Trans Cargo Chandigarh (59) | 26 → 154 |
| `/testimonial` | *new page* | Customer Reviews \| Trans Cargo Packers and Movers Chandigarh (60) | – → 146 |
| `/blog` | Trans Cargo Movers Blog \| Moving Tips, Packing Guides & Relocation Advice (73) | Moving Guides: Costs, Packing, Shifting Tips \| Trans Cargo (58) | 178 → 144 |
| `/blog/what-does-it-actually-cost-to-hire-packe…` | Packers and Movers Charges in Chandigarh Real Costs (51) | Packers and Movers Charges in Chandigarh (2026 Rates) (53) | 155 → 153 |
| `/blog/moving-on-a-budget--shifting-in-chandiga…` | Moving on a Budget: Chandigarh Shifting Under Rs 10,000 (55) | Shifting in Chandigarh Under ₹10,000: Budget Moving Tips (56) | 152 → 151 |
| `/blog/trusted-packers-in-chandigarh-for-reliab…` | Trusted Packers and Movers in Chandigarh at Best Price (54) | Trusted Packers in Chandigarh: How to Spot a Moving Scam (56) | 154 → 151 |
| `/blog/top-10-things-to-do-before-hiring-packer…` | 10 Things to Do Before Hiring Packers in Chandigarh (51) | 10 Things to Do Before Hiring Packers in Chandigarh (51) | 155 → 153 |
| `/blog/how-to-get-the-best-quote-from-packers-a…` | How to Get the Best Quote from Packers and Movers Near You (58) | How to Get and Compare Packers and Movers Quotes (48) | 154 → 151 |
| `/blog/local-vs-intercity-same-day-packers-and-…` | Local vs Intercity Same Day Packers and Movers Chandigarh (57) | Same-Day Packers and Movers Chandigarh: Local vs Intercity (58) | 137 → 153 |
| `/blog/reasons-why-moving-during-the-off-season…` | Why Off-Season Moving in Chandigarh Saves You Money (51) | Cheapest Time to Move in Chandigarh: Off-Season Guide (53) | 143 → 153 |
| `/blog/we-moved-a-3bhk-in-chandigarh-in-one-day…` | We Moved a 3BHK in Chandigarh in One Day Here is How (52) | Moving a 3 BHK in One Day: How the Day Is Planned (49) | 155 → 150 |
| `/blog/best-sectors-in-chandigarh-for-families-…` | Best Sectors in Chandigarh for Families Students (48) | Best Sectors in Chandigarh for Families and Students (52) | 147 → 149 |
| `/blog/how-to-pack-and-move-a-full-kitchen-with…` | How to Pack and Move a Kitchen Without Breaking Anything (56) | How to Pack a Kitchen for Moving: Utensils, Gas and Fridge (58) | 149 → 145 |
| `/blog/how-to-safely-pack-and-transport-your-tv…` | How to Safely Pack and Move Your TV and Home Theatre (52) | How to Pack and Move a TV and Home Theatre Safely (49) | 150 → 148 |
| `/blog/how-to-pack-clothes-efficiently-for-a-ho…` | How to Pack Clothes Efficiently for a House Move (48) | How to Pack Clothes for a House Move: Sarees to Woollens (56) | 152 → 150 |
| `/blog/how-to-pack-books,-documents,-and-import…` | How to Pack Books, Documents, and Important Files for a Move (60) | How to Pack Books, Documents and Office Files for a Move (56) | 146 → 151 |
| `/blog/how-to-move-plants-during-relocation-dos…` | How to Move Plants During Relocation Dos and Donts (50) | How to Move Plants When Shifting House: Dos and Don'ts (54) | 149 → 154 |
| `/blog/how-to-file-a-claim-if-goods-are-damaged…` | How to file a claim if goods are damaged during shifting (56) | How to File a Damage Claim After Shifting (2026 Guide) (54) | 142 → 149 |
| `/blog/local-shifting-packers-and-movers-in-moh…` | Packers and Movers in Mohali vs Chandigarh: Which Is Better (59) | Local Shifting in Mohali vs Chandigarh: How the Moves Differ (60) | 154 → 146 |
| `/blog/packers-and-movers-panchkula-reviews-and…` | Packers and Movers Panchkula Reviews and Charges 2026 (53) | Packers and Movers Charges in Panchkula: 2026 Guide (51) | 139 → 153 |
| `/blog/top-10-packers-and-movers-in-panchkula` | Top 10 Packers and Movers in Panchkula (38) | Choosing Packers and Movers in Panchkula: 10 Checks (51) | 152 → 150 |
| `/blog/packers-and-movers-price-in-zirakpur-tru…` | Packers and Movers Price in Zirakpur: Trusted Since 2005 (56) | Packers and Movers Price in Zirakpur: 2026 Rates by Route (57) | 147 → 153 |
| `/blog/why-choosing-the-best-packes-and-movers-…` | Why Choosing the best Packes and Movers in Zirakpur Matters (59) | Packers and Movers for Zirakpur Societies: NOC, Lift, Rules (59) | 156 → 148 |
| `/blog/how-much-do-packers-and-movers-charge-in…` | How Much Do Packers and Movers Charge in Dhakoli Zirakpur (57) | Packers and Movers Charges in Dhakoli, Zirakpur (2026) (54) | 154 → 154 |
| `/blog/why-bike-transportation-in-dera-bassi-ne…` | Why Bike Transportation in Dera Bassi Needs Its Own Plan (56) | Bike Transport from Dera Bassi: Papers, NOC and Prep (52) | 158 → 150 |
| `/blog/best-packers-and-movers-services-in-dhar…` | Packers and Movers in Dharamshala: Charges & Tips 2026 (54) | Moving to Dharamshala: Hill-Route Guide and Tips (2026) (55) | 138 → 150 |
| `/blog/packers-and-movers-in-kangra-complete-gu…` | Packers and Movers in Kangra: Household Shifting Guide (54) | Shifting House to Kangra: Dates, Flights and Settling In (56) | 154 → 152 |
| `/blog/packers-and-movers-in-nalagarh--a-comple…` | Packers and Movers in Nalagarh -A Complete Relocation Guide (59) | Relocating to Nalagarh for Work: Housing, Commute, Checklist (60) | 150 → 155 |
| `/blog/relocating-to-baddi-with-transcargo-pack…` | Relocating to Baddi with Transcargo Packers and Movers Baddi (60) | Relocating to Baddi for a Job: HR Paperwork and First Month (59) | 139 → 153 |
