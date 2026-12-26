import { A } from "@/components/page/Blocks";
import { TOWN } from "./images";
import { plainsCostFactors } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Firozpur Cantonment: separate Class I cantonment about 3 km south of the city; Mall Road; district courts and
 *   Commissioner's office in the Cantt (Wikipedia, Firozpur Cantonment). PIN 152001 Cantt, 152002 City
 *   (ferozepur.nic.in public utilities). Old-city mohallas: Mohalla Sodhian, Basti Shekhan, Moti Bazar (Wikipedia).
 *   Spelling: Punjab government uses Firozpur; district site, Army and press often use Ferozepur.
 * - HQ 7 Infantry Division ("Golden Arrow") at Ferozepur Cantt (Babushahi, Jul 2025; Wikipedia).
 * - BSF Ferozepur Sector under Punjab Frontier (The Tribune).
 * - Firozpur railway division, DRM office on Station Road, Firozpur Cantt; reorganised in 2025 when the new Jammu
 *   division was carved out (Wikipedia; ThePrint).
 * - Shaheed Bhagat Singh State University on Ferozepur-Moga Road, about 4 km from the city (SBSSU).
 * - PGI satellite centre, 100 beds: foundation stone Feb 2024, not operational as of Jun 2026 (newkerala; Medical Dialogues).
 * - Hussainiwala about 11 km from the city (ferozepur.nic.in).
 * - Floods: Sutlej flooded about 50 border villages in Jul-Aug 2023 (The Tribune); about 64 villages and 15,000 acres
 *   from mid-Aug to Oct 2025 (The Tribune). Reports describe riverine villages, not the city or Cantt.
 * - Heat: 46.9°C in May 2022 (Hindustan Times); 44.3°C on 17 Jun 2024 (Business Standard).
 * - Route: NH-5 via Kharar, Morinda, Ludhiana, Jagraon, Moga; about 223 to 233 km, 4 to 4.5 hours by car (Wikipedia NH-5;
 *   cab operators). Ghulal toll plaza (Kharar-Ludhiana). Firozpur to Ludhiana 125 to 128 km, Amritsar about 110 to
 *   125 km, Delhi about 400 km.
 * - Transfer claims: personal effects and conveyance claims within 60 days (DoE OM 19030/1/2017-E.IV, 13 Mar 2018).
 * - No IMD 1991-2020 normals found for Firozpur, so no climate chart on this page.
 * - Photo: Wikimedia Commons, Hussainiwala_National_Martyrs_Memorial,_Ferozepur.jpg, CC BY-SA 4.0.
 */

