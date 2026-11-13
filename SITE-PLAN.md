# Trans Cargo: full-site inventory and build plan

Crawl date: 2026-11-11. Source: live `sitemap.xml` + a full link-following crawl of www.transcargomovers.in + probes of common/old URLs + a `site:` search.

## 1. What exists on the live site

### 1a. Live, indexable pages (all 200, all in sitemap): **65**

| Type | Count | URLs |
| --- | --- | --- |
| Homepage | 1 | `/` |
| Service pages | 6 | `/household-shifting-services`, `/office-shifting-services`, `/packing-moving-services`, `/car-transportation-services`, `/bike-transportation-services`, `/warehousing-services` |
| Location pages | 24 | Tricity (8): `/mohali`, `/panchkula`, `/zirakpur`, `/kharar-mohali`, `/new-chandigarh`, `/dhakoli`, `/dera-bassi`, `/pinjore` · Himachal (12): `/shimla`, `/solan`, `/baddi`, `/nalagarh`, `/dharampur`, `/mandi`, `/kullu`, `/manali`, `/hamirpur`, `/palampur`, `/dharamshala`, `/kangra` · Punjab/Haryana (4): `/patiala`, `/ambala-cantt`, `/firozpur`, `/fazilka` |
| Blog index | 1 | `/blog` |
| Blog posts | 26 | listed in section 5 |
| Company / utility | 7 | `/about-us`, `/contact`, `/request-quote`, `/location`, `/branches`, `/why-choose-us`, `/working-process` |

### 1b. URLs NOT in the sitemap that still matter: **6**

| URL | Status now | Linked from | Action in new build |
| --- | --- | --- | --- |
| `/testimonial` | **500 error** | all 66 pages (menu) | Build it: real reviews page (Review schema only for genuine reviews) |
| `/pet-moving-services` | **404** | 29 pages | Build it as 7th service page (new ranking opportunity, fixes 29 broken links) |
| `/faq` | **500 error** | not linked | Build it: master FAQ hub |
| `/nalagrh` (typo) | 301 → `/nalagarh` | `/office-shifting-services` | Keep 301 |
| `/index.php` | 200 duplicate of `/` | – | 301 → `/` |
| `/about.aspx` (old site) | 404 but **still in Google's index** | – | 301 → `/about-us` (plus any other old `.aspx` URLs Search Console shows) |

`/blog?page=2,3…` returns the same page with canonical to `/blog` (harmless, nothing to do).

**Total known URLs: 71** (65 live + 3 to build + 3 redirects).
**Pages to build in the new site: 68** (65 existing + `/pet-moving-services`, `/testimonial`, `/faq`).

## 2. Problems on the live site (why it under-ranks)

**Internal linking is the biggest gap**
- The live homepage links to only **one** location page (Baddi). The other 23 cities get links only from each other.
- Every location page links to all 23 other cities (a flat 24-way mesh) and to **zero** blog posts. No city ↔ service links.
- Every blog post has only ~8 inbound links (blog index only). Posts don't pass value to the money pages.

**Thin pages (word count)**
- Money pages that are too thin: `/household-shifting-services` 540, `/packing-moving-services` 514, `/car-…` 913, `/bike-…` 944, `/panchkula` 942 (a top-3 city!), `/kangra` 954, `/firozpur` 892, `/fazilka` 844.
- Utility pages: `/request-quote` 210, `/location` 225, `/branches` 247, `/contact` 261, `/working-process` 315, `/why-choose-us` 371, `/about-us` 648.
- Bloated: `/zirakpur` 4,784 words (padding, not depth).

**On-page bugs**
- `/packing-moving-services` title is "Packing Shifting services **Kolkata** | 9896318411": wrong city and a different phone number.
- `/mandi` title and description say **Manali**: competes with `/manali`, and `/mandi` ranks for neither.
- `/dharampur` has no meta description.
- Location H1s are wrapped in `<strong>` (Patiala double-wrapped).
- NAP inconsistency (3 addresses, 2 emails, 2 phone numbers). See SEO-NOTES.md.

