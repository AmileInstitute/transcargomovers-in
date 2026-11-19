import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Prices: TRICITY_PRICES in src/content/cities/pricing.ts (the table on /dhakoli). Per-floor stair charge
 *   (₹200 to ₹500, "some movers"): src/content/blog/cost-guide.tsx.
 * - Dhakoli: part of Zirakpur in Mohali (SAS Nagar) district, along Old Ambala Road beside Panchkula; mid-sized
 *   societies, builder floors, tenants, month-end rush, narrow internal roads, small lifts: src/content/cities/dhakoli.tsx.
 *   Distance from our Chandigarh base (about 14 km): src/lib/cities.ts.
 * - Dhakoli level crossing: over 20 trains on the section, crossing closed for long spells daily, jams worst in the
 *   morning and evening: The Tribune, 22 Oct 2018. Deputy Commissioner questioned the approved underpass
 *   (3.35 m clear height) and asked Zirakpur MC for an overbridge proposal instead: The Tribune, 1 Feb 2025.
 *   Current status not confirmed, so the post tells readers to check.
 * - Tenants: rent agreement should say who pays society shifting charges: NoBrokerHood move-in/move-out charge
 *   guides (2026). Repainting clauses and deposit deductions: NoBroker forum/guides (general, India).
 * - Live post (checked 2026-11-13): local and intercity tables whose figures differ from the site's current table
 *   (and include intercity routes the site does not publish), so none are repeated. Branch address not repeated.
 * - SERP check (US-based search tool), "packers and movers charges Dhakoli Zirakpur": no Dhakoli prices in any
 *   result. A Chandigarh-wide guide lists Zirakpur but not Dhakoli; the rest are directory listings. Missing:
 *   what a short move's bill is made of, routes out of Dhakoli, the railway crossing, builder floors without
 *   lifts and tenant costs outside the mover's bill. This post covers those.
 */

