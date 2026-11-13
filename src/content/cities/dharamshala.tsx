import { A } from "@/components/page/Blocks";
import { IMD_NORMALS, TOWN } from "./images";
import { DHARAMSHALA_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Dharamshala: lower town around 1,200 m (IMD station 1,211 m), McLeod Ganj about 1,830 m; municipal corporation since 2015, 17 wards (Wikipedia).
 * - Route via Una, Amb, Mubarakpur, Dehra Gopipur, Ranital, Kangra, Gaggal: 255 km (hpkangra.nic.in); HPTDC gives 252 km; NH-503 (Wikipedia).
 * - 17 Aug 2025: trucks and heavy vehicles banned from 6 pm on the Dharamshala-McLeod Ganj bypass until further notice (The Tribune).
 * - 9 Apr 2025: one-way traffic in Kotwali Bazaar, 10:30 am to 8 pm, except Mondays and market holidays (The Tribune).
 * - 2025 slides: Sakoh (20 Jun), NH-503 near McLeod bus stand (26 Aug), Forsythganj (20 Sep) (The Tribune).
 * - Yol cantonment, Central Tibetan Administration, Central University of HP, Kangra airport at Gaggal (Wikipedia).
 * - Climate: IMD 1991-2020, Dharamshala station; about 3,000 mm a year.
 */

export const dharamshala: CityContent = {
  slug: "/dharamshala",
  metaTitle: "Packers and Movers in Dharamshala, McLeod Ganj | Trans Cargo",
  metaDescription:
    "Packers and movers in Dharamshala and McLeod Ganj, planned around the 6 pm truck curfew and 3,000 mm of rain. 1 BHK from ₹6,000. Free quote.",
  h1: "Packers and movers in Dharamshala",
  lead: "Trans Cargo moves homes and offices in Dharamshala, from Kotwali Bazaar in the lower town up to McLeod Ganj, about 252 km from Chandigarh. A 1 BHK move within Dharamshala costs about ₹6,000 to ₹15,000 and a 2 or 3 BHK ₹12,000 to ₹30,000. Two things set Dharamshala apart: a 600 m climb between the lower and upper town, and some of the heaviest rain in India.",
  points: ["Lower Dharamshala to McLeod Ganj", "252 km from Chandigarh", "Planned around truck timings and rain"],
  image: TOWN.dharamshala,
  priceRange: { low: 2500, high: 30000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Dharamshala is two towns, 600 metres apart",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Lower Dharamshala, around Kotwali Bazaar and the district offices, sits at about 1,200 m. McLeod Ganj
              and Forsyth Ganj, home of the Central Tibetan Administration, are around 1,830 m, and Naddi is higher
              still. They are one municipal corporation of 17 wards, the state&apos;s winter capital and a Smart City,
              but for a mover they are two different jobs: a town move in the lower half, and a mountain move in the
              upper half.
            </>,
            <>
              The people who move here are just as varied: officers posted to the winter capital, army families at
              the Yol cantonment, staff and students of the Central University of Himachal Pradesh, and owners of
              guest houses and cafés in McLeod Ganj and Bhagsu.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Dharamshala",
          items: [
            "Government officers posted to the winter capital",
            "Army families moving to and from Yol cantonment",
            "University staff and students",
            "Homes, guest houses and cafés in McLeod Ganj and Bhagsu",
            "House moves between lower Dharamshala wards",
            "Dharamshala to Chandigarh, Delhi and Punjab",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Dharamshala",
      intro: "Through Ropar and Una, then NH-503 through Amb, Dehra and Kangra. The state tourism department lists it as 252 km.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Dharamshala on NH-503",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Una", km: 110 },
            { name: "Mubarakpur", km: 160 },
            { name: "Dehra", km: 190 },
            { name: "Kangra", km: 237, note: "Gaggal airport nearby" },
            { name: "Dharamshala", km: 252 },
          ],
          footnote:
            "Distances are approximate road kilometres. The district administration lists the route as 255 km; trucks from the Punjab side can also come in through Pathankot, 90 km away.",
        },
        {
          kind: "text",
          body: [
            <>
              The rules inside town matter more than the highway. On 17 August 2025 the Kangra administration banned
              trucks and heavy vehicles from the Dharamshala to McLeod Ganj bypass from 6 pm, until further notice,
              after monsoon damage. That bypass is the heavy-vehicle route to the upper town, so a McLeod Ganj move is
              loaded and unloaded in daylight. In the lower town, Kotwali Bazaar runs one-way from 10:30 am to 8 pm
              except on Mondays and market holidays, and parking is banned on stretches such as Kachehri Chowk.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Dharamshala areas we cover",
      intro: "All 17 wards, from the lower town to Naddi, and the towns around Dharamshala.",
      blocks: [
        {
          kind: "table",
          caption: "Dharamshala areas and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            ["Kotwali Bazaar and Kachehri", "The lower town's market and offices. One-way hours and no-parking stretches decide when the truck can stop."],
            ["Chilgari and Sakoh", "Along the highway near the bus stand. Sakoh was the site of a slide that blocked the Kangra road in June 2025."],
            ["Sidhpur and Sidhbari", "Sidhpur, home to the Norbulingka Institute, and Sidhbari beyond it, below the main town."],
            ["Yol", "The cantonment about 10 km away on the Palampur road, headquarters of 9 Corps."],
            ["McLeod Ganj and Forsyth Ganj", "The upper town at about 1,830 m. Narrow, steep roads, a heavy-vehicle curfew from 6 pm, and often a carry from the road."],
            ["Bhagsunag, Dharamkot, Naddi", "Above McLeod Ganj. Guest houses and homes on small roads, where a smaller vehicle may be needed."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Dharamshala",
      intro: "Prices within Dharamshala. Moves to Chandigarh and other states are quoted for the distance.",
      blocks: [
        priceBlock("Dharamshala", DHARAMSHALA_PRICES),
        {
          kind: "text",
          body: [
            <>
              A move in the upper town sits at the top of these ranges, because of the climb, the daylight-only
              loading and the carrying. For a guest house or café, send the number of rooms and the heavy items.
              Moving a car from the plains? See{" "}
              <A href="/car-transportation-services">car transport to Dharamshala</A>, then{" "}
              <A href="/request-quote">ask for your Dharamshala quote</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Dharamshala",
      blocks: [
        {
          kind: "climate",
          place: "Dharamshala",
          station: "Dharamshala",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Dharamshala)", href: IMD_NORMALS },
          max: [16.0, 17.8, 22.5, 26.9, 30.8, 30.9, 27.5, 26.6, 26.8, 25.6, 22.0, 18.4],
          min: [5.9, 7.3, 10.7, 14.8, 19.0, 20.5, 19.7, 19.2, 17.8, 14.2, 10.2, 7.1],
          rain: [83.6, 128.3, 111.3, 65.7, 72.4, 279.0, 859.0, 942.3, 377.7, 52.6, 18.8, 36.6],
          seasons: [{ label: "Monsoon", months: [7, 8, 9] }],
          takeaway:
            "Dharamshala gets about 3,000 mm of rain a year, and August alone averages over 940 mm, with rain on most days. October and November are the best months to move: dry, with clear roads. The station is in the lower town; McLeod Ganj is about 600 m higher and several degrees colder, with snow and sleet in winter.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Dharamshala",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Daylight in the upper town",
              text: "With heavy vehicles off the McLeod Ganj bypass from 6 pm, upper-town moves start early, so the truck is down before the cut-off.",
            },
            {
              title: "Monsoon damage in 2025",
              text: "In August 2025 a section of NH-503 near the McLeod Ganj bus stand sank, and in September a hill came down at Forsyth Ganj. Check the road before you fix a monsoon date.",
            },
            {
              title: "Wrap for rain",
              text: "Even outside the monsoon, a passing shower is common. Ask for cartons and soft furniture to be covered for the carry from the vehicle.",
            },
            {
              title: "Pets and the long drive",
              text: (
                <>
                  The drive from Chandigarh takes most of a day. See{" "}
                  <A href="/pet-moving-services">moving a pet to Dharamshala by road</A>.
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
      title: "Planning your move in Dharamshala",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us whether the address is in the lower or the upper town, and the floor.",
            "For McLeod Ganj and above, ask how far the vehicle can get and count the steps.",
            "Plan for October or November; avoid July and August if you can.",
            "Keep a spare day for any move between June and September.",
            "Check Kotwali Bazaar one-way hours for lower-town loading.",
            "Carry documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book about two weeks ahead for a move from Chandigarh or another state, and earlier for guest house and café moves before the tourist season.",
        },
      ],
    },
  ],

  servicesIntro: "All seven services are available in Dharamshala, McLeod Ganj and the towns around them.",

  faqTitle: "Questions about packers and movers in Dharamshala",
  faqs: [
    {
      q: "How much do packers and movers charge in Dharamshala?",
      a: "Within Dharamshala, room shifting costs about ₹3,000 to ₹8,000, a 1 BHK flat ₹6,000 to ₹15,000 and a 2 or 3 BHK home ₹12,000 to ₹30,000. Office shifting starts at about ₹15,000. Moves in the upper town cost more because of the climb and the carrying.",
    },
    {
      q: "How far is Dharamshala from Chandigarh?",
      a: "About 252 km by road through Ropar, Una, Amb, Dehra and Kangra on NH-503, according to the state tourism department. The district administration lists 255 km. Pathankot is about 90 km away for routes from the Punjab side.",
    },
    {
      q: "Can trucks go up to McLeod Ganj?",
      a: "Yes, by day. In August 2025 the district banned trucks and heavy vehicles from the Dharamshala to McLeod Ganj bypass from 6 pm until further notice. Upper-town moves are therefore started early, and goods may have to be carried the last part on foot.",
    },
    {
      q: "What is the best month to move to Dharamshala?",
      a: "October or November. Dharamshala gets about 3,000 mm of rain a year, and July and August average over 850 mm each, with rain most days. Roads to the upper town were damaged several times in the 2025 monsoon.",
    },
    {
      q: "Do you move army families to Yol cantonment?",
      a: "Yes. Yol, about 10 km from Dharamshala on the Palampur road, is the headquarters of 9 Corps. Moves to and from the cantonment are planned around the posting date and the entry arrangements.",
    },
    {
      q: "Does it snow in Dharamshala?",
      a: "Snow and sleet are common in winter in the upper town, McLeod Ganj and above. The lower town gets little snow. The Dhauladhar range above the town is snow-covered through the winter.",
    },
  ],
};