**Keyword cannibalisation (same intent, several URLs)**
- Chandigarh cost: homepage pricing vs `what-does-it-actually-cost…` vs `moving-on-a-budget…10000` vs `trusted-packers-in-chandigarh…best-price` (701 words, targets the homepage keyword).
- Zirakpur: `/zirakpur` + `/dhakoli` + 3 blog posts.
- Panchkula: thin `/panchkula` + 2 blog posts that are longer than it.
- Dharamshala, Kangra, Nalagarh, Baddi: blog titles "Packers and Movers in X" fight their own city page.

## 3. Architecture: hub and spoke, max 2 clicks to any money page

```
Homepage (packers and movers Chandigarh)
├── 7 service hubs  ── link to top cities with service-modified anchors
├── /location hub   ── groups 24 cities by region
│     ├── Tricity (8)  ├── Himachal (12)  └── Punjab/Haryana (4)
├── Trust pages: about-us, branches, testimonial, faq, why-choose-us, working-process
├── Conversion: request-quote, contact
└── /blog          ── every post points UP to one money page
```

**Search intent per page type** (one primary intent per URL, no overlap)

| Page type | Intent | Primary keyword pattern |
| --- | --- | --- |
| Homepage | Commercial-local | packers and movers Chandigarh |
| Service page | Commercial | {service} services in Chandigarh |
| City page | Transactional-local | packers and movers {city} |
| Blog post | Informational | how / cost / checklist / comparison questions |
| `/location` | Navigational | areas we serve |
| `/branches` | Navigational-local | office addresses (NAP only, distinct from `/location`) |

## 4. Internal linking rules (applies to every page)

1. **Contextual links carry the weight, not the footer.** Footer/menu use plain names ("Mohali"). Descriptive anchors go inside body copy.
2. **No two pages use the same anchor for the same target.** Each target page gets an anchor bank of 6–10 meaning-based long-tail variants; pages pick from it in rotation (stored in data, not hand-typed).
   - `/zirakpur` example bank: "flat shifting along VIP Road and Patiala Road", "Zirakpur house-shifting crew", "movers for Zirakpur high-rise societies", "local packers in Zirakpur", "shifting from Chandigarh to Zirakpur".
   - `/car-transportation-services` example bank: "enclosed car carrier from Chandigarh", "ship your car to another city", "door-to-door car transport", "car shifting with transit insurance".
3. **City page links**: up to `/location` (breadcrumb), to the homepage (variant anchor), to 3–4 **geographic neighbours** (not all 23), to every service available there with a city-modified anchor ("bike transport from Mohali"), and to 1–2 related blog posts.
4. **Service page links**: to 6–8 top cities with service-modified anchors ("office relocation in Panchkula"), to 2–3 supporting blog posts, to `/request-quote`.
5. **Blog post links**: the first contextual link (in the first 150 words) goes to its one target money page; then 1–2 related posts + 1 secondary money page. 2–5 links per post total.
6. **Breadcrumbs** on every inner page with `BreadcrumbList` schema.
7. Every link is generated from `site.ts` data, so a renamed page can never leave a broken link.

**Neighbour map for city pages**

| City | Links to |
| --- | --- |
| Mohali | Kharar, New Chandigarh, Zirakpur, Panchkula |
| Panchkula | Pinjore, Zirakpur, Mohali |
| Zirakpur | Dhakoli, Dera Bassi, Panchkula, Mohali |
| Kharar | Mohali, New Chandigarh, Zirakpur |
| New Chandigarh | Kharar, Mohali, Baddi |
| Dhakoli | Zirakpur, Panchkula, Dera Bassi |
| Dera Bassi | Zirakpur, Dhakoli, Ambala Cantt, Patiala |
| Pinjore | Panchkula, Baddi, Dharampur |
| Solan | Dharampur, Shimla, Baddi |
| Dharampur | Solan, Pinjore, Shimla |
| Shimla | Solan, Mandi, Dharampur |
| Baddi | Nalagarh, Pinjore, Solan |
| Nalagarh | Baddi, Solan, New Chandigarh |
| Mandi | Kullu, Hamirpur, Shimla |
| Kullu | Manali, Mandi |
| Manali | Kullu, Mandi |
| Hamirpur | Mandi, Palampur, Dharamshala |
| Palampur | Dharamshala, Kangra, Hamirpur |
| Dharamshala | Kangra, Palampur |
| Kangra | Dharamshala, Palampur, Hamirpur |
| Patiala | Dera Bassi, Ambala Cantt, Zirakpur |
| Ambala Cantt | Dera Bassi, Zirakpur, Patiala |
| Firozpur | Fazilka, Patiala |
| Fazilka | Firozpur |

