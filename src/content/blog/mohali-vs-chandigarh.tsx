import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Mohali layout: Wikipedia, "Mohali": Phases 1 to 10 correspond to Sectors 55 to 64; sectors 63 and above are
 *   under Sahibzada Ajit Singh Nagar; GMADA's master plan runs to Sector 128; IT City covers about 1,600 acres in
 *   Sectors 82, 82A and 83A; Mohali and Chandigarh are contiguous, divided by an administrative boundary.
 * - Chandigarh: Wikipedia, "Chandigarh": Union Territory since 1966; Fry, Drew and Jeanneret designed 13 types of
 *   government housing. Chandigarh Housing Board's Sector 53 scheme with stilt-plus-six-storey flats: The Tribune.
 * - Vehicle re-registration after 12 months in another State: Motor Vehicles Act 1988, section 47, with the NOC
 *   under section 48 (devgan.in and lawgist.in statute text, checked 2026-11-13).
 * - Prices: PRICING in src/lib/site.ts (tricity local rates, the figures quoted for Chandigarh) and Mohali's own
 *   table on /mohali. Mohali localities, society rules, peak months and booking lead times: /mohali.
 * - Distance: Mohali about 10 km from the Chandigarh base (src/lib/cities.ts).
 * - Live version of this post (checked 2026-11-13) frames it as a company-quality comparison. This rewrite drops
 *   that and compares the moves themselves.
 * - SERP check (US-based search tool), "packers and movers Mohali vs Chandigarh local shifting": results are mover
 *   landing pages and an aggregator price page with a single Chandigarh price band. None compares housing types,
 *   society rules or prices between the two, or covers a move across the boundary. This post covers those.
 */

const local = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";

