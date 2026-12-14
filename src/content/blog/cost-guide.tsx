import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Local rates: the site's published table (PRICING in src/lib/site.ts, also on the homepage and
 *   /household-shifting-services). Tricity variations: src/content/cities/pricing.ts (Mohali's own table).
 * - Intercity figures, car transport to Delhi, staircase charge per floor and the peak-season premium:
 *   the live version of this post (transcargomovers.in, checked 2026-11-13). Confirm with the owner.
 * - SERP check, "packers and movers charges Chandigarh": strongest result is a national aggregator price guide
 *   (distance bands, GST, sample bill). It does not cover damage claims, insurance, or how tricity housing types
 *   change the price, which this post does.
 */

export const costGuide: BlogContent = {
  slug: "what-does-it-actually-cost-to-hire-packers-and-movers-in-chandigarh",
  metaTitle: "Packers and Movers Charges in Chandigarh (2026 Rates)",
  metaDescription:
    "What packers and movers really cost in Chandigarh: local rates by BHK, intercity prices, what is included or extra, and how to read a quote line by line.",
  h1: "Packers and movers charges in Chandigarh: what a move really costs",
  lead: "A local move inside the Chandigarh tricity costs about ₹4,000 to ₹8,000 for a 1 BHK, ₹7,000 to ₹12,000 for a 2 BHK, ₹10,000 to ₹16,000 for a 3 BHK and ₹15,000 to ₹22,000 for a 4 BHK or villa. Moving to another city starts at about ₹8,000 and rises with distance. This guide explains what sits inside those numbers and why two quotes for the same home can be thousands apart.",
  excerpt: "Local rates by home size, intercity prices, what a quote includes and the things that push a Chandigarh bill up.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/survey.webp",
    alt: "Trans Cargo moving consultant planning a move with a homeowner in her living room",
  },

  sections: [
    {
      id: "local-rates",
      title: "Local shifting charges by home size",
      intro: "These are the rates we publish for a move within Chandigarh, Mohali and Panchkula, with packing, loading, transport and unloading included.",
      blocks: [
        {
          kind: "price",
          caption: "Local shifting charges in the Chandigarh tricity, 2026",
          labelHeading: "Home size",
          rows: PRICING.map((p) => ({ label: p.size, price: p.local, note: p.note })),
          footnote: "Indicative prices. The final figure is confirmed in a written quote after a survey.",
        },
        {
          kind: "text",
          body: [
            <>
              The range inside each row is wide on purpose. Two 2 BHK flats can hold very different amounts:
              one family has a sofa set, two beds and thirty cartons, another has three wardrobes, a piano and a
              home gym. Volume decides the truck and the size of the team, so it decides most of the price. The
              floor and the distance decide the rest. Our{" "}
              <A href="/">Chandigarh rate card, services and service areas</A> are on the main page if you want
              to compare.
            </>,
          ],
        },
      ],
    },
    {
      id: "intercity",
      title: "What a move to another city costs",
      intro: "For a move out of the tricity, distance joins volume as the main cost. These are typical figures for a move from Chandigarh to Delhi, about 250 km away.",
      blocks: [
        {
          kind: "table",
          caption: "Typical intercity charges from Chandigarh (example: to Delhi)",
          head: ["Move", "Typical range", "Usually included"],
          rows: [
            ["1 BHK", "₹8,000 – ₹18,000", "Packing, loading, transport, unloading"],
            ["2 BHK", "₹14,000 – ₹30,000", "The same, plus furniture dismantling and refitting"],
            ["3 BHK", "₹22,000 – ₹50,000", "Full service with extra care for fragile items"],
            ["Car, Chandigarh to Delhi", "₹5,000 – ₹12,000", "Open or enclosed car carrier"],
          ],
          footnote: "Longer routes cost more. Moves into the hills cost more per kilometre than moves on the plains, because hill roads are slower.",
        },
        {
          kind: "text",
          body: [
            <>
              Heading up into Himachal Pradesh instead of the plains? See our{" "}
              <A href={blogHref("chandigarh-se-shimla-manali")}>
                Chandigarh to Shimla and Manali hill shifting guide
              </A>{" "}
              for 1 BHK and 2 BHK hill costing, entry tolls and Solan route details.
            </>,
          ],
        },
      ],
    },
    {
      id: "included",
      title: "What the price includes, and what to ask about",
      blocks: [
        {
          kind: "table",
          caption: "Items in a household shifting quote",
          head: ["Item", "Normally in the price?", "What to check"],
          rows: [
            ["Packing material", "Yes", "Cartons, bubble wrap, stretch film and tape. Ask what is used for glass, TVs and mattresses."],
            ["Labour", "Yes", "How many packers come, and whether the same team unloads."],
            ["Transport", "Yes", "Whether the truck carries only your goods or other loads too."],
            ["Dismantling beds and wardrobes", "Usually", "Whether refitting at the new home is included."],
            ["AC, geyser, purifier, wall-mounted TV", "Ask", "Removal and refitting are often priced separately."],
            ["Stairs without a lift", "Ask", "Some movers add a per-floor charge, commonly ₹200 to ₹500 a floor."],
            ["Transit insurance", "Ask", "Whether it is in the price, what it covers and how a claim is made."],
            ["GST", "Ask", "Whether the quoted figure includes it or it is added on top."],
            ["Storage, car or bike", "No", "Quoted as separate items."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              A quote of ₹8,000 can be dearer than one of ₹10,000 once insurance, refitting and the stairs are
              added back. Compare quotes line by line, not by the total. Our guide on{" "}
              <A href={blogHref("how-to-get-the-best-quote")}>comparing moving quotes from different companies</A>{" "}
              goes through it in more detail.
            </>,
          ],
        },
      ],
    },
    {
      id: "chandigarh-factors",
      title: "Things in Chandigarh that push the bill up",
      intro: "The tricity has its own reasons for a quote to go up or down.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Upper floors with no lift",
              text: "Older sectors of Chandigarh and the early phases of Mohali are full of kothis and independent floors where everything goes down by staircase. Large furniture is taken apart first, which adds time.",
            },
            {
              title: "Society rules",
              text: "High-rise societies in Zirakpur, on Airport Road in Mohali and in New Chandigarh often fix move-in hours and lift bookings. A move that has to stop and wait costs more labour.",
            },
            {
              title: "Month-end dates",
              text: "Rental agreements end with the month, so the last week is the busiest. Moving between the 10th and the 20th usually leaves more room on price.",
            },
            {
              title: "Summer season",
              text: "April to June brings school admissions and job transfers. Demand rises, and prices can be 15 to 25 percent higher than in the quieter months.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Even inside the tricity, prices differ a little by town. A 1 BHK in Mohali, where more homes are
              upper floors and the distances are longer, runs about ₹4,000 to ₹10,000. See the full table for{" "}
              <A href="/mohali">home shifting across Mohali&apos;s phases and sectors</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "estimate",
      title: "How to get a figure you can trust",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Make a rough list",
              text: "Count the big pieces room by room: beds, wardrobes, sofas, fridge, washing machine, AC units. Add a guess at the number of cartons.",
            },
            {
              title: "Note both addresses",
              text: "Floor, lift or stairs, and how close a truck can park at each end. These are the details that most often change a price on the day.",
            },
            {
              title: "Ask for a survey",
              text: "Someone walking through the home sees what a phone call misses. Our survey and quote are free.",
            },
            {
              title: "Get it in writing",
              text: "The quote should list every item from the table above, with GST and insurance stated either way.",
            },
          ],
        },
      ],
    },
    {
      id: "save",
      title: "Ways to bring the cost down",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Sell or give away what you will not use. Every carton costs money to pack, load and carry.",
            "Pick a weekday between the 10th and 20th of the month.",
            "Pack clothes, books and linen yourself and leave the fragile items to the packers.",
            "Book a lift slot in your society in advance, so the team does not wait.",
            "Ask for one quote that covers the household and the car or bike together.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For more on keeping a small move small, read{" "}
              <A href={blogHref("moving-on-a-budget")}>how to shift a home in Chandigarh under ₹10,000</A>, or compare{" "}
              <A href={blogHref("packers-and-movers-chandigarh-vs-diy")}>
                professional moving charges against DIY tempo and packing costs
              </A>
              .
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving costs in Chandigarh",
  faqs: [
    {
      q: "How much do packers and movers charge for a 2 BHK in Chandigarh?",
      a: "A local 2 BHK move within the Chandigarh tricity costs about ₹7,000 to ₹12,000, including packing, loading, transport and unloading. Moving the same home to Delhi typically costs ₹14,000 to ₹30,000. The volume of goods, the floor and lift access decide where in the range you land.",
    },
    {
      q: "What is the minimum charge for a small move in Chandigarh?",
      a: "There is no minimum load. A single room or a few pieces of furniture can be moved for less than a full 1 BHK, which starts at about ₹4,000 within the tricity. The price depends on the items, the floors and the distance.",
    },
    {
      q: "Is GST added to packers and movers charges?",
      a: "It can be. Some movers quote a figure that includes GST and others add it on top, which changes the total noticeably. Ask for the quote to state clearly whether GST is included, and for a proper bill if you need one for an employer claim.",
    },
    {
      q: "Why do quotes for the same move differ so much?",
      a: "Movers estimate volume differently, use different packing material, and include or leave out items such as insurance, refitting, stair charges and GST. A low quote that leaves these out often ends up higher on the day. Compare the line items, not the totals.",
    },
    {
      q: "When is the cheapest time to move in Chandigarh?",
      a: "Mid-month weekdays outside April to June. Month-ends are busy because rental agreements end then, and summer is busy with school admissions and transfers, when prices can be 15 to 25 percent higher.",
    },
  ],
};