## 5. Blog: each post's job (slug unchanged)

| Post (slug start) | Target money page | Fix |
| --- | --- | --- |
| what-does-it-actually-cost… | `/` (pricing) | Becomes THE cost guide; expand |
| moving-on-a-budget…10000 | `/household-shifting-services` | Angle: money-saving tactics, not price list |
| trusted-packers-in-chandigarh…best-price | `/` | Cannibal, 701 words. Check Search Console: if no clicks, 301 into the cost guide |
| top-10-things-to-do-before-hiring… | `/request-quote` | Checklist |
| how-to-get-the-best-quote… | `/request-quote` | |
| local-vs-intercity-same-day… | `/` | |
| reasons-why-moving-during-the-off-season… | `/request-quote` | |
| we-moved-a-3bhk-in-chandigarh-in-one-day… | `/household-shifting-services` | Real case study (E-E-A-T): add photos, timeline |
| best-sectors-in-chandigarh-for-families-students | `/` + `/mohali` | |
| local-shifting…mohali-vs-chandigarh… | `/mohali` | |
| how-to-pack-and-move-a-full-kitchen… | `/packing-moving-services` | |
| how-to-safely-pack…tv-and-home-theatre… | `/packing-moving-services` | |
| how-to-move-plants… | `/household-shifting-services` | |
| how-to-pack-clothes… | `/packing-moving-services` | |
| how-to-pack-books,-documents… | `/office-shifting-services` | |
| how-to-file-a-claim-if-goods-are-damaged… | `/faq` + `/household-shifting-services` | Insurance angle |
| why-bike-transportation-in-dera-bassi… | `/bike-transportation-services` + `/dera-bassi` | |
| packers-and-movers-panchkula-reviews-and-charges-2026 | `/panchkula` | Re-angle to cost guide for Panchkula |
| top-10-packers-and-movers-in-panchkula | `/panchkula` | Re-angle to "how to choose" |
| packers-and-movers-price-in-zirakpur… | `/zirakpur` | Cost guide |
| how-much-do-packers-and-movers-charge-in-dhakoli… | `/dhakoli` | |
| why-choosing-the-best-packes-and-movers-in-zirakpur… | `/zirakpur` | 3rd Zirakpur post, fix "packes" typo in title; merge candidate |
| best-packers-and-movers-services-in-dharamshala… | `/dharamshala` | Re-title to informational (hill-route moving guide) |
| packers-and-movers-in-kangra-complete-guide… | `/kangra` | Re-title to informational |
| packers-and-movers-in-nalagarh…relocation-guide | `/nalagarh` | Re-title to informational |
| relocating-to-baddi-with-transcargo… | `/baddi` | Angle: industrial-area / employee relocation |

Title changes on posts that already rank wait for Search Console data (section 8).

## 6. Content standard per page type

Written fresh. The live site gives the facts and the intent; no copy is reused.

**City page (1,200–2,000 words, at least 70% unique to that city)**
1. H1 "Packers and Movers in {City}" + 2-line answer + call/WhatsApp/quote.
2. Price table for that city: local move by BHK + "from Chandigarh" with distance and transit time.
3. Services available in {City} (each links to its service page with a city anchor).
4. Localities / sectors / societies covered (real names).
5. City-specific moving challenges and how we handle them (hills, narrow lanes, snow season, society lift rules, industrial-area timing…).
6. Process (short, links to `/working-process`).
7. Reviews from that city (only real ones).
8. 5–7 city FAQs (40–60 word answers, quotable by AI Overviews).
9. Neighbour cities + related blog posts.
Schema: `MovingCompany` with `areaServed`, `FAQPage`, `BreadcrumbList`.
Rule against doorway pages: if we can't write genuine local detail for a city, the page waits until we can.

