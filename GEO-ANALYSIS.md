# Trans Cargo: AI search (GEO / AEO) readiness

Checked 2026-11-13 on the production build. Covers Google AI Overviews and AI Mode, ChatGPT search, Perplexity, Microsoft Copilot, Claude and Gemini.

## GEO readiness score: 82 / 100

| Criterion (weight) | Score | Notes |
| --- | --- | --- |
| Citability (25%) | 85 | Every page answers its question in the first two or three sentences; FAQs answer in 40 to 60 words; prices, distances, dates and rules are specific and sourced (IMD, The Tribune, IRCTC, district orders) |
| Structure (20%) | 95 | One H1, clean H2/H3 order, question-style FAQ headings, real `<table>`s for prices, routes, climate and comparisons, numbered steps |
| Multi-modal (15%) | 70 | Photos with alt text, climate charts with a table view, route strips. No video yet |
| Authority and brand (20%) | 55 | Dates, sources and organisation schema are in place. Missing: a named author, real job photos, a verified Google rating, and brand mentions off the site |
| Technical access (20%) | 100 | Static HTML (no JavaScript needed to read anything), AI crawlers allowed by name, llms.txt + llms-full.txt, sitemap with lastmod, IndexNow ready |

By platform: Google AI Overviews ~85 (follows organic rank, which the on-page work supports), Copilot ~85 once IndexNow runs, ChatGPT ~70 and Perplexity ~65 (both lean on Bing, Reddit and Wikipedia, where the brand barely appears yet).

## What is in place

**AI crawler access** (`/robots.txt`): everything allowed for every bot, and these named explicitly: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Bingbot. Only `/api/` is disallowed (it does not exist).

**`/llms.txt`** (about 20 KB, llmstxt.org format): H1, one-line summary, a "Key facts" list (business, head office, phone, branches, services, service area, local prices, booking lead time, track record, how to get a quote), then H2 link lists: main pages, 7 services, 24 towns in three regional sections, company pages, 26 guides, and an Optional section pointing at the full file and the sitemap. Every entry is `[Title](URL): one-line summary`.

**`/llms-full.txt`** (about 600 KB, ~100,000 words): the full text of all 68 pages as Markdown, in site order. Each page has its H2 title, URL, summary and last-updated date, then its sections, tables (prices, localities, climate by month, routes), checklists, steps and every FAQ, with links as absolute URLs. Sent with `X-Robots-Tag: noindex` so Google ranks the pages, not this copy; AI tools fetch it directly. `/full-llms.txt` and `/llms_full.txt` redirect to it.

Both files are generated at build time from the same content files as the pages (`src/lib/llms.ts`), so they always match the site and can never list a missing page. The company pages' copy was moved into `src/content/pages/*.tsx` for this; the rendered pages were compared before and after and are byte-for-byte identical.

**IndexNow** (Bing, Yandex, Seznam, Naver): key file `public/d420ddd23b7411e9c8ce820ac927e12d.txt` and `scripts/indexnow.mjs`. Bing's index feeds ChatGPT search and Copilot, so this is the quickest way to get new or changed pages into AI answers.

**Already in the pages**: Organization, MovingCompany (with branches), WebSite, WebPage, Service, BlogPosting, FAQPage, BreadcrumbList and ImageObject JSON-LD; `sameAs` to Facebook, Instagram, X, LinkedIn and Pinterest; answer-first leads; dated guides with sources.

## Top 5 changes with the most impact (all need the owner or the live site)

1. **Go live, then run IndexNow and add the site to Bing Webmaster Tools** (`node scripts/indexnow.mjs`). Without Bing, ChatGPT search and Copilot will not see the new pages for weeks.
2. **Put a real person on the guides.** A named author (owner or operations head) with a short bio, photo and LinkedIn, plus `Person` schema and an author page. Anonymous content is the biggest authority gap for AI citations.
3. **Build brand mentions where AI engines look.** Short YouTube videos of real moves (a Shimla hill move, a 3 BHK in a day) with the site linked; honest answers in r/chandigarh and Quora threads about shifting; consistent listings on Justdial, Sulekha and IndiaMART with the same name, address and phone as the site.
4. **Google reviews.** Ask every customer for a review on the right profile (head office or branch). Review count and rating are what AI answers quote for "best packers and movers in X".
5. **Add real photos and one video per main service**, with `VideoObject` schema. Pages with images and video are chosen for AI answers noticeably more often than text-only pages.

Optional, low priority: a Wikidata item for the company once there is independent coverage to cite; RSL licensing terms are not needed (the site wants to be quoted freely).

## How to check later

- Fetch `/llms.txt` and `/llms-full.txt` on the live domain after every deploy (they rebuild with the site).
- Ask ChatGPT, Perplexity and Gemini "best packers and movers in Chandigarh / Mohali / Shimla" and "packers and movers charges in Chandigarh" once a month and note whether transcargomovers.in is cited.
- Run `node scripts/indexnow.mjs /changed-page` after editing a page.