export const mohaliVsChandigarh: BlogContent = {
  slug: "local-shifting-packers-and-movers-in-mohali-vs-chandigarh-which-is-better",
  metaTitle: "Local Shifting in Mohali vs Chandigarh: How the Moves Differ",
  metaDescription:
    "How a local move in Mohali differs from one in Chandigarh: housing, society rules, distances and prices side by side, plus moving between the two.",
  h1: "Local shifting in Mohali vs Chandigarh: how the two moves differ",
  lead: "A local move in Chandigarh is usually a short trip between sector houses, floors and government or Housing Board flats, at about ₹4,000 to ₹8,000 for a 1 BHK. Mohali spreads further, from low-rise phases to high-rise societies on Airport Road, Aerocity and IT City, so the same 1 BHK runs about ₹4,000 to ₹10,000. Moving between the two cities is still a one-day local move, with some paperwork on the Punjab side.",
  excerpt:
    "Housing types, society rules, distances and prices compared for a local move in Mohali and in Chandigarh, and what changes when you move between them.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/truck-side.webp",
    alt: "Navy and white Trans Cargo moving truck on a highway near the Shivalik hills",
  },

  sections: [
    {
      id: "overview",
      title: "How Mohali and Chandigarh differ for a local move",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Mohali and Chandigarh touch each other. Several sector numbers even run across the boundary, and
              Mohali&apos;s Phases 1 to 10 are Sectors 55 to 64. But Chandigarh is a Union Territory with a fixed,
              compact plan, while Mohali is a growing Punjab city whose master plan reaches Sector 128. That
              difference shows up on moving day in the kind of building, the distance, the rules at the gate and
              the price.
            </>,
            <>
              We do both every week from our base about 10 km from Mohali. For the Mohali side in detail, see{" "}
              <A href="/mohali">local moves across Mohali&apos;s phases, towers and IT City</A>. This guide puts the two
              side by side so you know what to plan for.
            </>,
          ],
        },
      ],
    },
    {
      id: "housing",
      title: "Housing: sector houses and government flats vs phases and towers",
      blocks: [
        {
          kind: "table",
          caption: "Housing types and what a move involves",
          head: ["City", "Housing", "What the move usually involves"],
          rows: [
            ["Chandigarh", "Kothis and independent floors in the sectors", "Staircase carrying to upper floors. Beds and wardrobes are dismantled inside and carried down in parts."],
            ["Chandigarh", "Government housing", "The city was planned with 13 types of government house. A move here usually follows a transfer or a new allotment, so the department often sets the date."],
            ["Chandigarh", "Housing Board flats", "Check for a lift before the quote, since many older blocks are low-rise. Newer schemes, such as the planned Sector 53 flats, go up to stilt plus six floors."],
            ["Mohali", "Phases 1 to 11", "Low-rise kothis and floors, much like Chandigarh's sectors. Mostly staircase work in narrow inner lanes."],
            ["Mohali", "Sectors 66 to 71", "Plotted houses mixed with group-housing societies that ask for a gate pass and a lift booking."],
            ["Mohali", "Airport Road and Sectors 76 to 91", "High-rise societies. The move runs on the society's permitted hours and service-lift slots."],
            ["Mohali", "Aerocity and IT City", "New plots, floors and apartments, many being lived in for the first time. IT City alone covers about 1,600 acres."],
          ],
        },
      ],
    },
    {
      id: "prices",
      title: "Prices: Mohali's table next to Chandigarh's",
      intro: "Both tables cover packing, loading, transport and unloading for a local move.",
      blocks: [
        {
          kind: "table",
          caption: "Local shifting charges, Chandigarh and Mohali, 2026",
          head: ["Home size", "Chandigarh", "Mohali"],
          rows: [
            ["Room or PG", "Priced by volume", "₹1,800 – ₹5,000"],
            ["1 BHK", local("1 RK / 1 BHK"), "₹4,000 – ₹10,000"],
            ["2 BHK", local("2 BHK"), "₹7,000 – ₹16,000"],
            ["3 BHK", local("3 BHK"), "₹11,000 – ₹24,000"],
          ],
          footnote: "Indicative prices. The final figure is confirmed in a written quote after a survey.",
        },
        {
          kind: "text",
          body: [
            <>
              The lower ends are almost the same. Mohali&apos;s upper ends are higher because the city is more spread
              out, so a move from Phase 3 to IT City is a long run compared with most trips inside Chandigarh.
              Many phase houses are upper floors with no lift. And a society that allows goods movement only in a
              short window can force a second trip. A move between two
              ground-floor homes in neighbouring sectors costs about the same in either city.
            </>,
          ],
        },
      ],
    },
    {
      id: "rules",
      title: "Society rules and permissions on each side",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Chandigarh sector houses",
              text: "Usually no permission is needed. The questions are where the truck can stand in the lane, whether the neighbours' cars block it, and how many flights of stairs there are.",
            },
            {
              title: "Chandigarh government houses",
              text: "Ask the allotting department early what it needs at handover, and fix the move date around it. If the transfer order gives a deadline, book the move at least a week ahead.",
            },
            {
              title: "Mohali societies",
              text: "Inform the society office one or two days before. Ask for the permitted hours, whether Sunday moves are allowed, and book the service lift at both ends. Keep an ID ready for gate entry.",
            },
            {
              title: "Aerocity and IT City new homes",
              text: "In a newly finished building, check that the lift is running and the road to the tower is open to trucks. Some first move-ins happen before everything is complete.",
            },
          ],
        },
        {
          kind: "note",
          title: "Peak months",
          body: "April, May, June and October are the busiest months in Mohali. Book 3 to 7 days ahead in a normal month and 10 to 14 days ahead in these months, on either side of the boundary.",
        },
      ],
    },
    {
      id: "between",
      title: "Moving between Chandigarh and Mohali",
      intro: "The truck only crosses a road, but the paperwork crosses from a Union Territory into Punjab.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "It is still a local move",
              text: "Packing, transport and unloading are done in one day and priced on the local tables above. The far side of Mohali costs more than the near side because of the distance.",
            },
            {
              title: "Electricity, water and gas",
              text: "Close or transfer the accounts on one side and open them on the other. Your gas distributor may treat the move as a move to another town, which changes the voucher you need.",
            },
            {
              title: "Your car and bike",
              text: "A vehicle registered in Chandigarh and kept in Punjab for more than 12 months has to be re-registered there under section 47 of the Motor Vehicles Act, with a no-objection certificate from the old authority. The same applies the other way round.",
            },
            {
              title: "Address on your documents",
              text: "Update Aadhaar first. Most other offices accept it as proof of the new address.",
            },
            {
              title: "Papers for the truck",
              text: (
                <>
                  Crossing into Punjab does not make your goods taxable freight. Read about the{" "}
                  <A href={blogHref("e-way-bill-household")}>e-way bill and paperwork for a Chandigarh–Mohali move</A>.
                </>
              ),
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For the gas connection in detail, read our guide on{" "}
              <A href={blogHref("how-to-pack-and-move-a-full-kitchen")}>moving the kitchen and transferring your LPG connection</A>.
              Still choosing where to live? Our notes on{" "}
              <A href={blogHref("best-sectors")}>which Chandigarh sectors suit families and students</A> may help.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about shifting in Mohali and Chandigarh",
  faqs: [
    {
      q: "Is shifting cheaper in Chandigarh or Mohali?",
      a: "The starting prices are about the same: a local 1 BHK move costs from about ₹4,000 in both. Mohali's upper range is higher, up to about ₹10,000 for a 1 BHK, because the city is more spread out, many phase homes have no lift, and society time windows can mean a second trip.",
    },
    {
      q: "How much does it cost to shift from Chandigarh to Mohali?",
      a: "A move between Chandigarh and Mohali is priced as a local move. A 1 BHK costs about ₹4,000 to ₹10,000 and a 2 BHK about ₹7,000 to ₹16,000, depending on volume, floors, lift access and how far into Mohali you are going. It is normally finished in one day.",
    },
    {
      q: "Do I need society permission to move in Mohali?",
      a: "In most group-housing societies, yes. Inform the society office one or two days ahead, ask for the permitted hours and whether Sunday moves are allowed, and book the service lift at both addresses. Plotted houses in the phases usually need no permission, only space for the truck.",
    },
    {
      q: "Do I need to re-register my car if I move from Chandigarh to Mohali?",
      a: "If a vehicle registered in Chandigarh is kept in Punjab for more than 12 months, section 47 of the Motor Vehicles Act requires a new registration mark in Punjab, with a no-objection certificate from the Chandigarh authority. A move for less than a year does not need it.",
    },
    {
      q: "Do packers and movers work differently in Mohali and Chandigarh?",
      a: "Most tricity movers work on both sides of the boundary, so the company matters less than the move. In Chandigarh the usual challenge is stairs and lane parking at sector houses. In Mohali it is distance and society rules: gate passes, lift bookings and fixed hours in the high-rise societies.",
    },
    {
      q: "How early should I book a local move in Mohali or Chandigarh?",
      a: "Book 3 to 7 days ahead for a local move in either city. April, May, June and October are the busiest months, especially in Mohali, so 10 to 14 days ahead is safer then. Same-day moves are possible when a crew is free.",
    },
  ],
};
