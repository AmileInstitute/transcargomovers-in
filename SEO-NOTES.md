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
| Quote form server action | `src/lib/quote-action.ts` |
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

1. **NAP is inconsistent on the current site.** Footer shows Manimajra (160101); the old schema used SCO 114-115, Sector 34A (160022) and `info@transcargomovers.in`. This build uses **Manimajra as head office** and `transcargo233@gmail.com` everywhere. Make it match the Google Business Profile exactly.
2. **Pricing table** (`PRICING` in `site.ts`) is split from the site's own published range (₹4,000–₹22,000 local, intercity from ₹8,000). Confirm the per-BHK ranges.
3. **"IBA-approved"** claim (from the old gallery text) is shown on the about card. Keep it only if it is current.
4. **Quote form:** set `QUOTE_WEBHOOK_URL` (Zapier / Make / Google Apps Script → email or Sheet). Without it, leads only go to the server log.
5. **GTM / Google Ads:** set `NEXT_PUBLIC_GTM_ID=GTM-WZG7H44P` on production only. The form pushes a `generate_lead` dataLayer event for conversion tracking.
6. Add exact `geo` coordinates from the Google Business Profile to `schema.ts` (left out rather than guessed).
7. Inner pages (services, locations, blog, about, contact) still need to be built. Until then their links 404 and Next.js prefetch logs 404s in the console.
8. After the domain switch: submit `sitemap.xml` in Search Console, test with the Rich Results Test, and 301-redirect any old URL that changes.

Images: free stock from Pexels (Pexels license, no attribution required), stored in `public/images` as WebP.

Favicon: generated with ChatGPT (white moving box + orange arrow on brand navy). The 1024px master is `src/assets/favicon-source.png`. Derived files: `src/app/favicon.ico` (16/32/48, tighter crop + rounded corners for tab legibility), `src/app/icon.png` (192), `src/app/apple-icon.png` (180, full-bleed) and `public/icon-512.png`.