**Service page (1,500–2,500 words)**: what's included, step-by-step process, packing materials, vehicle types, price table, insurance and claims, timelines, cities served (links), FAQs, related guides. Schema: `Service` + `FAQPage` + `BreadcrumbList`.

**Blog post (1,200–1,800 words)**: answer in the first paragraph, author byline + updated date, our own numbers/photos, checklist or table, FAQ, 2–5 internal links. Schema: `BlogPosting` + `BreadcrumbList`.

**Trust pages**: about-us (history since 2005, team, fleet, GST/IBA proof, photos), branches (exact NAP + map per office), testimonial (real reviews + Google rating), faq (all FAQs grouped, each linking to its page), why-choose-us and working-process (600–900 words each, linked from service pages).

## 7. Build order

All 68 pages must exist before the domain switch, so this order is about building the templates on the highest-value pages first and reusing them.

| Phase | Pages | Count | Why first |
| --- | --- | --- | --- |
| 0. Foundation | Data model (services, cities, anchor banks, neighbours, blog map in `site.ts`), templates, Breadcrumbs, RelatedLinks, PriceTable, FAQ components, redirects in `next.config.ts`, sitemap from data | – | Every later page depends on it |
| 1. Services | household → office → packing-moving → car → bike → warehousing → **pet-moving (new)** | 7 | Highest commercial value; homepage already links here |
| 2. Tricity cities + `/location` hub | Mohali, Panchkula, Zirakpur, Kharar, New Chandigarh, Dhakoli, Dera Bassi, Pinjore | 9 | Highest search volume after Chandigarh; Panchkula is badly under-built |
| 3. Trust + conversion | about-us, contact, request-quote, branches, testimonial, faq, why-choose-us, working-process | 8 | E-E-A-T; fixes two 500 errors |
| 4. Himachal cities | Shimla, Solan, Baddi, Nalagarh, Dharampur, Mandi, Kullu, Manali, Hamirpur, Palampur, Dharamshala, Kangra | 12 | |
| 5. Punjab/Haryana cities | Patiala, Ambala Cantt, Firozpur, Fazilka | 4 | |
| 6. Blog | `/blog` index + 26 posts with links per section 5 | 27 | Needs the money pages to exist to link to |
| 7. Launch check | All 65 old URLs return 200 with the same slug; redirects work; no broken internal links; sitemap = 68 URLs; Rich Results test | – | |

After launch (new URLs, not part of this rebuild): route pages such as "Chandigarh to Delhi / Bangalore / Mumbai shifting", "1 BHK / 2 BHK shifting cost in Chandigarh", Chandigarh sector-level pages. Only when Search Console shows demand.

## Status

**Phase 0 done (2026-11-11).** What exists now:

| Piece | File |
| --- | --- |
| 24 cities: region, distance, localities line, neighbours, anchor bank | `src/lib/cities.ts` |
| Service anchor banks + city/service anchor templates | `src/lib/site.ts` (`anchors`, `inCity`) |
| Link engine (`neighbourLinks`, `cityLink`, `serviceLink`, `serviceLinksForCity`, `cityLinksForService`) with build-time checks | `src/lib/links.ts` |
| 26 blog posts: exact slug, working title, target money page | `src/lib/blog.ts` |
| `pageMetadata()` + `LIVE_ROUTES` (the sitemap is built from this; add each page when it ships) | `src/lib/seo.ts` |
| Schema helpers: `webPageNode`, `breadcrumbNode`, `faqNode`, `itemListNode`, `graph` | `src/lib/schema.ts` |
| Shared components: `PageHero`, `Breadcrumbs`, `FaqList`, `PriceTable`, `RelatedLinks`, `JsonLd` | `src/components/page/*` |
| Redirects: `/index.php`, `/nalagrh`, `/about.aspx` | `next.config.ts` |
| First inner page, built from the pieces above | `src/app/location/page.tsx` |

The service-page and city-page layouts are assembled in Phase 1 and Phase 2 from these components, on the first real page of each type (a layout with no real content cannot be checked).

