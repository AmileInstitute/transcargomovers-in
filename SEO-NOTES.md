# Trans Cargo: homepage rebuild notes

Next.js 16 (App Router, Cache Components, Turbopack) + Tailwind CSS v4. The homepage is prerendered to static HTML at build time and served from the edge/CDN, so crawlers and users get fully rendered HTML on the first byte.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

Copy `.env.example` to `.env.local` and fill it in (see "Before launch").

## Where things live

| What | File |
| --- | --- |
| NAP, phone, socials, services, locations, FAQs, pricing, testimonials | `src/lib/site.ts` (edit content here) |
| JSON-LD (Organization, MovingCompany + branches, WebSite, WebPage, FAQPage) | `src/lib/schema.ts` |
| Title / description / OG / Twitter / canonical | `src/app/page.tsx`, `src/app/layout.tsx` |
| Social share image (1200×630, generated) | `src/app/opengraph-image.tsx` |
| robots.txt, sitemap.xml, web manifest | `src/app/robots.ts`, `sitemap.ts`, `manifest.ts` |
| Quote form delivery (Web3Forms → transcargo233@gmail.com) | `src/lib/quote.ts`, `src/components/home/QuoteForm.tsx` |
| Homepage sections | `src/components/home/*` |
| Header / footer / mobile Call-WhatsApp-Quote dock | `src/components/layout/*` |

## Keyword map (homepage)

**Primary:** `packers and movers Chandigarh` (title start, H1, OG image, schema, 10+ natural mentions)
**Variant:** `movers and packers Chandigarh` (about copy, footer)

| Long-tail / semantic target | Where it is placed |
| --- | --- |
| best packers and movers in Chandigarh | Why-choose-us H2 |
| household / office shifting services in Chandigarh | Service cards (H3) + schema `OfferCatalog` |
| car transportation services Chandigarh, bike transportation | Service cards, FAQ |
| warehousing / storage services Chandigarh | Service card, FAQ |
| packers and movers Chandigarh charges / cost / price, 1 BHK–4 BHK shifting cost | Pricing H2 + `<table>`, FAQ #1 |
| local vs interstate / long-distance shifting from Chandigarh | Hero H1, areas copy, FAQ |
| packers and movers Mohali / Panchkula / Zirakpur / Kharar / Shimla … | Areas section + footer links (same slugs as the live site) |
| IBA approved packers and movers Chandigarh | About proof card |
| packers and movers near me (Manimajra, Sector 13, Sector 34A) | Office cards + `department` schema |
| same-day shifting, transit insurance, how early to book | FAQ answers (40–60 words each, written to be quotable by AI Overviews) |

URL slugs of every service and location page are kept identical to the live site, so existing rankings and backlinks carry over when the domain is switched.

## Before launch: please verify

1. **NAP (updated 2026-11-12).** Main office = main Google Business Profile: Shop No. 2212, MariWala Town, Near Fouji Dhaba, Manimajra, Chandigarh - 160101 · +91 98129 14134 · transcargo233@gmail.com (`HEAD_OFFICE` in `site.ts`), used on the homepage, footer and sitewide schema. The old Sector 13 and Sector 34A addresses were removed. Town branches with their own profiles (Zirakpur/Dhakoli, Kharar, Patiala, Firozpur) are in `src/lib/branches.ts` and appear only on their own location pages. Still needed: the main profile's share link and exact pin (it did not show up in a public Google Maps search), to replace the address-search link and add `geo`.
2. **Pricing table** (`PRICING` in `site.ts`) is split from the site's own published range (₹4,000–₹22,000 local, intercity from ₹8,000). Confirm the per-BHK ranges.
3. **"IBA-approved"** claim (from the old gallery text) is shown on the about card. Keep it only if it is current.
4. **Quote form:** connected to Web3Forms (access key in `src/lib/quote.ts`); every submission is emailed to transcargo233@gmail.com with one-tap call and WhatsApp links. In the Web3Forms dashboard, optionally restrict the key to the transcargomovers.in domain.
5. **GTM / Google Ads:** container GTM-MN4ZDXD3 is installed sitewide in `src/app/layout.tsx` (Google's current snippet; init runs first, gtm.js loads in idle time after page load so it does not slow LCP). The form pushes a `generate_lead` dataLayer event for conversion tracking.
6. Add exact `geo` coordinates from the Google Business Profile to `schema.ts` (left out rather than guessed).
7. Inner pages (services, locations, blog, about, contact) still need to be built. Until then their links 404 and Next.js prefetch logs 404s in the console.
8. After the domain switch: submit `sitemap.xml` in Search Console, test with the Rich Results Test, and 301-redirect any old URL that changes.

Images: free stock from Pexels (Pexels license, no attribution required), stored in `public/images` as WebP.

Favicon: the round India-map emblem from the TCPM logo, redrawn clean in ChatGPT from `src/assets/logo.png` (same design, no rebrand). The 1024px transparent master is `src/assets/favicon-source.png`. Derived files: `src/app/favicon.ico` (16/32/48), `src/app/icon.png` (192), `src/app/apple-icon.png` (180, circle on white because iOS fills transparency with black) and `public/icon-512.png`.
