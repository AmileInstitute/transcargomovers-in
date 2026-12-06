import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Prices: TRICITY_PRICES in src/content/cities/pricing.ts (the table on /zirakpur). Chandigarh to Delhi figures
 *   and the 15 to 25 percent peak-season premium: src/content/blog/cost-guide.tsx. Zirakpur sits on the same
 *   highway, so the Delhi row is offered as a guide only. Confirm with the owner.
 * - Zirakpur localities (VIP Road, Patiala Road, Ambala highway side, Baltana, Lohgarh, Peer Muchalla) and what a
 *   move there involves: src/content/cities/zirakpur.tsx. Distance from our Chandigarh base (about 12 km):
 *   src/lib/cities.ts. Booking lead times and peak months: zirakpur.tsx.
 * - Traffic: long jam on the Ambala-Chandigarh highway in Zirakpur; the Rs 1,878-crore, 19.2 km Zirakpur-Panchkula
 *   bypass, meant to divert NH-5 and NH-7 through traffic from the Zirakpur lights, Airport Road and the Panchkula
 *   gateway, with work likely awarded in Feb 2026: The Tribune, 20 Jan 2026.
 * - Live post (checked 2026-11-13): gives no prices and states a founding year that does not match the business.
 *   The company was founded in 2018 (SITE.foundingYear); no founding year is used here. Intent only.
 * - Dera Bassi priced as a local move, about 22 km from Chandigarh: src/content/cities/dera-bassi.tsx.
 * - SERP check (US-based search tool), "packers and movers price in Zirakpur": no Zirakpur price table among the
 *   results. The strongest is a Chandigarh-wide guide with one Zirakpur route and a sample bill; the rest are
 *   directory listings with single unexplained prices. Missing: rates by home size AND route from Zirakpur,
 *   where in a band a given tower flat lands, and the effect of highway traffic. This post covers those.
 */

