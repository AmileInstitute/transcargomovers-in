import { A } from "@/components/page/Blocks";
import { IMD_NORMALS, TOWN } from "./images";
import { plainsCostFactors } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Fazilka: founded 1844, "biggest wool market in India" before Partition, 11 km from the border; district HQ
 *   since July 2011 (fazilka.nic.in; Wikipedia, Fazilka and Fazilka district). Population 2011: Fazilka 76,492,
 *   Abohar 145,302, Jalalabad 39,525.
 * - Ram Narayan Ghantaghar (clock tower), built 1936-39, in the town centre about 1 km from the station and bus stand
 *   (fazilka.nic.in); barricades on the Clock Tower bazaar to curb jams (The Tribune).
 * - Localities: Gandhi Nagar, Radha Swami Colony, Gaushala Road, Madan Gopal Road, Shastri Chowk (local listings).
 * - Sadqi (Sadiqi-Sulemanki) joint check post 14 km from Fazilka (fazilka.nic.in).
 * - BSF Fazilka sector under Abohar sector HQ; Army stations at Fazilka and Abohar (The Tribune).
 * - Floods 2025: Sutlej overtopped the Kawanwali bridge, creek villages cut off (The Tribune, Aug 2025); 111 villages
 *   affected, about 127 km of roads damaged (News Arena, 15 Sep 2025).
 * - Rail: Fazilka Jn linked to Firozpur, Abohar, Bathinda, Sri Ganganagar and others; no direct train to Chandigarh
 *   (fazilka.nic.in; Lok Sabha reply).
 * - Roads: Fazilka-Abohar four-laning on NH-7 with greenfield bypasses, 44.96 km, Bharatmala (The Tribune, 14 Jul 2024).
 * - Route via Ludhiana, Moga and Firozpur about 312 km; via Patiala, Bathinda and Abohar about 338 km (OSRM);
 *   about 6 hours by car (cab operators). Official distances from Fazilka: Abohar 31, Muktsar 47, Sri Ganganagar 55,
 *   Firozpur 85, Bathinda 90, Ludhiana 183, Delhi 407 km (fazilka.nic.in). Jalalabad 34 km (OSRM).
 * - Kinnow: Abohar belt grows about 60% of Punjab's kinnow, harvest December to March (FreshPlaza, Jan 2024).
 * - Heat: 47.1°C at Abohar, 15 Jun 2024 (PTI). Fog: headlights at 10 am in Abohar (The Tribune, 3 Jan 2025).
 * - Climate: Fazilka has no IMD normals; Sri Ganganagar (about 57 km away, same arid belt), IMD 1991-2020.
 * - Photo: Wikimedia Commons, Fazilka_1.jpg, CC BY-SA 4.0, cropped.
 */