export const dhakoliCharges: BlogContent = {
  slug: "how-much-do-packers-and-movers-charge-in-dhakoli-zirakpur",
  metaTitle: "Packers and Movers Charges in Dhakoli, Zirakpur (2026)",
  metaDescription:
    "What a move in Dhakoli costs in 2026: rates for rooms and flats, routes to Panchkula, Chandigarh and Mohali, and why same-size flats get different quotes.",
  h1: "How much packers and movers charge in Dhakoli, Zirakpur",
  lead: "A move within Dhakoli costs about ₹1,500 to ₹4,000 for a room or PG, ₹3,500 to ₹8,000 for a 1 BHK and ₹6,500 to ₹15,000 for a 2 or 3 BHK. Moves from Dhakoli to Panchkula, Chandigarh, Mohali or the rest of Zirakpur fall in the same bands, because the drive is short and most of the bill is packing and labour.",
  excerpt:
    "Dhakoli moving charges for rooms and flats, what a short move's bill is made of, routes to Panchkula, Chandigarh and Mohali, and costs tenants should plan for.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/packing-moving.webp",
    alt: "Trans Cargo packer wrapping a ceramic vase in bubble wrap",
  },

  sections: [
    {
      id: "rates",
      title: "Dhakoli moving charges at a glance",
      intro: "Dhakoli is the part of Zirakpur along Old Ambala Road, right next to Panchkula. These bands cover packing, loading, transport and unloading.",
      blocks: [
        {
          kind: "price",
          caption: "Packers and movers charges in Dhakoli, 2026",
          labelHeading: "Type of move",
          rows: [...TRICITY_PRICES.slice(0, 4), TRICITY_PRICES[6]],
          footnote: "Indicative prices. Your figure is fixed in a written quote after we see the flat and your list of items.",
        },
        {
          kind: "text",
          body: [
            <>
              Room and PG moves are common here, because many Dhakoli flats are rented and shared. A single room with
              a bed, a cupboard and a dozen cartons sits at the bottom of the first band. For the societies and
              streets we cover, see our page on{" "}
              <A href="/dhakoli">flat and builder-floor moves along Old Ambala Road</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "bill",
      title: "Where the money goes on a short Dhakoli move",
      intro: "Most Dhakoli moves cover a few kilometres, so the truck is a small part of the bill. Labour and material make up most of it.",
      blocks: [
        {
          kind: "table",
          caption: "What a Dhakoli moving quote is made of",
          head: ["Part of the bill", "What decides it", "The Dhakoli detail"],
          rows: [
            [
              "Packing material",
              "How many cartons, and how much glass, crockery and electronics need bubble wrap and foam.",
              "Shared flats often have less furniture but many small items.",
            ],
            [
              "Labour",
              "The number of packers and the hours they work.",
              "Stairs in builder floors and waits for small lifts add hours.",
            ],
            [
              "Vehicle",
              "Size of truck and the time it is booked for.",
              "Inner society roads may only take a mid-sized vehicle.",
            ],
            [
              "Floors without a lift",
              "Some movers add a per-floor charge, commonly ₹200 to ₹500 a floor.",
              "Two and three-storey builder floors here mostly have no lift.",
            ],
            [
              "Dismantling and refitting",
              "Beds, wardrobes and modular units taken apart and put back.",
              "Needed when a wardrobe will not fit a narrow stair or lift.",
            ],
            [
              "Appliances",
              "Split AC, geyser, purifier or wall TV removal and refitting.",
              "Often priced separately, so ask for them in the quote.",
            ],
          ],
        },
      ],
    },
    {
      id: "routes",
      title: "Moving from Dhakoli to Panchkula, Chandigarh, Zirakpur or Mohali",
      intro: "Dhakoli is about 14 km from our Chandigarh base, and Panchkula starts at its edge. Every route below is a local move, so the bands at the top apply.",
      blocks: [
        {
          kind: "table",
          caption: "Common routes out of Dhakoli",
          head: ["Route", "Price band", "What to plan for"],
          rows: [
            ["Within Dhakoli", "Local bands", "Often a few hundred metres. Society rules at both ends take more time than the drive."],
            ["Dhakoli to Peer Muchalla or VIP Road", "Local bands", "Larger gated societies with lift booking and fixed moving hours."],
            ["Dhakoli to Panchkula", "Local bands", "Crossing into Haryana. Sector 20 societies have their own hours; older sectors mean kothi stairs."],
            ["Dhakoli to Chandigarh", "Local bands", "A short run. Leave before the office-hour traffic."],
            ["Dhakoli to Mohali", "Local bands", "The longest tricity run, through Zirakpur traffic. Start early to unload in daylight."],
            ["Dhakoli to another city", "₹9,000 – ₹24,000", "Within Punjab, Haryana or Himachal, by distance and volume."],
          ],
        },
        {
          kind: "note",
          title: "The Dhakoli railway crossing",
          body: "The level crossing on the Dhakoli road sits on a line with over 20 trains, and jams there are worst in the morning and evening. In February 2025 the district administration asked for an overbridge instead of the approved underpass, whose clear height was 3.35 m. Check its status before your date: if your route uses it, a mid-morning slot avoids the worst waits.",
        },
      ],
    },
    {
      id: "same-size",
      title: "Why two Dhakoli flats of the same size get different quotes",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Builder floor or society flat",
              text: "A second-floor builder flat with no lift costs more to clear than the same flat in a society with a working lift, because every piece goes down the stairs.",
            },
            {
              title: "A lift built for people",
              text: "Many mid-sized Dhakoli societies have small passenger lifts. If the wardrobe or fridge will not fit, it is dismantled or carried down, and the quote reflects that.",
            },
            {
              title: "How close the truck gets",
              text: "Some inner roads cannot take a large truck. A smaller vehicle reaches the block but may need a second trip for a full 3 BHK.",
            },
            {
              title: "The date you pick",
              text: "With so many tenants, the last and first days of the month are the busiest. A mid-month date gives more choice of time and less pressure on price.",
            },
          ],
        },
      ],
    },
    {
      id: "tenants",
      title: "Costs outside the mover's bill for Dhakoli tenants",
      intro: "Most people who move in Dhakoli are renters. A few costs come from the landlord and the society, so plan for them when you budget.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Give the notice your rent agreement asks for, so you are not charged an extra month.",
            "Check whether the society charges a shifting or lift fee, and whether the agreement says the tenant or the owner pays it.",
            "Read the agreement for a repainting clause. Some landlords deduct painting costs from the deposit.",
            "Clear society maintenance, electricity and water dues so the gate pass is issued on time.",
            "Photograph every room after the last carton leaves, as a record for the deposit.",
            "Ask the packers to dismantle furniture inside the flat, so walls and door frames are not marked.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you are moving to a high-rise on the other side of Zirakpur, our guide to{" "}
              <A href={blogHref("packers-and-movers-price-in-zirakpur")}>
                how Zirakpur tower moves are priced by floor and route
              </A>{" "}
              shows where a tall-building move lands in each band. For a move across into Haryana, read{" "}
              <A href={blogHref("packers-and-movers-panchkula-reviews")}>Panchkula moving costs, sector by sector</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving costs in Dhakoli",
  faqs: [
    {
      q: "How much do packers and movers charge for a 1 BHK in Dhakoli?",
      a: "A local 1 BHK move in Dhakoli costs about ₹3,500 to ₹8,000, including packing, loading, transport and unloading. A flat in a society with a working lift sits lower in the range. A builder floor reached only by stairs, or a flat with heavy furniture, sits nearer the top.",
    },
    {
      q: "Is moving from Dhakoli to Panchkula a local move?",
      a: "Yes. Dhakoli lies along Old Ambala Road right next to Panchkula, so the move uses the same local bands as a move within Dhakoli: about ₹3,500 to ₹8,000 for a 1 BHK and ₹6,500 to ₹15,000 for a 2 or 3 BHK. It is normally done in one day.",
    },
    {
      q: "Why is the truck such a small part of a Dhakoli moving bill?",
      a: "Because most Dhakoli moves cover only a few kilometres. The money goes into packing material and labour: how many cartons are packed, how many people carry them, and for how long. Floors without a lift and waits for a small lift add the most labour time.",
    },
    {
      q: "What does it cost to shift a single room or PG in Dhakoli?",
      a: "Room and PG shifting in Dhakoli costs about ₹1,500 to ₹4,000, depending on the number of items, the floor and the distance. A bed, a cupboard and a few cartons moving to a nearby society sit at the lower end. More furniture or stairs at both ends push it up.",
    },
    {
      q: "What extra costs should a tenant plan for when leaving a Dhakoli flat?",
      a: "Apart from the mover's bill, check the notice period in your rent agreement, any society shifting or lift fee and who pays it, and any repainting clause that could cut your deposit. Clear society and utility dues early so the gate pass is issued on the moving day.",
    },
  ],
};
