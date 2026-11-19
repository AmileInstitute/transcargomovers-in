import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Panchkula layout (numbered sectors, kothis let floor by floor, Sector 20 group housing, Mansa Devi Complex,
 *   trans-Ghaggar sectors, Industrial Area) and society practice (inform the office, set goods hours):
 *   src/content/cities/panchkula.tsx.
 * - Business facts (free survey and written quote, transit insurance offered, ACs, geysers and wall TVs priced
 *   at quote stage, beds and wardrobes dismantled and refitted, storage with 24/7 surveillance): the brief /
 *   src/lib/site.ts. Per-floor stair charge (₹200 to ₹500, "some movers"): src/content/blog/cost-guide.tsx.
 * - Online transport-firm fraud, Panchkula, Rs 1.99 lakh lost after paying an online "transporter":
 *   The Tribune, 8 Jan 2025. Reporting: National Cyber Crime Reporting Portal, cybercrime.gov.in, helpline 1930.
 * - Live post (checked 2026-11-13): general "how to choose" advice, names no competitors. Used for intent only.
 * - SERP check (US-based search tool), "top 10 packers and movers in Panchkula": results are mover sites,
 *   promotional blogspot posts and directories, no independent ranking. The best of them give generic checks
 *   (reviews, quotes, packing material) and sector lists tied to services. None asks about kothi staircases,
 *   Sector 20 lift windows, stair charges, storage or how to compare three quotes side by side. This post does.
 */

