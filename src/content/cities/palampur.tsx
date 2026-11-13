import { A } from "@/components/page/Blocks";
import { IMD_NORMALS, TOWN } from "./images";
import { PALAMPUR_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Palampur: about 1,250 m, municipal corporation since 2020, 15 wards (Wikipedia).
 * - Wards: Lohna, Palampur Khas, Aima, Bindravan-Chimbalhar, Ghuggar Tanda, Tanda (CSKHPKV to Rajpur), Holta (CSIR-IHBT): The Tribune "Ward Watch", 2024.
 * - CSK HP Agricultural University (1978), CSIR-IHBT (1983) (Wikipedia; ihbt.csircentral.net).
 * - Palampur-Hamirpur state highway about 70 km, narrow (The Tribune, 3 Nov 2024).
 * - 2 Jul 2025 closures incl. Palampur-Hamirpur and Sujanpur bridge (The Tribune); NH-154 blocked about 12 h at Bhali/Kotla, 7 Aug 2025 (The Tribune).
 * - Palampur about 45 km from Dharamshala (hpkangra.nic.in).
 * - Climate: IMD 1991-2020, Dharamshala station (no IMD station in Palampur; similar altitude, about 30 km away).
 */

export const palampur: CityContent = {
  slug: "/palampur",
  metaTitle: "Packers and Movers in Palampur | Kangra Valley | Trans Cargo",
  metaDescription:
    "Packers and movers in Palampur for all 15 wards, CSK HPKV and CSIR-IHBT staff, and moves to Chandigarh. Local moves from ₹3,000. Free quote.",
  h1: "Packers and movers in Palampur",
  lead: "Trans Cargo moves homes and offices in Palampur, the tea town of the Kangra valley, and between Palampur and Chandigarh, about 229 km away. A local household move costs about ₹3,000 to ₹8,000, and a move to another city about ₹10,000 to ₹40,000 depending on distance and volume. Palampur is one of the wettest towns we serve, so the season matters as much as the route.",
  points: ["All 15 wards, HPKV and IHBT", "About 229 km from Chandigarh", "Planned for heavy monsoon rain"],
  image: TOWN.palampur,
  priceRange: { low: 3000, high: 40000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Palampur: tea gardens, a university and a lot of rain",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Palampur sits at about 1,250 m below the Dhauladhar range, among the tea gardens it is known for. It became a municipal corporation in 2020, with 15 wards. Two institutions shape
              who moves here: the Chaudhary Sarwan Kumar Himachal Pradesh Agricultural University, whose campus
              spreads across the Tanda ward, and the CSIR Institute of Himalayan Bioresource Technology in Holta.
            </>,
            <>
              Faculty, scientists and students come and go with appointments and the academic year. Families move
              between wards as the town spreads into the villages merged into it, and others move in from the
              plains. Each of those is a different kind of move, so we start by asking which one yours is.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Palampur",
          items: [
            "Faculty and staff joining CSK HPKV",
            "Scientists and staff at CSIR-IHBT, Holta",
            "Students moving into rooms near the university",
            "House moves between Palampur wards",
            "Families settling in Palampur from the plains",
            "Palampur to Chandigarh, Dharamshala and beyond",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Palampur",
      intro:
        "There are two ways up: through Hamirpur and Sujanpur, about 229 km, or through Una and Kangra on NH-503. We choose on the day, by which road is open.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Palampur via Hamirpur",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Kiratpur", km: 75 },
            { name: "Ghumarwin", km: 125 },
            { name: "Hamirpur", km: 159, note: "Narrow state highway from here" },
            { name: "Palampur", km: 229 },
          ],
          footnote:
            "Distances are approximate road kilometres. Bus operators list Chandigarh to Palampur at between about 220 and 270 km, depending on the route.",
        },
        {
          kind: "text",
          body: [
            <>
              The last 70 km, from Hamirpur through Sujanpur, are on a state highway that The Tribune reported in 2024
              was the same width it was 30 years ago. In heavy rain both routes break. On 2 July 2025 the Palampur to
              Hamirpur road was closed at several points and the Sujanpur bridge was shut to vehicles, while the
              Palampur to Kangra road was blocked near Purana Kangra. On 7 August 2025, NH-154 was blocked for about
              12 hours at Bhali. If you are coming from the Kangra side, see{" "}
              <A href="/kangra">moving to Kangra and Gaggal</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Palampur wards we cover",
      intro: "All 15 wards of the Municipal Corporation, plus Maranda, Baijnath and the villages along the valley.",
      blocks: [
        {
          kind: "table",
          caption: "Palampur wards and the moves we see there",
          head: ["Ward", "Moves we see here"],
          rows: [
            ["Palampur Khas", "The town centre and bazaar, with heavy traffic and encroachments on the roads. Loading times are agreed in advance."],
            ["Ghuggar Tanda", "The most built-up ward, with over 7,000 people."],
            ["Tanda", "From the agricultural university to Rajpur, with half the campus and new localities built in the last ten years."],
            ["Holta", "Home to CSIR-IHBT and its staff."],
            ["Lohna", "At the foot of the Bundla valley."],
            ["Aima and Bindravan-Chimbalhar", "Residential wards around the town centre."],
            ["Maranda", "The railway station on the narrow-gauge Kangra valley line, just outside town."],
          ],
          footnote: "Tanda here is the Palampur ward, not Tanda near Kangra, where the medical college is.",
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Palampur",
      intro: "Typical prices for moves within Palampur and from Palampur to other cities.",
      blocks: [
        priceBlock("Palampur", PALAMPUR_PRICES),
        {
          kind: "text",
          body: [
            <>
              Inside the town, the price depends on the floor and how close a vehicle can get. To another city, it is
              mostly distance and volume. For a faculty move into university housing, share the block and the
              joining date, and <A href="/request-quote">get your Palampur quote in writing</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Palampur",
      blocks: [
        {
          kind: "climate",
          place: "Palampur",
          station: "Dharamshala",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Dharamshala)", href: IMD_NORMALS },
          max: [16.0, 17.8, 22.5, 26.9, 30.8, 30.9, 27.5, 26.6, 26.8, 25.6, 22.0, 18.4],
          min: [5.9, 7.3, 10.7, 14.8, 19.0, 20.5, 19.7, 19.2, 17.8, 14.2, 10.2, 7.1],
          rain: [83.6, 128.3, 111.3, 65.7, 72.4, 279.0, 859.0, 942.3, 377.7, 52.6, 18.8, 36.6],
          seasons: [{ label: "Monsoon", months: [7, 8, 9] }],
          takeaway:
            "Palampur has no IMD station, so these are figures from Dharamshala, 30 km away at almost the same height. July and August each bring more than 850 mm of rain, among the highest totals in India. October and November are the safest months to move; spring is the next best.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Palampur",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Rain-proof the packing",
              text: "In the monsoon, ask for cartons to be wrapped in plastic sheeting and mattresses and sofas fully covered. Loading in Palampur rain soaks a bare carton in minutes.",
            },
            {
              title: "Pick the open road",
              text: "With two routes to the plains, the one we take depends on that day's closures. A flexible start time helps.",
            },
            {
              title: "Arriving before the house is ready",
              text: (
                <>
                  If the new house needs work first, your goods can wait in{" "}
                  <A href="/warehousing-services">storage while the new house is set up</A>.
                </>
              ),
            },
            {
              title: "Pets in the hills",
              text: (
                <>
                  Bringing a dog from the plains? See{" "}
                  <A href="/pet-moving-services">pet transport to the Kangra valley</A>.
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
      title: "Planning your move in Palampur",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us the ward, the floor and how close a vehicle can get.",
            "Avoid July and August if you can; plan for October or November.",
            "Keep a spare day for any move between June and September.",
            "Share your joining date for university or institute moves.",
            "Keep a dry room ready at the new house for cartons on arrival.",
            "Carry documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book about two weeks ahead for a move from Chandigarh or another state, so the date can be set around the road and the rain.",
        },
      ],
    },
  ],

  servicesIntro: "All seven services are available in Palampur and across the Kangra valley.",

  faqTitle: "Questions about packers and movers in Palampur",
  faqs: [
    {
      q: "How much do packers and movers charge in Palampur?",
      a: "A local household move in Palampur costs about ₹3,000 to ₹8,000. A move from Palampur to another city costs about ₹10,000 to ₹40,000 or more, depending on the distance and the volume of goods. The exact price is fixed in writing before the move.",
    },
    {
      q: "How far is Palampur from Chandigarh?",
      a: "About 229 km by the route through Kiratpur, Ghumarwin and Hamirpur. The alternative through Una and Kangra on NH-503 is longer. Palampur is about 45 km from Dharamshala.",
    },
    {
      q: "Do you move faculty and staff to CSK HPKV and CSIR-IHBT?",
      a: "Yes. We move faculty, scientists, staff and students to the agricultural university in the Tanda ward and to IHBT in Holta, planned around the joining date and the campus entry rules.",
    },
    {
      q: "Is it a problem to move to Palampur in the monsoon?",
      a: "It can be. July and August each bring over 850 mm of rain at the nearest weather station, and in July and August 2025 both main roads to Palampur were blocked at times. If you must move then, have the goods wrapped against rain and keep a spare day in the plan.",
    },
    {
      q: "Does it snow in Palampur?",
      a: "Snow in the town itself is rare. The Dhauladhar range above it is snow-covered every winter. Winter nights at the nearest station average about 6°C to 7°C in December and January.",
    },
  ],
};