export const fazilka: CityContent = {
  slug: "/fazilka",
  metaTitle: "Packers and Movers in Fazilka and Abohar | Trans Cargo",
  metaDescription:
    "Packers and movers in Fazilka, Abohar and Jalalabad for long-distance moves to Chandigarh (310 km), Ludhiana and Delhi. Free written quote.",
  h1: "Packers and movers in Fazilka",
  lead: "Trans Cargo moves homes and offices between Fazilka and Chandigarh, Ludhiana, Delhi and the rest of India, and covers Abohar and Jalalabad too. Fazilka is about 310 km from Chandigarh by road, and our nearest office is in Firozpur, 85 km away. So every Fazilka move is planned as a long-distance move: a fixed date, packing on the day the truck arrives, and goods driven straight to your new home.",
  points: ["Fazilka, Abohar and Jalalabad", "310 km from Chandigarh", "Nearest office: Firozpur, 85 km"],
  image: TOWN.fazilka,

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Fazilka: a border district headquarters far from the tricity",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Fazilka is in the far south-west corner of Punjab, 11 km from the border with Pakistan. It was
              founded in 1844 and was once called the biggest wool market in India. Since July 2011 it has been a
              district headquarters in its own right, which brought a new set of offices, courts and the officers
              who staff them. Abohar, 31 km away, is the district&apos;s biggest town, and Jalalabad is
              its third.
            </>,
            <>
              The people who move here are mostly posted here: district officers, teachers, bank staff, BSF
              personnel on the border and Army families at the Fazilka and Abohar stations. The people who move
              out are often going a long way, to Chandigarh, Ludhiana, Delhi, or abroad. Either way the move is
              long, and there is no direct train to Chandigarh, so it goes by road.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Fazilka district",
          items: [
            "Officers and staff posted to the district headquarters",
            "BSF and Army families on posting",
            "Teachers and bank staff on transfer",
            "Fazilka and Abohar to Chandigarh, Mohali and Ludhiana",
            "Long-distance moves to Delhi and other states",
            "Car and bike transport for families moving out",
          ],
        },
      ],
    },
    {
      id: "how-we-work",
      nav: "How it works",
      title: "No office in Fazilka: what that means for your move",
      intro:
        "Our nearest office is in Firozpur, 85 km away, and our head office is in Chandigarh.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Quote",
              text: "Call or WhatsApp us with a list or photos of your goods, the floors at both ends and your dates. We confirm the price in a written quote.",
            },
            {
              title: "Date",
              text: "Long-distance trucks are booked in advance, so book about two weeks ahead. Transfer orders at short notice are planned as fast as the route allows.",
            },
            {
              title: "Packing and loading",
              text: "The team packs on the day the truck arrives and loads the same day, so your goods are not left sitting in cartons.",
            },
            {
              title: "Drive and delivery",
              text: "The truck drives straight through. To Chandigarh, goods loaded in the morning usually arrive the same night or the next morning.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you are moving between Fazilka and Firozpur, our Firozpur office is the closest one to call. Read the full{" "}
              <A href="/working-process">step-by-step moving process</A> for what happens on the day.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Fazilka district areas we cover",
      blocks: [
        {
          kind: "table",
          caption: "Fazilka district areas and what a move there involves",
          head: ["Area", "What a move here involves"],
          rows: [
            [
              "Old town around the Ghanta Ghar",
              "The clock tower bazaar is the crowded heart of town, and barricades have been put up to ease jams. The truck waits outside and goods are carried out.",
            ],
            [
              "Gandhi Nagar, Radha Swami Colony, Gaushala Road, Madan Gopal Road",
              "Residential colonies of Fazilka town, mostly independent houses.",
            ],
            ["Abohar (31 km)", "The district's largest town and the centre of the kinnow belt. Homes, offices and Army station moves."],
            ["Jalalabad (34 km)", "The third town of the district, on the road towards Firozpur."],
            [
              "Sutlej creek villages",
              "Villages near the river, such as Kawanwali and Teja Ruhela, were cut off in the 2025 floods. We check the approach road before a monsoon move.",
            ],
            [
              "Border villages towards Sadqi",
              "Close to the international border. Tell us the village when you book, and carry your ID on the moving day.",
            ],
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "Chandigarh to Fazilka: about 310 km by road",
      intro: "The usual road runs on NH-5 through Ludhiana and Moga to Firozpur, then south-west to Fazilka.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Fazilka by road, via Firozpur",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Kharar", km: 20 },
            { name: "Ludhiana", km: 110 },
            { name: "Moga", km: 178 },
            { name: "Firozpur", km: 230, note: "Our nearest office" },
            { name: "Fazilka", km: 315 },
          ],
          footnote:
            "Approximate road distances. About 6 hours by car; a loaded truck takes most of a day. The southern road through Patiala, Bathinda and Abohar is about 338 km.",
        },
        {
          kind: "table",
          caption: "Road distances from Fazilka",
          head: ["From Fazilka to", "Approx. distance"],
          rows: [
            ["Abohar", "31 km"],
            ["Jalalabad", "34 km"],
            ["Sri Ganganagar", "55 km"],
            ["Firozpur", "85 km"],
            ["Bathinda", "90 km"],
            ["Ludhiana", "185 to 210 km"],
            ["Delhi", "410 km"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The 45 km road between Fazilka and Abohar is being widened to four lanes under Bharatmala, with new
              bypasses around both towns. Until the work is finished, expect diversions on that stretch. If you
              also own a car, our <A href="/car-transportation-services">car carrier from Fazilka and Abohar</A>{" "}
              saves you a six-hour drive and a return trip.
            </>,
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Fazilka",
      intro:
        "Almost every Fazilka move is long distance, so the price is set by the route and the volume of goods. Your written quote is built on these factors.",
      blocks: [
        plainsCostFactors(
          "Fazilka",
          "A move to Chandigarh (about 310 km) or Delhi (about 410 km) is a full day's drive, with fuel, tolls and the driver's time priced into it. Moves within the district cost much less.",
        ),
        {
          kind: "text",
          body: [
            <>
              To get a figure, <A href="/request-quote">share your Fazilka move details for a quote</A>. If you are
              moving a whole home, here is what our{" "}
              <A href="/household-shifting-services">household packing and moving service</A> includes.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move in Fazilka",
      blocks: [
        {
          kind: "climate",
          place: "Fazilka",
          station: "Sri Ganganagar",
          source: {
            label: "India Meteorological Department, climatological normals 1991 to 2020 (Sri Ganganagar)",
            href: IMD_NORMALS,
          },
          max: [19.9, 23.9, 30.1, 37.3, 41.9, 41.6, 38.9, 38.0, 36.9, 35.2, 29.5, 23.7],
          min: [5.9, 8.8, 13.5, 19.4, 24.9, 27.7, 28.2, 27.4, 24.3, 18.3, 11.5, 6.9],
          rain: [7.7, 15.3, 14.1, 11.7, 16.6, 53.5, 69.7, 54.5, 59.1, 5.0, 2.2, 2.4],
          seasons: [
            { label: "Fog", months: [12, 1] },
            { label: "Peak heat", months: [5, 6] },
            { label: "Monsoon", months: [7, 8, 9] },
          ],
          takeaway:
            "Fazilka has no IMD weather station, so these are the figures for Sri Ganganagar, about 57 km away in the same dry belt. May and June average about 42°C by day, and Abohar touched 47.1°C in June 2024. Local rain is light, about 310 mm a year, but the Sutlej can flood with rain from upstream, as it did in 2025. Winter fog can be thick enough to need headlights at 10 am. October, November, February and March are the best months.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Fazilka",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Beat the heat",
              text: "In May and June, pack and load from dawn and finish before noon. Electronics, candles, medicines and polished wood suffer in a hot truck.",
            },
            {
              title: "Kinnow season",
              text: "From December to March the Abohar belt, which grows most of Punjab's kinnow, fills the roads with fruit trucks. Plan a little more road time.",
            },
            {
              title: "Two-wheelers",
              text: (
                <>
                  A bike or scooter can travel with your goods, or on its own with our{" "}
                  <A href="/bike-transportation-services">bike shipping from Fazilka</A>.
                </>
              ),
            },
            {
              title: "Between postings",
              text: (
                <>
                  Leaving before your next home is ready? Use our{" "}
                  <A href="/warehousing-services">storage for goods in transit between postings</A>.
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
      title: "Planning your move from Fazilka",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Book about two weeks ahead, earlier if you have a fixed joining date.",
            "Send a list or photos of your goods so the truck size is right the first time.",
            "If your move is for a transfer claim, ask your office what bills it needs and tell us when you book.",
            "In the monsoon, check the road to any village near the Sutlej.",
            "In winter, allow extra time for fog on the highway.",
            "Keep ID, documents and valuables with you for the long drive.",
          ],
        },
      ],
    },
  ],

  servicesIntro: "All seven services are available in Fazilka, Abohar and Jalalabad for moves to and from anywhere in India.",

  faqTitle: "Questions about packers and movers in Fazilka",
  faqs: [
    {
      q: "How much do packers and movers charge from Fazilka to Chandigarh?",
      a: "It depends on how much you are moving. Chandigarh is about 310 km away, a full day's drive, so the price is mainly fuel, tolls, the size of the truck and the packing. Send us a list or photos of your goods and we give you a written quote.",
    },
    {
      q: "Do you have an office in Fazilka?",
      a: "No. Our nearest office is in Firozpur, 85 km away, and our head office is in Chandigarh. We plan Fazilka moves as long-distance moves, with the date fixed in advance and packing done on the day the truck arrives.",
    },
    {
      q: "How far is Fazilka from Chandigarh, and how long does the move take?",
      a: "About 310 km by road through Ludhiana, Moga and Firozpur, around six hours by car. A truck loaded in the morning usually reaches Chandigarh the same night or the next morning.",
    },
    {
      q: "Do you also move homes in Abohar and Jalalabad?",
      a: "Yes. We cover all of Fazilka district, including Abohar (31 km from Fazilka) and Jalalabad (34 km), and the villages around them. Moves within the district cost much less than moves to Chandigarh or Delhi.",
    },
    {
      q: "What is the best time to move in Fazilka?",
      a: "October to November and February to March. May and June average about 42°C by day, the Sutlej flooded creek villages in 2025, and dense winter fog slows the highways in December and January.",
    },
    {
      q: "Is there a train from Fazilka to Chandigarh for household goods?",
      a: "There is no direct train between Fazilka and Chandigarh, so household goods go by road. A closed truck from door to door is the simplest way, and a car can follow on a carrier.",
    },
  ],
};
