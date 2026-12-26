import { A } from "@/components/page/Blocks";
import { IMD_NORMALS, TOWN } from "./images";
import { MANDI_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Mandi: about 760 m, 2011 population 26,422, Purani Mandi on the right bank, Victoria Bridge 1877 (Wikipedia).
 * - Wards and civic issues (Purani Mandi, Paddal, Samkhetar, Nela, Khaliyar, Palace Colony, Bhiuli, Seri Manch, School Bazaar): The Tribune ward series.
 * - Kiratpur-Nerchowk four-lane opened 11 Mar 2024, 37 km shorter, five tunnels (The Tribune; Hill Post, May 2023).
 * - Aug 2023 slides between Mandi and Pandoh; Kataula road unfit for heavy vehicles (The Tribune).
 * - Flash flood in Mandi town, 29 Jul 2025 (The Week).
 * - IIT Mandi at Kamand, about 15 km away, on campus since 2015; SLBS Govt Medical College at Ner Chowk (Wikipedia).
 * - Climate: IMD 1991-2020, Mandi station.
 * The live page's title said "Manali" and listed Dhalpur (a Kullu locality); both corrected here.
 */

export const mandi: CityContent = {
  slug: "/mandi",
  metaTitle: "Packers and Movers in Mandi, Himachal | Trans Cargo",
  metaDescription:
    "Packers and movers in Mandi for Purani Mandi, Paddal, IIT Kamand and Ner Chowk. 1 BHK from ₹4,500, 164 km from Chandigarh on the new four-lane.",
  h1: "Packers and movers in Mandi",
  lead: "Trans Cargo moves homes and offices in Mandi town, at IIT Mandi in Kamand and at Ner Chowk, and between Mandi and Chandigarh, about 164 km away on the Kiratpur–Nerchowk four-lane. A 1 BHK move costs about ₹4,500 to ₹9,500 and a 3 BHK ₹12,000 to ₹25,000. Mandi has no snow to plan for, but it has some of the heaviest monsoon damage in the state.",
  points: ["Mandi town, Kamand and Ner Chowk", "164 km via the new four-lane", "Monsoon-aware planning"],
  image: TOWN.mandi,
  priceRange: { low: 2500, high: 25000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Mandi, a river town now closer to Chandigarh",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Mandi sits at about 760 m on the Beas, with the old town, Purani Mandi, on the right bank across the
              Victoria Bridge of 1877. It is the gateway to the Kullu valley and the home of two institutions that
              bring people from all over India: IIT Mandi, on its campus at Kamand about 15 km up the Uhl valley since
              2015, and the Shri Lal Bahadur Shastri Government Medical College at Ner Chowk.
            </>,
            <>
              The biggest change for a mover came in March 2024, when the Kiratpur–Nerchowk four-lane opened. It cut
              37 km off the road from the plains and runs through five tunnels instead of the old winding route
              through Bilaspur. Mandi is now a long day trip from Chandigarh for a loaded truck, where it used to be a
              hard one.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Mandi",
          items: [
            "Faculty, staff and students at IIT Mandi, Kamand",
            "Doctors and staff at the medical college, Ner Chowk",
            "Government postings at the district headquarters",
            "House moves between Mandi wards",
            "Mandi to Chandigarh and the tricity",
            "Moves on up the valley to Kullu and Manali",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Mandi",
      intro: "Through Kharar and Ropar to Kiratpur, then the four-lane through the tunnels to Ner Chowk and Mandi.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Mandi via the Kiratpur–Nerchowk four-lane",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Ropar", km: 45 },
            { name: "Kiratpur", km: 75, note: "Four-lane and tunnels begin" },
            { name: "Ner Chowk", km: 152, note: "Medical college" },
            { name: "Mandi", km: 164 },
          ],
          footnote:
            "Distances are approximate road kilometres on the four-lane route. The five tunnels are Garamora (1.8 km), Tehra, Bhawana, Tunhu and Baghchhal.",
        },
        {
          kind: "text",
          body: [
            <>
              Beyond Mandi, towards Pandoh and Kullu, the road is still the weak point. In August 2023 repeated
              landslides at the 6, 7 and 9 Mile points between Mandi and Pandoh closed the highway, and the Kataula
              road used as a detour was described as unfit for heavy vehicles. If your move continues up the valley,
              see <A href="/kullu">how we plan the Mandi to Kullu leg of a valley move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Mandi areas we cover",
      intro: "All wards of the Municipal Corporation, plus Kamand, Ner Chowk and the towns around Mandi.",
      blocks: [
        {
          kind: "table",
          caption: "Mandi areas and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            ["Purani Mandi", "The old town across the Beas. Narrow lanes and older houses, where goods may be carried to the vehicle."],
            ["Paddal, Seri Manch, School Bazaar", "The centre, around the Paddal ground and the market. Parking is short, so the stop is planned."],
            ["Palace Colony, Samkhetar, Nela, Khaliyar", "Residential wards, where residents have reported poor road connectivity and little parking in places."],
            ["Bhiuli", "Home to the Housing Board colony, with family flats and better access."],
            ["Kamand (IIT Mandi)", "The campus about 15 km up the Uhl valley. Campus moves follow the institute's entry rules."],
            ["Ner Chowk", "On the four-lane south of Mandi, around the medical college."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Mandi",
      intro: "Local prices within Mandi. Moves to Chandigarh, Kullu, Manali and other states are quoted for the distance.",
      blocks: [
        priceBlock("Mandi", MANDI_PRICES),
        {
          kind: "text",
          body: [
            <>
              For a faculty or student move to Kamand, include the hostel or campus block, the floor and the joining
              date. Moving a car up from the plains? See{" "}
              <A href="/car-transportation-services">car transport to Mandi on a carrier</A>, then{" "}
              <A href="/request-quote">ask for your Mandi quote</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Mandi",
      blocks: [
        {
          kind: "climate",
          place: "Mandi",
          station: "Mandi",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Mandi)", href: IMD_NORMALS },
          max: [20.6, 22.1, 27.8, 32.4, 33.1, 33.8, 31.5, 30.8, 29.9, 29.2, 24.9, 21.8],
          min: [4.3, 6.3, 11.1, 14.8, 18.0, 20.4, 21.3, 20.2, 18.8, 14.4, 8.5, 5.2],
          rain: [42.9, 61.5, 72.0, 45.1, 38.1, 146.4, 235.7, 292.7, 127.5, 13.1, 5.1, 18.1],
          seasons: [{ label: "Monsoon", months: [7, 8, 9] }],
          takeaway:
            "October to December are the driest months, and winter days in Mandi stay above 20°C with no regular snow. August is the wettest month at almost 300 mm. In July 2025 a flash flood hit Mandi town itself, so monsoon moves need a spare day.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Mandi",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Campus moves at Kamand",
              text: "IIT Mandi is a gated campus 15 km from town. Share the block and the entry arrangements, so the truck is not turned back at the gate.",
            },
            {
              title: "Old town lanes",
              text: "In Purani Mandi and the bazaar wards, lanes are narrow and parking is short. The vehicle stops where it can and goods are carried the rest of the way.",
            },
            {
              title: "Monsoon damage is real",
              text: "Mandi district saw cloudbursts in Seraj and Thunag in July 2025 and a flash flood in the town the same month. Keep the plan flexible from July to September.",
            },
            {
              title: "Storage while you wait",
              text: (
                <>
                  Joining before your campus flat is allotted?{" "}
                  <A href="/warehousing-services">Store your goods until your Mandi home is ready</A>.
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
      title: "Planning your move in Mandi",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us the ward, or the campus block at Kamand, and the floor.",
            "Ask where a vehicle can stop near the house, especially in the old town.",
            "Keep a spare day for moves between July and September.",
            "Share your joining date for IIT or medical college moves.",
            "Defrost the fridge and drain the washing machine a day before.",
            "Carry documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book about two weeks ahead for a move from Chandigarh or another state, and earlier around July, when the academic year starts and the monsoon arrives together.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Mandi, Kamand and Ner Chowk, for local and long-distance moves.",

  faqTitle: "Questions about packers and movers in Mandi",
  faqs: [
    {
      q: "How much do packers and movers charge in Mandi?",
      a: "Within Mandi, room shifting costs about ₹2,500 to ₹6,000, a 1 BHK ₹4,500 to ₹9,500, a 2 BHK ₹7,500 to ₹16,000 and a 3 BHK ₹12,000 to ₹25,000. Office shifting starts at about ₹10,000, and car transport costs about ₹5,000 to ₹15,000.",
    },
    {
      q: "How far is Mandi from Chandigarh?",
      a: "About 164 km on the route through Ropar, Kiratpur and the Kiratpur–Nerchowk four-lane, which opened in March 2024. The four-lane cut 37 km from the old road through Bilaspur and runs through five tunnels.",
    },
    {
      q: "Do you move faculty and students to IIT Mandi at Kamand?",
      a: "Yes. Campus moves at Kamand, about 15 km from Mandi town, are planned with the block, the floor and the joining date. Share the entry arrangements so the vehicle is cleared at the gate.",
    },
    {
      q: "Does it snow in Mandi?",
      a: "No, not regularly. Mandi is at about 760 m, and winter days average 20°C or more. The season to plan for is the monsoon: August averages almost 300 mm of rain, and the road beyond Mandi towards Pandoh is prone to slides.",
    },
    {
      q: "What is the best time to move to Mandi?",
      a: "October to December, the driest months, followed by spring. Avoid July and August if you can, and if you cannot, keep a spare day in the plan.",
    },
    {
      q: "Can you move my household from Mandi up to Kullu or Manali?",
      a: "Yes. Moves up the valley to Kullu, Bhuntar and Manali are planned around the condition of the highway beyond Pandoh, which was badly damaged in the 2023 and 2025 monsoons.",
    },
  ],
};
