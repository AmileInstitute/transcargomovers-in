import { A } from "@/components/page/Blocks";
import { HERO, IMD_NORMALS } from "./images";
import { NALAGARH_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Nalagarh: municipal council, 9 wards, 2011 population 10,708, about 49 km from Chandigarh, Nalagarh Fort (1421) above the Sirsa (Wikipedia).
 * - NH-105 four-laning: contract terminated Feb 2025 with under half done, re-tendered; Baddi-Nalagarh 17 km stretch slow in evenings (The Tribune).
 * - Nalagarh-Lakhanpur-Jhirra-Chandigarh road under construction (The Tribune, 5 Aug 2025).
 * - Medical Device Park at Manjholi (The Tribune).
 * - Climate: IMD 1991-2020, Chandigarh station (same foothill plains).
 * The two 2 BHK figures on the live page differed; the wider range is shown.
 */

export const nalagarh: CityContent = {
  slug: "/nalagarh",
  metaTitle: "Packers and Movers in Nalagarh, BBN Belt | Trans Cargo",
  metaDescription:
    "Packers and movers in Nalagarh for homes in town and staff of the BBN industrial units. 1 BHK from ₹4,000, about 49 km from Chandigarh. Free quote.",
  h1: "Packers and movers in Nalagarh",
  lead: "Trans Cargo moves homes and offices in Nalagarh, the old fort town at the north end of the Baddi–Nalagarh industrial belt, about 49 km from Chandigarh. A 1 BHK move costs about ₹4,000 to ₹9,000 and a 3 BHK ₹11,000 to ₹24,000. The town is small, with nine municipal wards, but the factories around it bring a steady flow of staff moving in and out.",
  points: ["Nalagarh town and the industrial units", "About 49 km from Chandigarh", "No snow, monsoon planning"],
  image: HERO.highway,
  priceRange: { low: 2500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Nalagarh: an old town on an industrial road",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Nalagarh is older than anything else in the belt. Its fort was built in 1421 above the Sirsa river, and
              the town grew around it long before the Baddi–Barotiwala–Nalagarh industrial area existed. Today it is a
              municipal council of nine wards, with about 10,700 people at the 2011 census, at roughly 370 m above
              sea level.
            </>,
            <>
              The industrial units on the Baddi side and around the town are why most people move here. Pharma plants,
              manufacturers and, in time, the state&apos;s Medical Device Park at Manjholi need engineers, managers
              and staff, and those people need homes in Nalagarh, Baddi or the tricity. We move them in when they
              join, between towns in the belt, and out when they leave.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Nalagarh",
          items: [
            "Staff joining or leaving the industrial units",
            "Family house moves within Nalagarh",
            "Nalagarh to Baddi, Barotiwala and back",
            "Nalagarh to Chandigarh, Mohali and Kharar",
            "Office and admin shifting for units in the belt",
            "Long-distance moves to other states",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "Getting to Nalagarh from Chandigarh",
      intro: "There are two ways in. Trucks usually take NH-105 through Pinjore and Baddi; shorter roads cross the Punjab side.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Nalagarh on NH-105",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Pinjore", km: 22 },
            { name: "Baddi", km: 40, note: "Into Himachal" },
            { name: "Nalagarh", km: 57, note: "17 km of slow, unfinished highway" },
          ],
          footnote:
            "Distances are approximate. By the shorter roads on the Punjab side, Nalagarh is about 49 km from Chandigarh, and a new Nalagarh–Lakhanpur–Jhirra road to Chandigarh is under construction.",
        },
        {
          kind: "text",
          body: [
            <>
              The last 17 km, from Baddi to Nalagarh, are the slowest part of the trip. The four-laning of NH-105 was
              supposed to finish in 2024, but the contract was ended in February 2025 with less than half done, and
              the remaining work was re-tendered. The Tribune has reported evening journeys on this stretch taking
              more than an hour, made worse by trucks parked along the road. A morning move avoids most of it.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Nalagarh areas we cover",
      intro: "All nine wards of the town are covered, along with the industrial areas and villages around it.",
      blocks: [
        {
          kind: "table",
          caption: "Nalagarh areas and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            ["Nalagarh town and the old bazaar", "Older houses and shops around the fort and the market, where lanes can be narrow for a truck."],
            ["Newer colonies on the town's edge", "Family houses with better road access, where most household moves are straightforward."],
            ["Industrial units towards Baddi", "Admin offices and staff quarters, often with gate passes and fixed entry times."],
            ["Manjholi", "Site of the state's Medical Device Park, planned on about 122 hectares."],
            ["Villages on the Ropar side", "Homes along the roads towards Punjab, reached by the shorter route to Chandigarh."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Nalagarh",
      intro: "Local prices within Nalagarh. Moves to Baddi, the tricity and other states are quoted for the distance.",
      blocks: [
        priceBlock("Nalagarh", NALAGARH_PRICES),
        {
          kind: "text",
          body: [
            <>
              A move between Nalagarh and Baddi costs a little more than one inside the town, mostly because of the
              time on NH-105. If you are moving to an industrial site, tell us the gate rules, so the vehicle is not
              held at the entrance. <A href="/request-quote">Get a quote for your Nalagarh move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move in Nalagarh",
      blocks: [
        {
          kind: "climate",
          place: "Nalagarh",
          station: "Chandigarh",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Chandigarh)", href: IMD_NORMALS },
          max: [18.2, 22.6, 28.0, 34.6, 38.6, 37.7, 34.1, 33.2, 32.9, 32.0, 27.0, 22.1],
          min: [7.2, 10.4, 14.7, 20.3, 24.7, 26.7, 26.9, 26.2, 24.4, 18.4, 12.3, 8.0],
          rain: [37.8, 37.3, 27.4, 17.5, 26.8, 146.7, 275.6, 273.0, 154.6, 14.2, 5.2, 22.3],
          seasons: [{ label: "Monsoon", months: [7, 8, 9] }],
          takeaway:
            "At about 370 m, Nalagarh has the climate of the plains, so the nearest long-record station is Chandigarh, about 49 km away. There is no snow. The concern is the monsoon: July and August bring over 270 mm of rain each, when nullahs and bridges on the belt's roads run high.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Nalagarh",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Gate passes at the units",
              text: "Factories control who enters. For an office or staff-quarter move inside a unit, arrange the vehicle pass and the entry time in advance.",
            },
            {
              title: "Morning, not evening",
              text: "Evening traffic between Baddi and Nalagarh is the slowest on the route. Start loading in the morning.",
            },
            {
              title: "Offices and records",
              text: (
                <>
                  Admin offices in the belt often move files, computers and furniture together. See{" "}
                  <A href="/office-shifting-services">moving an office in the BBN belt</A>.
                </>
              ),
            },
            {
              title: "Two-wheelers",
              text: (
                <>
                  If you ride to work in the belt, your{" "}
                  <A href="/bike-transportation-services">bike can be shifted from Nalagarh</A> with the house.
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
      title: "Planning your move in Nalagarh",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Share your joining or relieving date, and the unit's gate rules if relevant.",
            "Tell us the floor and the road access at both addresses.",
            "Load in the morning to avoid the evening jams on NH-105.",
            "Keep a spare day in July and August.",
            "Defrost the fridge and drain the washing machine a day before.",
            "Carry documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a move within the belt, and about two weeks ahead for a move to another state.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Nalagarh and across the industrial belt around it.",

  faqTitle: "Questions about packers and movers in Nalagarh",
  faqs: [
    {
      q: "How much do packers and movers charge in Nalagarh?",
      a: "Within Nalagarh, room shifting costs about ₹2,500 to ₹5,500, a 1 BHK ₹4,000 to ₹9,000, a 2 BHK ₹7,000 to ₹16,000 and a 3 BHK ₹11,000 to ₹24,000. Moves to Baddi, the tricity or other states are priced for the distance.",
    },
    {
      q: "How far is Nalagarh from Chandigarh?",
      a: "About 49 km by the shorter roads on the Punjab side, or about 57 km on NH-105 through Pinjore and Baddi, the route trucks usually take. The Baddi to Nalagarh stretch is slow because its four-laning is unfinished.",
    },
    {
      q: "Can you move staff into factory quarters in the industrial area?",
      a: "Yes. Tell us the unit and its gate rules when you ask for a quote, so the vehicle pass and entry time are arranged in advance and the truck is not held at the gate.",
    },
    {
      q: "Does it snow in Nalagarh?",
      a: "No. At about 370 m Nalagarh has the climate of the plains: hot from April to June and wet in July and August, when each month brings over 270 mm of rain at the nearest station.",
    },
    {
      q: "Do you move between Nalagarh and Baddi?",
      a: "Yes, often. It is a short move of about 17 km, but on a slow stretch of NH-105, so we schedule it for the morning.",
    },
  ],
};
