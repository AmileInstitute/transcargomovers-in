import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Prices: TRICITY_PRICES in src/content/cities/pricing.ts (the table on /panchkula). Per-floor stair charge
 *   (₹200 to ₹500, "some movers") and the 15 to 25 percent peak-season premium: the cost guide
 *   (src/content/blog/cost-guide.tsx). Booking lead times and peak months: src/content/cities/panchkula.tsx.
 * - Panchkula sectors, Sector 20 societies, MDC, trans-Ghaggar sectors: src/content/cities/panchkula.tsx.
 *   Distance from our Chandigarh base (about 12 km): src/lib/cities.ts.
 * - Pinjore, about 22 km from Chandigarh and priced as a local move: src/content/cities/pinjore.tsx.
 * - Morni Hills, 35 km from Panchkula city: Panchkula district website, panchkula.nic.in/tourist-place/morni-hills.
 * - Panchkula-Morni road (MDR-118) shut for three days by a landslide near Bhudi village: The Tribune, 19 Aug 2023.
 * - Jam on the Ambala-Chandigarh highway at Zirakpur, and the Zirakpur-Panchkula bypass (19.2 km, work likely
 *   awarded Feb 2026): The Tribune, 20 Jan 2026.
 * - IS 19000:2022, the BIS standard on online consumer reviews, in effect from 25 Nov 2022, voluntary: PIB release
 *   from the Ministry of Consumer Affairs, 21 Nov 2022.
 * - Panchkula businessman who found a transport firm online and lost Rs 1.99 lakh: The Tribune, 8 Jan 2025.
 *   Reporting channel cybercrime.gov.in / helpline 1930: National Cyber Crime Reporting Portal.
 * - Live post (transcargomovers.in, checked 2026-11-13): used for intent only. Its prices differ from the
 *   site's current table and are not repeated here.
 * - SERP check (US-based search tool), "packers and movers charges Panchkula 2026": results are national
 *   aggregators, mover lead pages and directory listings. The strongest (a Chandigarh price guide) mentions
 *   Panchkula only as one route and has no Panchkula table; none separates kothi floors from society flats,
 *   covers moves towards Morni, or explains how to read reviews for fake or paid entries. This post covers those.
 */