export const panchkulaChoose: BlogContent = {
  slug: "top-10-packers-and-movers-in-panchkula",
  metaTitle: "Choosing Packers and Movers in Panchkula: 10 Checks",
  metaDescription:
    "Ten checks before you book packers and movers in Panchkula: sector know-how, kothi stairs, Sector 20 lifts, survey, written quote, insurance, storage.",
  h1: "Choosing packers and movers in Panchkula: 10 checks before you book",
  lead: "The surest way to choose packers and movers in Panchkula is to put the same ten checks to every company on your shortlist. Ask whether they know your sector, how they handle kothi staircases and Sector 20 lifts, whether they will survey the home, and whether the quote, insurance and storage terms come in writing. A mover who answers all ten clearly is a safe choice.",
  excerpt:
    "Ten Panchkula-specific checks for picking a mover: sectors, kothi stairs, society lifts, the survey, the written quote, insurance and storage.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/survey.webp",
    alt: "Trans Cargo moving consultant planning a move with a homeowner in her living room",
  },

  sections: [
    {
      id: "why-checks",
      title: "Why a list of names will not help you choose",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Search for the best movers in Panchkula and most of what comes back is written by movers, about
              themselves, or by directories that list anyone who pays. Many firms share near-identical names, and some
              listings are only a phone number. A ranking cannot tell you whether a company will get a wardrobe down
              a narrow kothi staircase in Sector 9 or finish inside a society&apos;s goods hours in Sector 20.
            </>,
            <>
              The ten questions below will, if you put them to every mover on your shortlist, including us. Our page on{" "}
              <A href="/panchkula">home shifting for Panchkula kothis and society flats</A> shows how we answer most
              of them for our own moves.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      title: "Checks 1 to 4: does the mover know Panchkula?",
      intro: "Panchkula is laid out in numbered sectors on both sides of the Ghaggar, with plotted kothis in the older sectors and group-housing societies in Sector 20 and beyond the river. Local knowledge shows in the questions a mover asks you.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "1. Which sectors have they worked in?",
              text: "Ask where their last few Panchkula moves were. Someone who knows the city will ask where a truck can stand outside your house and whether the sector road is wide enough. Someone who does not will only ask how many rooms you have.",
            },
            {
              title: "2. Independent houses or society flats?",
              text: "A kothi floor and a society flat are moved differently. The first is about staircases and taking furniture apart inside the house. The second is about lift size and booking. Ask which they do more of, and how they would handle yours.",
            },
            {
              title: "3. Do they know the society routine?",
              text: "Most Sector 20 and MDC societies want the office informed in advance and allow goods movement only in set hours. A mover who has worked there will ask about the lift slot, the gate pass and parking before quoting.",
            },
            {
              title: "4. How do they handle stairs?",
              text: "For a first or second-floor kothi, ask how many people come, whether beds and wardrobes are dismantled inside and refitted at the new home, and whether there is a per-floor charge. Some movers add ₹200 to ₹500 a floor.",
            },
          ],
        },
      ],
    },
    {
      id: "paper",
      title: "Checks 5 to 7: the survey, the quote and the company behind it",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "5. Will someone come to see the home?",
              text: "A walk-through finds the things a phone call misses: the glass-top table, the loft full of cartons, the turn in the staircase. Prefer a mover who surveys before quoting. Ours is free.",
            },
            {
              title: "6. Is the quote written and itemised?",
              text: "It should list packing, labour, transport, dismantling and refitting, AC or geyser work, stair charges, insurance and taxes, each either included or priced. A single total with nothing under it is the usual source of extra charges on the day.",
            },
            {
              title: "7. Is the company real and reachable?",
              text: "The name on the quote should match the listing and an office you can visit. Be wary of anyone who wants money before seeing your goods. In January 2025 a Panchkula businessman lost ₹1.99 lakh to a transport firm he found online. Report fraud at cybercrime.gov.in or on 1930.",
            },
          ],
        },
      ],
    },
    {
      id: "cover",
      title: "Checks 8 to 10: insurance, appliances and storage",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "8. What does the insurance cover?",
              text: (
                <>
                  Ask whether transit insurance is offered, what it covers, what it costs and how a claim is made. Get
                  the answer on paper before moving day. It helps to read{" "}
                  <A href={blogHref("how-to-file-a-claim")}>what to do when goods arrive damaged after a move</A>{" "}
                  first, so you know which questions matter.
                </>
              ),
            },
            {
              title: "9. Who handles the AC, geyser and wall TV?",
              text: "Removing and refitting a split AC, a geyser, a water purifier or a wall-mounted TV is often priced separately. A good mover asks about them during the survey and puts them in the quote.",
            },
            {
              title: "10. Is there storage nearby if dates slip?",
              text: (
                <>
                  Possession of a new flat or the end of a lease does not always line up. Ask whether the mover has
                  its own store and how it is secured. Ours is covered in our page on{" "}
                  <A href="/warehousing-services">secure storage while your next Panchkula home is readied</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "compare",
      title: "Scoring three Panchkula quotes side by side",
      intro: "Ask the same ten questions of each mover and note the answers. The table shows what to listen for.",
      blocks: [
        {
          kind: "table",
          caption: "Ten checks for packers and movers in Panchkula",
          head: ["Check", "A good answer", "A warning sign"],
          rows: [
            ["1. Sectors", "Names recent Panchkula sectors and asks about truck access", "Only asks for the number of rooms"],
            ["2. House type", "Explains how a kothi floor and a society flat differ", "Same plan for every home"],
            ["3. Society routine", "Asks about lift slot, gate pass and goods hours", "Says societies are not their concern"],
            ["4. Stairs", "States crew size and any per-floor charge", "Stair charge appears only on the day"],
            ["5. Survey", "Offers to see the home first", "Fixed price over the phone, no visit"],
            ["6. Written quote", "Every item listed, included or priced", "One total, nothing in writing"],
            ["7. Identity", "Same name on quote, listing and office", "Wants money before seeing the goods"],
            ["8. Insurance", "Explains cover and the claim process", "Says nothing ever breaks"],
            ["9. Appliances", "Prices AC, geyser and TV work upfront", "Leaves them out of the quote"],
            ["10. Storage", "Has its own store and explains security", "Not sure, will arrange something"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The cheapest quote is often the one that leaves things out. Once each quote is filled in line by line,
              compare it with{" "}
              <A href={blogHref("packers-and-movers-panchkula-reviews")}>
                what Panchkula moves cost by house type and route
              </A>{" "}
              to see whether the figure is realistic for your home.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about choosing a mover in Panchkula",
  faqs: [
    {
      q: "How do I choose packers and movers in Panchkula?",
      a: "Ask each mover the same questions: which Panchkula sectors they know, how they handle kothi staircases and society lifts, whether they survey the home, and whether the quote, insurance and storage terms are written down. Compare the answers side by side and weigh how clear each one is alongside the price.",
    },
    {
      q: "Should a mover visit my Panchkula home before giving a price?",
      a: "Yes, where possible. A survey shows the staircase, the lift, where the truck can stand and the items a phone call misses, such as a loft full of cartons or a glass-top table. A price given after a visit is far less likely to change on moving day.",
    },
    {
      q: "What should a written moving quote include?",
      a: "It should list packing material, labour, transport, unloading, dismantling and refitting of furniture, any AC, geyser or wall TV work, stair charges, insurance and taxes. Each item should be marked as included or priced separately, so you can compare quotes line by line.",
    },
    {
      q: "Do Sector 20 societies in Panchkula have rules for moving?",
      a: "Most do. Societies usually want the office informed in advance, allow goods movement only in set hours and decide where a truck may stand. Ask your society office for its rules in writing, and choose a mover who plans loading inside that window.",
    },
    {
      q: "How do I avoid a fake packers and movers company?",
      a: "Check that the name on the quote matches the listing and an office you can visit, and do not pay before someone has seen your goods and given a written quote. If you are cheated online, report it at cybercrime.gov.in or call the 1930 helpline straight away.",
    },
  ],
};
