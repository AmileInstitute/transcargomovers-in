import { A } from "@/components/page/Blocks";
import { HERO, IMD_NORMALS } from "./images";
import { BADDI_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Baddi: elevation 426 m, BBN industrial belt, pharma employers (Wikipedia).
 * - Baddi Municipal Corporation notified 25 Feb 2026, merging 18 panchayats (The Tribune).
 * - HIMUDA Mandhala township, 2012 (The Tribune, Jul 2025).
 * - NH-105 Pinjore-Baddi-Nalagarh four-laning: began Apr 2022, contractor exit, re-tendered Dec 2025; over 20,000 vehicles a day (The Tribune).
 * - Balad river bridge pier collapse 23 Aug 2023; replacement completed 2024 (The Tribune).
 * - Climate: IMD 1991-2020, Chandigarh station (same foothill plains, about 40 km away).
 */

export const baddi: CityContent = {
  slug: "/baddi",
  metaTitle: "Packers and Movers in Baddi | BBN Relocation | Trans Cargo",
  metaDescription:
    "Packers and movers in Baddi for pharma and factory staff, families and offices in the BBN belt. 1 BHK from ₹4,500, 40 km from Chandigarh. Free quote.",
  h1: "Packers and movers in Baddi",
  lead: "Trans Cargo moves homes, staff accommodation and offices in Baddi and the Baddi–Barotiwala–Nalagarh industrial belt, about 40 km from Chandigarh. A 1 BHK move costs about ₹4,500 to ₹9,000 and a 3 BHK ₹11,000 to ₹24,000. Most moves here are job moves: people joining or leaving the pharma and manufacturing plants that make Baddi one of the biggest industrial towns in Himachal.",
  points: ["Pharma and factory staff moves", "All of the new Baddi Municipal Corporation", "40 km from Chandigarh"],
  image: HERO.loading,
  priceRange: { low: 2000, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Baddi: an industrial town where most moves follow a job",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Baddi sits at about 426 m on the border of Himachal, Punjab and Haryana. Unlike the hill towns above
              it, it is flat, hot in summer and busy with trucks, because it is the centre of the
              Baddi–Barotiwala–Nalagarh (BBN) industrial area. Pharma companies such as Cipla, Dr Reddy&apos;s,
              Torrent, Glenmark and Abbott have plants here, along with many other manufacturers.
            </>,
            <>
              So the people who call us from Baddi are usually changing jobs: a manager joining a plant from another
              state, a group of engineers transferred together, or a family leaving for Chandigarh when a contract
              ends. These moves come with a joining date that cannot slip and, often, an employer paying for the
              move, so we plan around the date and ask early what your HR team needs from us.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Baddi",
          items: [
            "Managers and engineers joining or leaving BBN plants",
            "Staff moves paid for by the employer",
            "Family homes in Mandhala, Barotiwala and the Housing Board colonies",
            "Office and admin shifting inside the industrial area",
            "Baddi to Chandigarh, Panchkula and Zirakpur",
            "Long-distance moves to Delhi, Gujarat, Maharashtra and the south",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Baddi",
      intro: "Baddi is reached through Pinjore on NH-105, the Pinjore–Baddi–Nalagarh highway.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Baddi on NH-105",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Pinjore", km: 22, note: "Turn off NH-5 for NH-105" },
            { name: "Baddi", km: 40, note: "Himachal border and entry barrier" },
          ],
          footnote: "Distances are approximate road kilometres and depend on where in Chandigarh and Baddi you start and end.",
        },
        {
          kind: "text",
          body: [
            <>
              The distance is short, but the road is slow. NH-105 carries more than 20,000 vehicles a day, many of
              them trucks, and its four-laning has been delayed for years: work began in April 2022, the contractor
              left part-way, and the remaining work was re-tendered in December 2025. In August 2023 a pier of the
              bridge over the Balad river collapsed in heavy rain and traffic was diverted until a new bridge opened
              in 2024. In practice a Baddi move is timed around the slow evening traffic on this road, not just rush hour
              in Chandigarh. Many people who work in Baddi live on the Haryana side; for a move from there, see our{" "}
              <A href="/pinjore">house shifting in the Pinjore–Kalka belt</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Baddi areas we cover",
      intro:
        "In February 2026 Baddi became a Municipal Corporation, taking in 18 surrounding panchayats. We cover the whole corporation area and the rest of the BBN belt.",
      blocks: [
        {
          kind: "table",
          caption: "Baddi and BBN areas and the moves we see there",
          head: ["Area", "Moves we see here"],
          rows: [
            ["Baddi town", "Rented flats and houses for plant staff, close to the industrial area and the market."],
            ["Mandhala", "HIMUDA's integrated township, started in 2012, with plotted family homes."],
            ["Barotiwala", "The other half of the industrial belt, with plants and staff housing. Now part of the Baddi corporation."],
            ["Jharmajri, Malpur, Sandholi, Bhatoli Kalan, Kotla", "Former panchayats merged into the corporation in 2026, where many workers rent rooms near the plants."],
            ["Housing Board colonies", "Government-built colonies with family homes and better road access."],
            ["Towards Nalagarh", "The road north to Nalagarh and its industrial units, 17 km of the slowest part of NH-105."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Baddi",
      intro: "Local prices within the BBN area. Moves to other states are quoted for the distance and the volume.",
      blocks: [
        priceBlock("Baddi", BADDI_PRICES),
        {
          kind: "text",
          body: [
            <>
              If your company is paying, tell us when you ask for the quote and share what your HR or accounts team
              needs for the claim. For teams of several employees, or an admin office moving inside the
              industrial area, see{" "}
              <A href="/office-shifting-services">office relocation for BBN companies</A> and{" "}
              <A href="/request-quote">request a quote for your Baddi move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move in Baddi",
      blocks: [
        {
          kind: "climate",
          place: "Baddi",
          station: "Chandigarh",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Chandigarh)", href: IMD_NORMALS },
          max: [18.2, 22.6, 28.0, 34.6, 38.6, 37.7, 34.1, 33.2, 32.9, 32.0, 27.0, 22.1],
          min: [7.2, 10.4, 14.7, 20.3, 24.7, 26.7, 26.9, 26.2, 24.4, 18.4, 12.3, 8.0],
          rain: [37.8, 37.3, 27.4, 17.5, 26.8, 146.7, 275.6, 273.0, 154.6, 14.2, 5.2, 22.3],
          seasons: [
            { label: "Peak heat", months: [5, 6] },
            { label: "Monsoon", months: [7, 8, 9] },
          ],
          takeaway:
            "Baddi has no hill weather station, and at 426 m it shares the climate of the plains, so these are Chandigarh's figures. May and June average close to 39°C by day: start loading early in the morning. July and August bring over 270 mm of rain each. October to March is the most comfortable time to move.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Baddi",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Pick the loading time with care",
              text: "The Baddi to Nalagarh stretch of NH-105 is known for slow evening traffic. A morning loading slot avoids the worst of it.",
            },
            {
              title: "Company-paid moves",
              text: "Ask your HR team what paperwork the reimbursement needs, and share it with us when you book, not after the move.",
            },
            {
              title: "Storage between postings",
              text: (
                <>
                  If you join before your flat is ready, keep your goods in{" "}
                  <A href="/warehousing-services">storage near Chandigarh until the flat is free</A>.
                </>
              ),
            },
            {
              title: "Bringing a car",
              text: (
                <>
                  Moving from another state? <A href="/car-transportation-services">Ship your car to Baddi on a carrier</A>{" "}
                  instead of driving it across the country.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "plan",
      nav: "Planning",
      title: "Planning your move in Baddi",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Share your joining or relieving date as soon as you have it.",
            "Ask your company what paperwork it needs for the move.",
            "Tell us the floor and whether there is a lift at both ends.",
            "Plan loading for early morning in May and June.",
            "Keep a spare day in July and August, when the Balad and the nullahs run high.",
            "Carry ID, documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a move within the BBN area, and about two weeks ahead for a move to or from another state.",
        },
      ],
    },
  ],

  servicesIntro: "All seven services are available in Baddi, Barotiwala and across the BBN industrial belt.",

  faqTitle: "Questions about packers and movers in Baddi",
  faqs: [
    {
      q: "How much do packers and movers charge in Baddi?",
      a: "Within the BBN area, room shifting costs about ₹2,500 to ₹6,000, a 1 BHK ₹4,500 to ₹9,000, a 2 BHK ₹7,000 to ₹15,000 and a 3 BHK ₹11,000 to ₹24,000. Office shifting starts at about ₹9,000. Moves to other states are priced for the distance.",
    },
    {
      q: "How far is Baddi from Chandigarh?",
      a: "About 40 km, through Pinjore on NH-105. The road is slower than the distance suggests, because it carries more than 20,000 vehicles a day and its four-laning is still incomplete.",
    },
    {
      q: "Can my employer pay for the move?",
      a: "Yes. Tell us when you ask for the quote that your employer is paying, and share what paperwork their HR or accounts team needs. Many moves into and out of Baddi are paid for by the company, so it is worth settling this before the move.",
    },
    {
      q: "Do you cover Barotiwala and the areas merged into the Baddi corporation?",
      a: "Yes. We cover the whole Baddi Municipal Corporation formed in 2026, including Barotiwala, Jharmajri, Malpur, Sandholi and the other merged areas, plus Mandhala and Nalagarh.",
    },
    {
      q: "What is the best time to move to Baddi?",
      a: "October to March. Baddi has the climate of the plains: May and June average close to 39°C by day, and July and August bring over 270 mm of rain each. In summer, start loading early in the morning.",
    },
    {
      q: "Can you move a whole team of employees to Baddi?",
      a: "Yes. Several households joining the same plant can be planned together, each with its own delivery address and date. Share the number of employees, their origin cities and joining dates.",
    },
  ],
};