export const panchkulaCharges: BlogContent = {
  slug: "packers-and-movers-panchkula-reviews-and-charges-2026",
  metaTitle: "Packers and Movers Charges in Panchkula: 2026 Guide",
  metaDescription:
    "What a house move in Panchkula costs in 2026: rates by home size, kothi floors vs society flats, moves to Chandigarh and Mohali, and how to read reviews.",
  h1: "Packers and movers charges in Panchkula for 2026, and how to read reviews",
  lead: "A local move in Panchkula costs about ₹1,500 to ₹4,000 for a room, ₹3,500 to ₹8,000 for a 1 BHK and ₹6,500 to ₹15,000 for a 2 or 3 BHK, and moves to Chandigarh, Mohali or Zirakpur fall in the same bands. Where you land inside a band depends mostly on the house: a second-floor kothi set costs more to clear than a Sector 20 flat with a working lift.",
  excerpt:
    "Panchkula moving costs for 2026 by home size and house type, moves across the tricity and towards Morni, and how to tell a useful review from a planted one.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/quote-mover-boxes.webp",
    alt: "Trans Cargo mover carrying cartons up the ramp into a moving truck",
  },

  sections: [
    {
      id: "rates",
      title: "What a move inside Panchkula costs in 2026",
      intro: "These bands cover packing, loading, transport and unloading for a move that starts and ends in the tricity.",
      blocks: [
        {
          kind: "price",
          caption: "Household moving charges in Panchkula, 2026",
          labelHeading: "Type of move",
          rows: TRICITY_PRICES.slice(0, 4),
          footnote: "Indicative prices. The final figure is fixed in a written quote after a survey of the home.",
        },
        {
          kind: "text",
          body: [
            <>
              A 2 BHK and a 3 BHK share one band because the difference between them is smaller than the
              difference between two households of the same size. A 3 BHK with light furniture on a ground floor can
              cost less to move than a crowded 2 BHK two floors up. For the areas we cover and the services available,
              see our page on{" "}
              <A href="/panchkula">sector-to-sector shifting in Panchkula and MDC</A>.
            </>,
            <>
              Distance does little inside the city. Panchkula is about 12 km from our Chandigarh base, and a move from
              Sector 4 to Sector 26 takes a truck a short drive. The hours go into packing, carrying and loading, so
              those are what you pay for.
            </>,
          ],
        },
      ],
    },
    {
      id: "house-type",
      title: "How your kind of house in Panchkula changes the quote",
      intro: "Panchkula is a city of planned sectors with two main kinds of home: plotted kothis, often let out floor by floor, and flats in group-housing societies. Each costs differently to clear.",
      blocks: [
        {
          kind: "table",
          caption: "Panchkula homes and what they do to a moving quote",
          head: ["Home", "Effect on the price", "Tell the mover"],
          rows: [
            [
              "Ground floor of a kothi (Sectors 2 to 12A, 15 to 17)",
              "Usually the lower end of the band. The truck stands at the gate and nothing goes down stairs.",
              "Whether the gate is wide enough to carry a sofa or a double-door fridge straight out.",
            ],
            [
              "First or second floor of a kothi",
              "Higher. Every piece comes down a staircase, and wardrobes and beds are taken apart inside first. Some movers add a per-floor charge, commonly ₹200 to ₹500 a floor.",
              "The floor, the staircase width and any tight turn on the landing.",
            ],
            [
              "Society flat in Sector 20",
              "Close to a ground-floor move if the service lift is free and big enough. Waiting for the lift adds labour hours.",
              "Lift size, the hours the society allows goods movement, and where the truck may stand.",
            ],
            [
              "House in Mansa Devi Complex",
              "Often higher, because larger houses hold more furniture per room.",
              "Heavy pieces such as a solid-wood bed, a piano or a gym machine.",
            ],
            [
              "Sectors 23 to 28, across the Ghaggar",
              "Same bands. The run to Chandigarh or Mohali is a little longer.",
              "Both addresses, so the route and timing are planned.",
            ],
          ],
          footnote: "Bands are the ones in the table above. A survey turns them into one fixed figure.",
        },
        {
          kind: "note",
          title: "Moving up towards Morni or Pinjore",
          body: "Morni is about 35 km from Panchkula city on a hill road, and the Panchkula-Morni road has been shut by landslides in heavy rain, as in August 2023. A move there is quoted separately after a survey, and in the monsoon it needs a spare day in the plan. Pinjore, about 22 km from Chandigarh on the Kalka road, is priced as a local move.",
        },
      ],
    },
    {
      id: "routes",
      title: "Panchkula to Chandigarh, Mohali or Zirakpur: what changes",
      intro: "All three are tricity moves, so the price bands above still apply. What changes is the time on the road and what waits at the other end.",
      blocks: [
        {
          kind: "table",
          caption: "Moves out of Panchkula within the tricity",
          head: ["Route", "Price band", "What to plan for"],
          rows: [
            ["Within Panchkula", "Local bands above", "Usually done in a day. Plan around society hours at either end."],
            ["Panchkula to Chandigarh", "Local bands above", "A short run. Morning loading avoids the office-hour traffic into the city."],
            ["Panchkula to Mohali", "Local bands above", "The longest tricity run from Panchkula, across Chandigarh. Start early to unload in daylight."],
            [
              "Panchkula to Zirakpur or Dhakoli",
              "Local bands above",
              "The new home is usually a high-rise flat, so the lift booking at that end matters more than the drive.",
            ],
            [
              "Panchkula to another city in Punjab, Haryana or Himachal",
              "₹9,000 – ₹24,000",
              "Distance and volume decide the figure. Hill destinations cost more per kilometre.",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The Zirakpur side has a traffic problem of its own. The Ambala-Chandigarh highway through Zirakpur
              still backs up at peak hours, and the 19.2 km Zirakpur-Panchkula bypass meant to take through traffic
              off it was only at the bidding stage in January 2026. For a move in that direction, the hour you start
              matters more than the kilometres.
            </>,
          ],
        },
      ],
    },
    {
      id: "save",
      title: "Keeping a Panchkula move at the low end of the band",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Pick a weekday between the 10th and 20th. Month-ends are crowded with tenants whose leases end.",
            "Avoid March to May and October to November if you can. Prices can run 15 to 25 percent higher in the busy months.",
            "Book 3 to 7 days ahead for a local move, or 10 to 15 days ahead in the peak months.",
            "Give the floor and the staircase width when you ask for a quote, so the crew size is right first time.",
            "In a Sector 20 society, book the service lift for the morning so the team does not stand and wait.",
            "Pack clothes, books and linen yourself and leave glass, TVs and appliances to the packers.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you want to see how each item in a quote is priced, our{" "}
              <A href={blogHref("what-does-it-actually-cost")}>line-by-line breakdown of a tricity moving quote</A>{" "}
              goes through packing material, refitting, insurance and stair charges one by one.
            </>,
          ],
        },
      ],
    },
    {
      id: "reviews",
      title: "How to read online reviews of Panchkula movers",
      intro: "Use reviews to build a shortlist of two or three movers. The detail inside a review tells you more than the star count.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Look for reviews that name a sector, a floor or an item, such as a wardrobe brought down from a second floor in Sector 15. Generic praise can be written by anyone.",
            "Check the dates. A steady spread over months is normal. Dozens in one week usually means a push for reviews.",
            "Read the one, two and three-star reviews first, and the company's replies. A complaint about extra charges on moving day points to a quote that left things out.",
            "Match the business name and address on the review profile to the name on the quote and the office you can visit.",
            "Treat \"top 10\" lists with care when the publisher is itself a mover, because the publisher tends to sit at the top.",
            "Ask a neighbour in your sector or society who they used. One first-hand account is worth twenty anonymous ones.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              India has a standard for this. IS 19000:2022 from the Bureau of Indian Standards, in effect since
              November 2022, expects platforms and sellers to verify reviewers and disclose paid reviews. It is still
              voluntary, so you cannot assume every listing follows it.
            </>,
            <>
              The bigger risk is a listing that is not a mover at all. In January 2025 a Panchkula businessman who
              found a transport firm online paid ₹1.99 lakh before it stopped answering calls. Never pay before
              someone has seen your goods and given you a written quote, and report a fraud at cybercrime.gov.in or on
              1930. When you are ready to compare companies, use our{" "}
              <A href={blogHref("top-10-packers-and-movers-in-panchkula")}>
                ten checks to run on a Panchkula mover before booking
              </A>
              .
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving costs in Panchkula",
  faqs: [
    {
      q: "How much does a 2 BHK move within Panchkula cost?",
      a: "A local 2 or 3 BHK move in Panchkula costs about ₹6,500 to ₹15,000, including packing, loading, transport and unloading. A ground-floor kothi or a society flat with a free service lift sits lower in that range. A second-floor kothi with large wardrobes and no lift sits higher.",
    },
    {
      q: "Is moving from Panchkula to Chandigarh or Mohali charged as a local move?",
      a: "Yes. Panchkula, Chandigarh and Mohali form one tricity, so these moves use the same local bands: about ₹3,500 to ₹8,000 for a 1 BHK and ₹6,500 to ₹15,000 for a 2 or 3 BHK. The house is normally packed, moved and unloaded on the same day.",
    },
    {
      q: "Why does a kothi upper floor cost more to move than a flat?",
      a: "Everything in an upper-floor kothi set comes down a staircase by hand, and wardrobes and beds are dismantled inside first. That needs more people and more hours than loading from a lift. Some movers add a per-floor charge of about ₹200 to ₹500, so ask whether a quote includes it.",
    },
    {
      q: "What does it cost to move from Panchkula to another city?",
      a: "A household move from Panchkula to another city in Punjab, Haryana or Himachal costs about ₹9,000 to ₹24,000, depending on distance and volume. Hill towns cost more per kilometre than the plains because the roads are slower. Long-distance moves should be booked about two weeks ahead.",
    },
    {
      q: "How can I tell if online reviews of a Panchkula mover are genuine?",
      a: "Look for reviews that name a sector, floor or item and are spread over several months. Read the low-star reviews and the replies, and check that the name and address match the quote. Ask neighbours too, because one first-hand account tells you more than many anonymous ratings.",
    },
  ],
};