export const zirakpurPrice: BlogContent = {
  slug: "packers-and-movers-price-in-zirakpur-trusted-movers-since-2005",
  metaTitle: "Packers and Movers Price in Zirakpur: 2026 Rates by Route",
  metaDescription:
    "Zirakpur moving prices for 2026 by home size and route: within Zirakpur, to Chandigarh, Mohali and Panchkula, and what makes a tower-flat move cost more.",
  h1: "Packers and movers price in Zirakpur: rates by home size and route",
  lead: "Inside Zirakpur, room or PG shifting costs about ₹1,500 to ₹4,000, a 1 BHK flat ₹3,500 to ₹8,000 and a 2 or 3 BHK ₹6,500 to ₹15,000, and the same bands apply to moves to Chandigarh, Mohali or Panchkula. A household move to another city in Punjab, Haryana or Himachal costs about ₹9,000 to ₹24,000. In Zirakpur the floor, the lift and the traffic move the price more than the kilometres do.",
  excerpt:
    "Zirakpur moving rates by home size and route, where a tower flat lands in each band, and the floor, lift and traffic details that change the price.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/truck-side.webp",
    alt: "Navy and white Trans Cargo moving truck on a highway near the Shivalik hills",
  },

  sections: [
    {
      id: "by-size",
      title: "Zirakpur moving rates by home size",
      intro: "These bands include packing, loading, transport and unloading. Car and bike transport are quoted on their own or added to a household move.",
      blocks: [
        {
          kind: "price",
          caption: "Packers and movers price in Zirakpur, 2026",
          labelHeading: "Type of move",
          rows: TRICITY_PRICES,
          footnote: "Indicative prices. The final figure comes in a written quote after a survey of the flat.",
        },
        {
          kind: "text",
          body: [
            <>
              Most homes in Zirakpur are flats in societies along VIP Road, Patiala Road and towards Peer Muchalla,
              and most moves are from one tower to another a few kilometres away. That is why the bands are wide and
              the distance barely shows in them. For the localities we cover and how we plan society moves, see our
              page on <A href="/zirakpur">flat-to-flat moves between Zirakpur towers</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "by-route",
      title: "Rates by route from Zirakpur",
      intro: "Zirakpur is about 12 km from our Chandigarh base, and all of the tricity is a short drive away. Past that, distance starts to count.",
      blocks: [
        {
          kind: "table",
          caption: "Moving prices from Zirakpur by route",
          head: ["Route", "1 BHK", "2 or 3 BHK", "What to plan for"],
          rows: [
            ["Within Zirakpur", "₹3,500 – ₹8,000", "₹6,500 – ₹15,000", "Lift booking and gate pass at both societies."],
            ["Zirakpur to Chandigarh", "₹3,500 – ₹8,000", "₹6,500 – ₹15,000", "Highway traffic at the Zirakpur lights. Start early."],
            ["Zirakpur to Mohali", "₹3,500 – ₹8,000", "₹6,500 – ₹15,000", "Airport Road side is quick. Older phases may mean stairs."],
            ["Zirakpur to Panchkula", "₹3,500 – ₹8,000", "₹6,500 – ₹15,000", "Kothi floors in the older sectors, society hours in Sector 20."],
            ["Zirakpur to a city in Punjab, Haryana or Himachal", "₹9,000 – ₹24,000", "₹9,000 – ₹24,000", "One band for any home size. Distance and volume decide where in it."],
            ["Zirakpur to Delhi (guide)", "₹8,000 – ₹18,000", "₹14,000 – ₹30,000 (2 BHK)", "Our Chandigarh to Delhi figures, about 250 km on the same highway."],
          ],
          footnote: "A 3 BHK to Delhi typically runs ₹22,000 to ₹50,000. Car transport to Delhi is about ₹5,000 to ₹12,000.",
        },
        {
          kind: "text",
          body: [
            <>
              Plenty of Zirakpur moves head south down the highway. Dera Bassi, about
              22 km from Chandigarh, is still priced as a local move. Ambala and Patiala fall in the band for another
              city in the region, and the figure inside it depends on how much you are moving and how far. If a car
              or bike is going too, ask for one quote that covers the household and the vehicle together.
            </>,
          ],
        },
      ],
    },
    {
      id: "where-in-band",
      title: "Where your flat lands in the band",
      intro: "Two flats of the same size can sit at opposite ends of a band. These examples show why, without changing the published figures.",
      blocks: [
        {
          kind: "table",
          caption: "Examples of Zirakpur moves and where they usually fall",
          head: ["Move", "Usually falls", "Why"],
          rows: [
            [
              "1 BHK, 4th floor, working service lift, VIP Road to a nearby society",
              "Lower half of ₹3,500 – ₹8,000",
              "Few cartons, quick lift runs, a short drive.",
            ],
            [
              "1 BHK, 3rd-floor builder floor in Baltana, stairs only",
              "Upper half of ₹3,500 – ₹8,000",
              "Everything carried by hand, and a smaller vehicle on narrow internal roads.",
            ],
            [
              "2 BHK, 9th floor, good lift, Patiala Road to Mohali",
              "Middle of ₹6,500 – ₹15,000",
              "A normal load, but a longer run across the tricity.",
            ],
            [
              "3 BHK, 14th floor, lift too small for wardrobes, to Panchkula",
              "Upper end of ₹6,500 – ₹15,000",
              "Wardrobes and beds dismantled inside, long waits for the lift, two societies to coordinate.",
            ],
          ],
        },
      ],
    },
    {
      id: "costs-more",
      title: "What makes a Zirakpur move cost more",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "High floors with a small lift",
              text: "A passenger lift that cannot take a wardrobe or a double-bed frame means dismantling inside the flat, or carrying pieces down the stairs. Both add people and hours.",
            },
            {
              title: "Waiting for the lift",
              text: "If the service lift is shared with residents, or the slot was not booked, the team stands and waits. Waiting time is still labour time, and it ends up in the price.",
            },
            {
              title: "Highway and flyover traffic",
              text: "Through traffic on the Ambala-Chandigarh and Patiala roads still runs through the Zirakpur lights. The bypass meant to take it away was still at the bidding stage in January 2026, so a truck caught there at peak hour loses time.",
            },
            {
              title: "Nowhere for the truck to stand",
              text: "Service lanes fill with parked cars by evening. If the truck has to stand far from the tower, goods travel further by hand.",
            },
            {
              title: "Month-end and peak season",
              text: "Leases end with the month, and March to May and October to November are the busiest months. Prices can be 15 to 25 percent higher then.",
            },
            {
              title: "Possession dates that slip",
              text: "If the new flat is not ready, goods need storage and a second delivery. That is priced as a separate item.",
            },
          ],
        },
      ],
    },
    {
      id: "costs-less",
      title: "What brings a Zirakpur quote down",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Book the service lift at both societies for a morning slot, and tell the mover the slot times.",
            "Measure the lift door against your largest wardrobe, sofa and fridge, and share the numbers with the quote request.",
            "Choose a weekday between the 10th and the 20th.",
            "Start loading early, so the truck crosses the highway before the office rush.",
            "Sell or give away furniture that will not fit the new flat.",
            "Pack clothes and books yourself, and leave glass, TVs and appliances to the packers.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Most of the delays that raise a Zirakpur bill begin in the society office. Our guide to{" "}
              <A href={blogHref("why-choosing-the-best-packes")}>
                the society NOC, lift and move-hour rules in Zirakpur
              </A>{" "}
              covers the paperwork, and{" "}
              <A href={blogHref("what-does-it-actually-cost")}>how a tricity moving quote is built, item by item</A>{" "}
              explains each line you should see. Moving out of a Dhakoli builder floor? The{" "}
              <A href={blogHref("how-much-do-packers-and-movers-charge-in-dhakoli")}>
                Dhakoli shifting charges, railway crossing and all
              </A>{" "}
              have a guide of their own, and you can time loading around highway bans with our{" "}
              <A href={blogHref("truck-no-entry-timings")}>
                Chhat light-point and tricity truck no-entry schedule
              </A>
              .
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving prices in Zirakpur",
  faqs: [
    {
      q: "What is the price of packers and movers in Zirakpur for a 1 BHK?",
      a: "A local 1 BHK move in Zirakpur costs about ₹3,500 to ₹8,000, including packing, loading, transport and unloading. A flat with a working service lift and few cartons sits near the lower end. A builder floor with stairs only, or a flat with heavy furniture, sits nearer the top.",
    },
    {
      q: "Does moving from Zirakpur to Chandigarh cost more than a move within Zirakpur?",
      a: "Usually not. Zirakpur is about 12 km from our Chandigarh base, so both are local moves in the same bands. The floor, lift access and the amount of furniture change the price far more than the extra few kilometres. Traffic at the Zirakpur lights affects timing more than cost.",
    },
    {
      q: "Why do high-rise flats in Zirakpur sometimes cost more to move?",
      a: "Because the lift sets the pace. A small lift means wardrobes and beds are dismantled inside the flat or carried down the stairs, and a shared or unbooked lift means the team waits. Both add labour hours. A booked service lift that fits your furniture keeps the price down.",
    },
    {
      q: "How much does it cost to move a household from Zirakpur to another city?",
      a: "A household move from Zirakpur to another city in Punjab, Haryana or Himachal costs about ₹9,000 to ₹24,000. For Delhi, our Chandigarh to Delhi figures are a fair guide: about ₹8,000 to ₹18,000 for a 1 BHK and ₹14,000 to ₹30,000 for a 2 BHK.",
    },
    {
      q: "When is the cheapest time to shift in Zirakpur?",
      a: "A weekday between the 10th and the 20th of the month, outside March to May and October to November. Month-ends are crowded because most leases end then, and prices in the busy months can be 15 to 25 percent higher. An early start also avoids highway traffic.",
    },
  ],
};
