import { A } from "@/components/page/Blocks";
import { IMD_NORMALS, TOWN } from "./images";
import { hillCostFactors } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Kangra: about 733 m, 2011 population 9,528, at the meeting of the Baner and Majhi; Kangra Fort; Bajreshwari temple (destroyed in the 1905 earthquake) (Wikipedia).
 * - About 15 km from Dharamshala, 36 km from Palampur; Gaggal airport about 8 km (Wikipedia; hpkangra.nic.in).
 * - Traffic: Tehsil Chowk and Zamanabad road jams (The Tribune, 2018); main road narrowed by encroachments, Navratri rush (The Tribune, 2022); broken interior streets, new colonies lacking services (The Tribune, 21 Aug 2025).
 * - NH-503 Mubarakpur-Ranital bottlenecks at Dehra Gopipur, Bharwain, Mubarakpur, Ranital (The Tribune).
 * - 18 Sep 2025: Bhali landslide and Banoi slush near Kangra Airport blocked NH-154 for over 3 hours (The Tribune). 2 Jul 2025: road blocked near Purana Kangra (The Tribune).
 * - Dr Rajendra Prasad Govt Medical College, Tanda (1996); Kangra valley railway (Wikipedia).
 * - Climate: IMD 1991-2020, Kangra Airport (Gaggal) station, about 8 km away.
 * No prices were published for Kangra on the live site, so the page shows cost factors only.
 */