export const firozpur: CityContent = {
  slug: "/firozpur",
  metaTitle: "Packers and Movers in Firozpur (Ferozepur) | Trans Cargo",
  metaDescription:
    "Packers and movers in Firozpur with a local office in Gobind Nagri, Cantt. Army, BSF and railway transfers, 230 km from Chandigarh. Free quote.",
  h1: "Packers and movers in Firozpur",
  lead: "Trans Cargo moves homes and offices in Firozpur City and Firozpur Cantonment from its local office in Gobind Nagri, Cantt. Many Firozpur moves are transfers: Army families at the Golden Arrow Division, BSF staff on the border and railway staff of the Firozpur division. Firozpur (also spelt Ferozepur) is about 230 km from Chandigarh, so a tricity move is loaded in the morning and usually delivered the same night or the next morning.",
  points: ["Local office in Gobind Nagri, Cantt", "Army, BSF and railway transfers", "230 km from Chandigarh"],
  image: TOWN.firozpur,

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Firozpur (Ferozepur): most moves are postings",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Firozpur sits on the Sutlej, about 11 km from the Hussainiwala border. It is a small city, and many of the people living in it were posted here. The cantonment is the
              headquarters of the Army&apos;s 7 Infantry Division, the Golden Arrow Division. The BSF guards the
              border through its Ferozepur sector. And the city is the headquarters of a Northern Railway division,
              which was reorganised in 2025 when the new Jammu division was carved out of it, so many railway
              families are on the move between Firozpur and Jammu.
            </>,
            <>
              Add the staff and students of Shaheed Bhagat Singh State University on Moga Road, district officers,
              bank and court staff, and families leaving for Ludhiana, Chandigarh or abroad, and you get a town
              where moving is routine. Most moves here are long, so the packing has to survive a full day on the highway, and a transfer move needs bills that suit the claim.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Firozpur",
          items: [
            "Army families moving into or out of Firozpur Cantt",
            "BSF personnel posted to the border sector",
            "Railway staff of the Firozpur division, including moves to and from Jammu",
            "Homes moving between Firozpur City and the Cantt",
            "Firozpur to Chandigarh, Mohali, Ludhiana and Amritsar",
            "Long-distance moves to Delhi and other states",
          ],
        },
      ],
    },
    {
      id: "city-cantt",
      nav: "City and Cantt",
      title: "Firozpur City or Firozpur Cantt: which one are you moving to?",
      intro:
        "They are two separate towns about 3 km apart, with different PIN codes, and people often mix them up when booking a move.",
      blocks: [
        {
          kind: "table",
          caption: "Firozpur City and Firozpur Cantt compared",
          head: ["Detail", "Firozpur Cantt", "Firozpur City"],
          rows: [
            ["PIN code", "152001", "152002"],
            ["Run by", "Cantonment Board, under the Ministry of Defence", "The city's civil municipal body"],
            [
              "What is there",
              "Army division HQ, district courts, Commissioner's office, railway DRM office, Mall Road, Sadar Bazar",
              "The old walled city and its mohallas, bazaars, newer colonies on the roads out of town",
            ],
            [
              "What a move involves",
              "Wider roads. Military areas follow the station's own entry rules.",
              "Narrow lanes in the old city, where goods are often carried to a truck on the main road.",
            ],
          ],
          footnote: "Give us the full address with PIN code when you ask for a quote, so the survey goes to the right place.",
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Firozpur areas we cover",
      intro: "We cover the whole of Firozpur City and Cantt, the villages around them, and nearby towns in the district.",
      blocks: [
        {
          kind: "table",
          caption: "Firozpur localities and what a move there involves",
          head: ["Area", "What a move here involves"],
          rows: [
            [
              "Gobind Nagri and Burt Road, Cantt",
              "Where our local office is. Family homes close to the cantonment and Sadar Bazar.",
            ],
            ["Mall Road and Station Road, Cantt", "Courts, offices and the railway DRM office. Staff homes and office moves."],
            [
              "Military area",
              "Entry and vehicle timings are set by the station. We follow the procedure your unit gives us.",
            ],
            [
              "Old city: Mohalla Sodhian, Basti Shekhan, Moti Bazar",
              "Old houses on narrow lanes inside the city. The truck waits on the nearest open road.",
            ],
            ["Basti Tankanwali and Model Town", "Residential colonies of the city, with a mix of houses and floors."],
            ["Moga Road", "The university side of town, with student rooms and staff homes."],
            [
              "Villages towards Hussainiwala and the Sutlej",
              "Riverine villages flooded in 2023 and 2025. We check road access before booking a monsoon move.",
            ],
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "Chandigarh to Firozpur: a long day on NH-5",
      intro: "Firozpur is reached on NH-5 through Kharar, Ludhiana and Moga.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Firozpur by road",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Kharar", km: 20, note: "Ghulal toll plaza on the stretch to Ludhiana" },
            { name: "Ludhiana", km: 110 },
            { name: "Moga", km: 178, note: "Via Jagraon" },
            { name: "Firozpur", km: 230 },
          ],
          footnote:
            "Approximate road distances. A car takes about 4 to 4.5 hours; a loaded truck takes longer.",
        },
        {
          kind: "text",
          body: [
            <>
              At 230 km, a Firozpur move works best with an early start. We pack the day before or at dawn, load
              in the morning and drive through the day, so the goods usually reach you the same night or early the
              next morning. We plan the timing around fog
              in winter, when visibility on Punjab highways can drop to a few metres, and around the heat of May
              and June.
            </>,
            <>
              For a car, a carrier is often safer and cheaper than driving it yourself and coming back by bus. See{" "}
              <A href="/car-transportation-services">car shipping between Firozpur and the tricity</A>.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Road distances from Firozpur for long-distance moves",
          head: ["From Firozpur to", "Approx. distance"],
          rows: [
            ["Fazilka", "85 km"],
            ["Amritsar", "110 to 125 km"],
            ["Ludhiana", "125 km"],
            ["Delhi", "400 km"],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Firozpur",
      intro:
        "We do not publish a fixed Firozpur price list, because most moves here are long distance and the price is set by the route and volume. These are the factors your written quote is built on.",
      blocks: [
        plainsCostFactors(
          "Firozpur",
          "Moves between City and Cantt are short. A move to Chandigarh (230 km) or Delhi (400 km) costs more for fuel, tolls and the driver's time, so it is priced per route.",
        ),
        {
          kind: "text",
          body: [
            <>
              For a quote, call our Firozpur office or{" "}
              <A href="/request-quote">send your Firozpur move details online</A>. For a full family move, see what
              is included in our <A href="/household-shifting-services">complete house shifting service</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "season",
      nav: "Best time",
      title: "When to move in Firozpur",
      intro:
        "Firozpur sits in Punjab's hot south-west, and its seasons decide how a move is planned more than in the tricity.",
      blocks: [
        {
          kind: "table",
          caption: "Firozpur through the year, for a move",
          head: ["Months", "What to expect", "How we plan"],
          rows: [
            [
              "May and June",
              "Very hot. Firozpur reached 46.9°C in May 2022 and 44.3°C in June 2024.",
              "Load at dawn, keep electronics and wax-polished furniture out of the midday sun.",
            ],
            [
              "July to September",
              "Monsoon. The Sutlej flooded about 50 border villages in 2023 and about 64 in 2025, from August into October.",
              "Waterproof wrapping, and a road check for any village near the river.",
            ],
            [
              "October and November",
              "Dry and pleasant, but busy with paddy harvest traffic.",
              "The easiest months for a long-distance move.",
            ],
            [
              "December and January",
              "Dense fog on the highways, often in the early morning.",
              "Later starts and a spare half day for the drive to Chandigarh.",
            ],
            ["February and March", "Mild and dry.", "A good time to move."],
          ],
          footnote: "Flood reports in 2023 and 2025 describe riverine villages near the border, not Firozpur City or the Cantt.",
        },
      ],
    },
    {
      id: "transfers",
      nav: "Transfer moves",
      title: "Moving on a transfer: get the claim right first",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Families leaving Firozpur on a transfer can usually claim the cost of the move, so the paperwork matters.
              Under the central rules the road allowance is paid per kilometre by pay level, so a long move such as
              Firozpur to Delhi earns far more than a short one, and the claim needs actual receipts. The deadline
              is short too: 60 days for personal effects and conveyance.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Before a transfer move from Firozpur",
          items: [
            "Ask your unit, division or office which documents the claim needs.",
            "Tell us when you book that the move is for a transfer claim.",
            "Keep the posting order, final bill and consignment note together.",
            "If you are moving a car or bike, check your entitlement for it first.",
            "Note the 60-day limit for filing and diarise it.",
          ],
        },
        {
          kind: "note",
          title: "Waiting for quarters?",
          body: (
            <>
              If you have to vacate before your next accommodation is ready, store your goods with our{" "}
              <A href="/warehousing-services">storage service for families between postings</A>.
            </>
          ),
        },
      ],
    },
    {
      id: "plan",
      nav: "Planning",
      title: "Planning your move in Firozpur",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Give us the full address and PIN code: 152001 for the Cantt, 152002 for the City.",
            "For a military area, arrange gate and vehicle permission in advance.",
            "Mention if the lane is too narrow for a truck.",
            "In summer, plan loading for dawn. In winter, allow for fog on the road.",
            "In the monsoon, check the road to any village near the Sutlej before the moving day.",
            "Keep ID, documents and valuables with you for the long drive.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a move inside Firozpur, and about two weeks ahead for a move to Chandigarh or another state.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Firozpur City and Cantt, run from our local office in Gobind Nagri.",

  faqTitle: "Questions about packers and movers in Firozpur",
  faqs: [
    {
      q: "How much do packers and movers charge in Firozpur?",
      a: "It depends on the volume of goods and the route. A move between Firozpur City and the Cantt costs far less than one to Chandigarh (about 230 km) or Delhi (about 400 km). Our Firozpur office gives a free written quote after a survey.",
    },
    {
      q: "Is Firozpur the same as Ferozepur?",
      a: "Yes. Firozpur is the spelling the Punjab government uses, and Ferozepur is used by the district administration, the Army and many newspapers. Both mean the same city. Firozpur Cantt has the PIN code 152001 and Firozpur City 152002.",
    },
    {
      q: "How long does a move from Firozpur to Chandigarh take?",
      a: "The road distance is about 230 km on NH-5 through Moga and Ludhiana, around 4 to 4.5 hours by car. A truck loaded in the morning usually delivers the same night or early the next morning.",
    },
    {
      q: "Do you move Army and BSF families in Firozpur Cantt?",
      a: "Yes. Many of our Firozpur moves are postings. We follow the entry procedure your unit gives us for military areas, and we can move a car or bike with the household. Tell us when you book if the move is for a transfer claim.",
    },
    {
      q: "What is the best time to move in Firozpur?",
      a: "October to November and February to March. May and June can pass 45°C, the monsoon from July to September has flooded villages along the Sutlej, and dense fog slows the highways in December and January.",
    },
    {
      q: "How long do I have to file a transfer claim for my household goods?",
      a: "Under the central government rules, claims for moving personal effects and a conveyance must be filed within 60 days. The claim needs actual receipts, so ask your office what it requires before the move and keep the bill and consignment note safe.",
    },
  ],
};