**Phase 1 done (2026-11-11), except `/pet-moving-services`** (waiting for the owner to confirm the service exists).

| Piece | File |
| --- | --- |
| Service page layout (hero, "On this page" strip, sections, areas + related links, FAQ, quote form) | `src/components/page/ServicePage.tsx` |
| Content blocks (text, checklist, cards, steps, table, price table, note) and inline link `<A>` | `src/components/page/Blocks.tsx` |
| Content of the 6 service pages, one file each | `src/content/services/*.tsx` |
| Route for root-level money pages; unknown slugs return a real 404 | `src/app/[slug]/page.tsx` |
| `Service` schema, `blogHref()` (build fails if a linked guide does not exist) | `src/lib/schema.ts`, `src/lib/blog.ts` |

Each service page: 1,450 to 2,100 words, one H1, WebPage + BreadcrumbList + Service + FAQPage schema, 17 to 28 unique internal links, and no anchor text repeated across pages for the same target.

Rupee prices appear only on the household page (the range already published on the homepage). The other five pages show a cost-factor table instead, because the live site publishes no prices for them. Add real figures when the owner supplies them.

**Phase 2 done (2026-11-12): 8 tricity city pages.**

| Piece | File |
| --- | --- |
| Layout shared by service and city pages | `src/components/page/MoneyPage.tsx` |
| City page (breadcrumb Home / Service areas / City, links to all services + neighbours + guides) | `src/components/page/CityPage.tsx` |
| Content of the 8 city pages, one file each | `src/content/cities/*.tsx` |
| City price table (figures from the live site's location pages) | `src/content/cities/pricing.ts` |

Each city page: 1,400 to 1,520 words, 73 to 86 percent of its text not shared with any other city page, a localities table, a price table, local know-how, a planning checklist and 6 to 7 city FAQs. Schema is WebPage + BreadcrumbList + Service (area served = the city) + FAQPage. No LocalBusiness markup, because there is no office in those towns.

To confirm with the owner:
- Prices: taken from the live location pages. Mohali has its own (higher) table; the other seven share one table. Panchkula had no table on the live site, so it uses the shared one. These differ slightly from the homepage table (1 BHK ₹4,000–₹8,000 there, ₹3,500–₹8,000 here).
- Locality names and descriptions (for example Sector 20 societies in Panchkula, Sunny Enclave in Kharar, Amravati Enclave near Pinjore) are from general knowledge of the area.
- The live pages carry named customer reviews per city. They were not copied, because they cannot be verified. Add real reviews when available.

**`/pet-moving-services` done (2026-11-13).** Built as the 7th service after the owner confirmed the service. About 3,400 words on the page, written against the top results for "pet relocation services in Chandigarh" (strongest: petrelocation.in, ~2,000 words, no real route or document detail). Covers road vs train vs air from Chandigarh, route table with drive times, season planning (heat, fog, hills, monsoon), documents by mode, IRCTC and Akasa Air rules with links to the official sources, crate sizing, and the Chandigarh pet bye-laws. Adding a 7th service gave every service a 7th anchor (index 5, used by the pet page) so the anchors on hub, city and blog pages did not change; the homepage grid now spans cards 1 and 7 so no row ends with one card; city pages say "All seven services".

To confirm with the owner (pet page):
- The service model described: a separate AC car (never the goods truck), owner or a team member rides with the pet, stops every 2 to 3 hours, updates by call/WhatsApp, cats as well as dogs.
- Real prices, if they want a price table (none published yet; cost-factor table only).
- Hero/card photo: currently the truck photo as a stand-in (`image` in `SERVICES`, marked TEMP). Generate `/images/pet-relocation.webp`.
- Airline rules (Akasa, Air India, IndiGo) and the 2025 Chandigarh bye-laws were checked on 2026-11-13 from public sources; recheck before launch.

**Phase 3 done (2026-11-13): 8 trust and conversion pages.**

| Piece | File |
| --- | --- |
| Layout for company pages (hero, optional custom top block, sections, links, FAQ, quote form) | `src/components/page/InfoPage.tsx` |
| Section renderer and "On this page" strip, now shared with MoneyPage | `src/components/page/Sections.tsx` |
| The 8 pages | `src/app/{about-us,contact,request-quote,branches,testimonial,faq,why-choose-us,working-process}/page.tsx` |

- Facts come from the live site (checked 2026-11-13): founded 2018 (live schema; owner confirmed), 2,500+ moves, 50+ team, 100+ cities, book 3 to 7 days ahead locally and about 2 weeks for long distance, same-day on availability, no minimum load, free survey and quote, unpacking included.
- `/branches` is the one page that lists every office's NAP together (owner approved 2026-11-13). It carries a MovingCompany node per branch plus an ItemList.
- `/testimonial` shows the 4 existing testimonials and links to each office's Google profile. No Review or AggregateRating markup: no verified rating exists, and self-published testimonials are not eligible.
- `/faq` has 20 questions in 6 groups. Each answer links to the page that covers the topic in full.
- Each service anchor bank now has 12 anchors, so every company page that links to all services (`/location`, about, contact, testimonial, why-choose-us, working-process) uses its own wording (`HUB_PAGES` in `links.ts`).
- The quote form now records the page it was sent from (`source: quote-form:/path`), offers "Pet", and the closing CTA button links to `/request-quote`.

To confirm with the owner (Phase 3):
- Advance amount, payment methods (UPI, bank transfer, cash), cancellation and rescheduling terms, whether GST is charged and a GST invoice issued, and who issues transit insurance and at what cost. None of this is published anywhere yet, so the pages do not answer it. Each is a common customer question worth adding once confirmed.
- Real Google rating and review count for the main profile, and the main profile's share link (the testimonial page links to a Maps search for the head office until then).
- More customer reviews with the city and type of move.
- Live-site leftovers to retire at launch: the old Sector 13 and Sector 34A addresses, the 9988811099 number and info@transcargomovers.in (only transcargo233@gmail.com is used now).

**Phase 4 done (2026-11-13): 12 Himachal city pages.**

| Piece | File |
| --- | --- |
| Climate chart block (temperature range and rainfall as two panels on one month axis, hover/focus values, table view, IMD source) | `src/components/page/ClimateChart.tsx` |
| Route strip block (Chandigarh to the town, stop by stop, with leg distances) | `src/components/page/RouteStrip.tsx` |
| Town photos from Wikimedia Commons with credit under the hero and `ImageObject` schema (creator, licence, acquireLicensePage) | `src/content/cities/images.ts` (`TOWN`), `imageNode` in `src/lib/schema.ts` |
| Content of the 12 pages | `src/content/cities/{shimla,solan,dharampur,baddi,nalagarh,mandi,kullu,manali,hamirpur,palampur,dharamshala,kangra}.tsx` |
| Himachal price tables (copied from each live page) and `hillCostFactors` for towns with no published prices | `src/content/cities/pricing.ts` |

- Research for each town (localities, routes, road closures with dates, vehicle rules, institutions, IMD 1991 to 2020 normals) is listed with sources at the top of each content file. Highlights no competitor has: Shimla's stairs-only neighbourhoods and sealed roads, the 6 pm heavy-vehicle curfew on the Dharamshala to McLeod Ganj bypass, Manali's ₹500 green tax for goods vehicles, the Kiratpur–Nerchowk tunnels, NH-105's stalled four-laning.
- Each page: one H1, 1,700 to 2,200 words, 79 to 92 percent of its prose not shared with any other city page (charts and price tables excluded), WebPage + BreadcrumbList + Service + ImageObject + FAQPage schema.
- Prices: published only where the live page had them (Shimla, Solan, Baddi, Nalagarh, Mandi, Manali, Palampur, Dharamshala). Dharampur, Kullu, Hamirpur and Kangra show cost factors. Hamirpur's live page carried Palampur's prices, so they were dropped.
- Live-site bugs fixed: `/mandi` title said "Manali"; Dhalpur (a Kullu locality) was listed under Mandi.
- Baddi and Nalagarh use the brand truck photos (no usable Commons photo of either town).
- Distances in `cities.ts` were corrected from sources (Shimla 116, Solan 69, Dharampur 51, Baddi 40, Nalagarh 49, Mandi 164, Kullu 229, Manali 270, Hamirpur 159, Palampur 229, Dharamshala 252, Kangra 237 km).

To confirm with the owner (Phase 4):
- Prices for Dharampur, Kullu, Hamirpur and Kangra, and whether the other Himachal prices from the live site are still current.
- Whether quotes for company-paid moves (Baddi, Nalagarh) come with a GST invoice.
- Brand photos of a Trans Cargo truck in the hills would make good second images on these pages.

**Phase 5 done (2026-11-13): 4 Punjab/Haryana city pages.**

| Piece | File |
| --- | --- |
| Content of the 4 pages | `src/content/cities/{patiala,ambala-cantt,firozpur,fazilka}.tsx` |
| Patiala price table (copied from the live page) and `plainsCostFactors` for towns with no published table | `src/content/cities/pricing.ts` |
| Town photos (Moti Bagh Palace, Ambala Cantt station, Hussainiwala memorial, Fazilka Jn), Wikimedia Commons, CC BY-SA 4.0 | `src/content/cities/images.ts` (`TOWN`) |

- Each page: one H1, 2,150 to 2,600 words, 80 to 82 percent of its text not shared with any other city page, WebPage + BreadcrumbList + Service + ImageObject + FAQPage schema. Patiala and Firozpur also carry their branch (office section, map, MovingCompany node) automatically.
- What the top results miss and these pages cover, with sources at the top of each file:
  - Patiala: the district's recurring 8 am to 8 pm heavy-vehicle ban (order of 6 Nov 2026, valid to 12 Jan 2027) and a truck plan per area, walled-city access, the route with tolls, IMD climate.
  - Ambala Cantt: City vs Cantt, the 7th CPC transfer-allowance table (rates per km after the June 2024 revision, CTG, 60-day claim limit), Tangri floods of 2023 and 2025 by colony, the new Mohali–Ambala expressway, IMD climate.
  - Firozpur: City (152002) vs Cantt (152001), Army, BSF and railway transfers (Firozpur/Jammu division split of 2025), Sutlej floods, a season table (no IMD normals exist for Firozpur, so no chart).
  - Fazilka: honest "no office here, nearest is Firozpur 85 km" with how a long-distance move runs, Abohar and Jalalabad, no direct train to Chandigarh, NH-7 four-laning, climate from Sri Ganganagar (nearest IMD station).
- Fazilka distance in `cities.ts` corrected from 300 to 310 km.
- Prices: only Patiala had a live table. Ambala uses the two figures the live page states (room from ₹1,500; another city ₹9,000 to ₹22,000+). Firozpur and Fazilka show cost factors only.

To confirm with the owner (Phase 5):
- Prices for Ambala, Firozpur and Fazilka (local and to Chandigarh), and whether Patiala's live table is current.
- Whether the bill format suits government transfer claims (GST invoice, consignment note). The pages tell customers to mention a transfer claim when booking.
- Whether moves are quoted from photos/WhatsApp lists for far towns like Fazilka (the page says so).
- The Patiala truck-ban order is time-bound (to 12 Jan 2027): recheck the dates before launch and when it is renewed.

**Phase 6 done (2026-11-13): `/blog` index + 26 posts, all at the live site's exact slugs.**

| Piece | File |
| --- | --- |
| Post layout (category pill, answer-first lead, byline + updated date, "In this guide" list, sections, FAQ, navy "next step" box pointing at the post's money page, up to 4 related guides) | `src/components/page/BlogArticle.tsx` |
| Blog index (posts grouped by the 4 categories, ItemList schema) and post route (slugs with `,` `&` `--` decoded; unknown slugs 404) | `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` |
| Content model and the 26 posts, one file each; `BLOG_CONTENT` lists them (a post enters the sitemap once listed) | `src/content/blog/types.ts`, `src/content/blog/*.tsx`, `src/content/blog/index.ts` |

- Each post: one H1, about 1,300 to 1,800 words rendered, WebPage + BreadcrumbList + BlogPosting + FAQPage schema, 5 to 6 FAQs, canonical = its own URL.
- Linking (section 4 rule 5): in every post the first contextual link goes to its target money page inside the first section; then 1 or 2 related posts and at most one more money page (2 to 4 body links). No anchor text is repeated for the same target. Every post now has at least 3 inbound links from other pages besides `/blog`, except the Dhakoli charges post (2).
- Every post lists its sources and a SERP check of its main query at the top of its file. The SERP checks ran on a US-based search tool, so recheck the India results for the posts that matter most once Search Console data is in.
- Fixed during the check: the climate chart's hidden month tooltips made every page with a chart (15 city pages + the off-season post) 18 px wider than a phone screen. Edge months now anchor their tooltip inwards (`src/components/page/ClimateChart.tsx`). All 68 pages checked at 360 and 375 px: no sideways scroll.
- Every post has a new meta title and H1 (slugs did not change). Section 5 said title changes on posts that already rank should wait for Search Console data: before launch, compare against Search Console and put back the old title on any post that brings real clicks for its current wording.

To confirm with the owner (Phase 6):
- The 3 BHK one-day case study (Sector 35, move to Pune, crew of 7, one 24-foot truck, 6 am to 2:30 pm): details are from the live post. Real photos of that job would make it far stronger.
- Intercity figures (Chandigarh to Delhi by BHK, car transport), the per-floor staircase charge, the 15 to 25 percent peak-season premium and the busy months (May and June, month-ends): all from the live posts.
- The trusted-movers post tells readers to ask for payment terms in writing. Once advance, payment and cancellation terms are confirmed (Phase 3 list), add them there and on `/faq`.

Built: 68 of 68 pages (`/`, `/location`, 7 services, 24 cities, 8 trust pages, `/blog` + 26 posts). `sitemap.xml` lists exactly 68 URLs.

**Phase 7 done (2026-11-13): launch check + technical, on-page and schema audit.** Full report with scores, before/after numbers, the old-vs-new title table and the launch-day checklist: [SEO-AUDIT.md](SEO-AUDIT.md).

| Piece | File |
| --- | --- |
| Share card per page (1200×630 JPEG, page headline + photo), built at build time | `src/lib/og.tsx`, `opengraph-image.tsx` in `src/app`, `src/app/[slug]`, `src/app/blog/[slug]` and each company-page folder |
| Site entities (Organization, WebSite, head-office MovingCompany) added to every page's JSON-LD graph | `src/lib/schema.ts` (`graph`, `orgNode`, `websiteNode`, `businessNode`) |
| Homepage title/description constants (also the layout defaults) | `src/lib/site.ts` (`HOME_TITLE`, `HOME_DESCRIPTION`) |
| Sitemap with per-URL lastmod and image entries | `src/lib/seo.ts` (`LIVE_ROUTES`, `SITE_UPDATED`), `src/app/sitemap.ts` |
| `/llms.txt` | `src/app/llms.txt/route.ts` |
| ₹ drawn with the device font (saves an 84 KB font file on 38 pages) | `src/app/globals.css` (`Rupee` font-face) |

Result: all 65 live URLs present with identical slugs, 0 broken links, 0 schema errors, every page with its own share image, titles ≤60 and descriptions ≤155 characters, Lighthouse mobile accessibility, best practices and SEO 100. Rich Results Test and real-user Core Web Vitals can only run after deploy (SEO-AUDIT.md section 8). When content changes, bump `SITE_UPDATED` in `src/lib/seo.ts` (blog posts use their own `updated` date).

Next: the domain switch, following the launch-day checklist in SEO-AUDIT.md.

## 8. Needed from the owner before writing city and service copy

1. **Google Search Console access or export** (queries + pages, last 16 months). Shows which URL ranks for which query, so we don't break what already works.
2. Real prices: local per BHK and per route (Chandigarh → each city).
3. Which cities have a real office/branch (for `/branches` and schema) and the one correct NAP.
4. Founding year (the new homepage says 2018, live blog posts say "since 2005"), GST, IBA status, fleet size, team size.
5. Real customer reviews (with city), real photos of team/trucks/packing.
6. Which phone is correct: 9812914134, or 9896318411 (in the `/packing-moving-services` title).
7. Does the company actually do pet moving? (needed before building `/pet-moving-services`).