export const kangra: CityContent = {
  slug: "/kangra",
  metaTitle: "Packers and Movers in Kangra & Gaggal | Trans Cargo",
  metaDescription:
    "Packers and movers in Kangra, Gaggal and Tanda: bazaar-street moves, the medical college and NH-503. 237 km from Chandigarh. Free quote.",
  h1: "Packers and movers in Kangra",
  lead: "Trans Cargo moves homes and offices in Kangra town, Gaggal and Tanda, about 237 km from Chandigarh where NH-503 from Una meets the road to Dharamshala. Kangra is lower and warmer than the towns above it, with no snow to plan for, but its old bazaar streets and temple crowds need careful timing, and its rain is among the heaviest in the state.",
  points: ["Kangra town, Gaggal and Tanda", "About 237 km from Chandigarh", "Timed around bazaar and temple traffic"],
  image: TOWN.kangra,

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Kangra, an old fort town at a busy junction",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Kangra sits at about 733 m where the Baner and Majhi rivers meet, below the ruins of Kangra Fort. It is
              a temple town first: the Bajreshwari temple, rebuilt after the 1905 earthquake, draws large crowds,
              especially at Navratri. It is also a crossroads. NH-503 comes up from Una and the plains, NH-154 runs
              past Gaggal towards Palampur and Mandi, and Dharamshala is only 15 km up the hill.
            </>,
            <>
              Close by are the Kangra airport at Gaggal, about 8 km away, and the Dr Rajendra Prasad Government Medical
              College at Tanda, founded in 1996. Both bring a steady flow of doctors, nurses, students and airport
              staff moving in and out of the area.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Kangra",
          items: [
            "Doctors, nurses and students at Tanda medical college",
            "Airport and airline staff at Gaggal",
            "Family homes in Kangra town and the new colonies",
            "Moves between Kangra, Dharamshala and Palampur",
            "Kangra to Chandigarh, Punjab and Delhi",
            "Shops and offices in the town",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Kangra",
      intro: "Through Ropar and Una, then NH-503 through Amb, Mubarakpur, Dehra and Ranital to Kangra.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Kangra on NH-503",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Una", km: 110 },
            { name: "Mubarakpur", km: 160 },
            { name: "Dehra", km: 190, note: "Bottleneck through the town" },
            { name: "Ranital", km: 215 },
            { name: "Kangra", km: 237 },
          ],
          footnote: "Distances are approximate road kilometres. Dharamshala is about 15 km further and Palampur about 36 km.",
        },
        {
          kind: "text",
          body: [
            <>
              The highway from Mubarakpur to Ranital has been upgraded but not widened to four lanes, and it slows at
              Dehra Gopipur, Bharwain, Mubarakpur and Ranital. Near Kangra, the monsoon is the problem: in September
              2025 a landslide at Bhali and slush at Banoi near the airport blocked NH-154 for more than three hours,
              and in July 2025 the road near Purana Kangra was cut. If your move continues uphill, see{" "}
              <A href="/dharamshala">moving on uphill to Dharamshala and McLeod Ganj</A>.
            </>,
            <>
              For the whole trip from the tricity, with charges by home size, transit time and packing for the hill
              road, see our{" "}
              <A href="/packers-and-movers-chandigarh-to-kangra">Chandigarh to Kangra packers and movers guide</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Kangra areas we cover",
      intro: "Kangra town, the fort side, Gaggal and Tanda, and the colonies growing around the town.",
      blocks: [
        {
          kind: "table",
          caption: "Kangra areas and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            ["Bajreshwari temple bazaar", "Narrow, crowded streets around the temple. Moves avoid festival days and peak darshan hours."],
            ["Tehsil Chowk and Zamanabad road", "A known traffic point where jams build. Loading is timed early in the day."],
            ["Main Dharamshala road", "The road through town linking the bus stand and the market, narrowed in places by encroachments."],
            ["Purana Kangra", "The fort side of town, on a road that was blocked in the July 2025 rains."],
            ["New colonies around town", "Newer houses in areas outside the old town, some with unfinished streets. Ask us to check the approach."],
            ["Gaggal and Tanda", "The airport area and the medical college, both a short drive from Kangra on NH-154."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Kangra",
      intro: "We quote Kangra moves after seeing the goods. The price is built from these.",
      blocks: [
        hillCostFactors("Kangra"),
        {
          kind: "text",
          body: [
            <>
              A move inside Kangra town is mostly about access and timing in the bazaar streets. A move from the
              plains is mostly distance; here is{" "}
              <A href="/packers-and-movers-chandigarh-to-kangra">what shifting from Chandigarh to Kangra costs, 1 BHK to 4 BHK</A>.
              For doctors and staff joining Tanda from another state, see{" "}
              <A href="/household-shifting-services">long-distance house shifting to Himachal</A>, and{" "}
              <A href="/request-quote">get a written quote for your Kangra move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Kangra",
      blocks: [
        {
          kind: "climate",
          place: "Kangra",
          station: "Kangra Airport (Gaggal)",
          source: {
            label: "India Meteorological Department, climatological normals 1991 to 2020 (Kangra Airport, Gaggal)",
            href: IMD_NORMALS,
          },
          max: [18.5, 21.8, 25.1, 30.9, 34.3, 34.7, 31.1, 30.3, 30.8, 29.6, 24.6, 20.7],
          min: [5.2, 7.8, 10.4, 15.4, 18.3, 21.1, 21.9, 21.8, 19.6, 14.0, 9.4, 5.4],
          rain: [72.0, 77.9, 85.6, 57.4, 75.7, 202.1, 611.5, 817.5, 205.4, 11.4, 11.3, 39.7],
          seasons: [
            { label: "Peak heat", months: [5, 6] },
            { label: "Monsoon", months: [7, 8] },
          ],
          takeaway:
            "The airport station at Gaggal, about 8 km away, records over 2,200 mm of rain a year, and August alone averages over 800 mm. October and November are the driest months, with barely 11 mm each. May and June are hot, near 35°C by day. Kangra itself gets no snow.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Kangra",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Avoid Navratri",
              text: "During Navratri the roads around the Bajreshwari temple fill with pilgrims. If your move is in the old town, pick another week.",
            },
            {
              title: "Early starts in the bazaar",
              text: "Tehsil Chowk and the main road jam during the day. A truck that loads early gets in and out before the bazaar is busy.",
            },
            {
              title: "Working hospital shifts",
              text: "If you work shifts at Tanda, tell us your free window when you book, and the move is planned inside it.",
            },
            {
              title: "Store, then settle",
              text: (
                <>
                  If your quarters at Tanda are not yet allotted, keep your goods in{" "}
                  <A href="/warehousing-services">storage until your Kangra home is ready</A>.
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
      title: "Planning your move in Kangra",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us the area, the floor and how close a vehicle can get.",
            "Avoid Navratri and other festival days for old-town moves.",
            "Plan for October or November; avoid July and August if you can.",
            "Keep a spare day for any move between June and September.",
            "For Tanda or the airport, share the joining date and any entry rules.",
            "Carry documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book about two weeks ahead for a move from Chandigarh or another state, and earlier if your date falls near a festival.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Kangra, Gaggal and Tanda.",

  faqTitle: "Questions about packers and movers in Kangra",
  faqs: [
    {
      q: "How much do packers and movers charge in Kangra?",
      a: "We quote Kangra moves after seeing the goods. The price depends on the volume, the distance, the floor and how close a vehicle can get, which in the old bazaar streets can mean carrying goods by hand. You get a fixed written quote before the move.",
    },
    {
      q: "How far is Kangra from Chandigarh?",
      a: "About 237 km through Ropar, Una, Amb, Dehra and Ranital on NH-503. Dharamshala is about 15 km further up the hill, and Palampur about 36 km away on NH-154.",
    },
    {
      q: "Do you move doctors and staff to Tanda medical college?",
      a: "Yes. The Dr Rajendra Prasad Government Medical College at Tanda is a short drive from Kangra. Moves are planned around your joining date, your free window between shifts and the campus entry arrangements.",
    },
    {
      q: "When is the best time to move to Kangra?",
      a: "October or November, the driest months, with barely 11 mm of rain each at the Gaggal station. July and August average over 600 and 800 mm, when slides near the airport and on the fort road have blocked traffic. Avoid Navratri for moves near the temple.",
    },
    {
      q: "Does it snow in Kangra?",
      a: "No. Kangra is at about 733 m and does not get snow. Winters are mild, with nights around 5°C, and May and June are hot, close to 35°C by day.",
    },
  ],
};
