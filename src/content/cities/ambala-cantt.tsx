import { A } from "@/components/page/Blocks";
import { IMD_NORMALS, TOWN } from "./images";
import { plainsCostFactors } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Ambala Cantonment established 1843; about 8,100 acres (IANS 2019); civil areas under Municipal Council
 *   Ambala Sadar (The Tribune). City and Cantt about 8 km apart (Wikipedia, Ambala).
 * - II Corps (Kharga Corps) HQ at Ambala since January 1985 (Wikipedia). No. 17 Squadron "Golden Arrows"
 *   re-formed at Air Force Station Ambala in 2019, Rafale inducted 10 Sep 2020 (Wikipedia).
 * - Ambala railway division of Northern Railway, formed 1 Jul 1987, HQ at Ambala (Wikipedia).
 * - Scientific instruments industry, "City of Scientific Instruments"; 2023 floods cost makers about Rs 300 crore
 *   (Outlook, Jul 2023).
 * - Localities: Mahesh Nagar, Preet Nagar, Prabhu Prem Puram, New Aman Nagar, New Tagore Garden (The Tribune flood
 *   reports); Kabir Nagar, Ram Bagh Road (2002 voter list); HSVP Sector 34 and new Sectors 27, 28, 36, 40, 40-A,
 *   41-A, 42 (Construction World); HSVP Sectors 8, 9, 10 and Baldev Nagar in Ambala City (HSVP notices).
 * - Floods: Tangri entered New Aman Nagar and Prabhu Prem Puram on 22 Jul 2023 (The Tribune); Tangri crossed
 *   38,000 cusecs against a 15,400 danger mark and entered Cantt riverbed colonies (The Tribune, 30 Aug 2025).
 * - Route: Ambala-Chandigarh Expressway, 35 km, four lanes, NH-152, open since Dec 2009 (Wikipedia); Dappar toll
 *   plaza (The Tribune). Chandigarh to Ambala Cantt 45 to 47 km by road (cab and bus operators).
 *   Mohali-Ambala greenfield expressway, six lanes, 61.23 km; Ambala-side section reported likely to open
 *   15 Dec 2026 (Business Today, 27 Oct 2026). Ambala to Delhi about 200 km, Ludhiana about 110 km,
 *   Dehradun about 150 km.
 * - Transfer allowance: 7th CPC, DoE OM 19030/1/2017-E.IV (Jul 2017): personal effects by pay level, road rate
 *   per km, rates rise 25% when DA rises by 50%, receipts required; CTG 80% of basic pay. Railway Board RBE 51/2024
 *   (5 Jun 2024): road rates Rs 63, 31 and 19 per km. Claims within 60 days (DoE OM 13 Mar 2018).
 * - Climate: IMD 1991-2020, Ambala station. Fog: Ambala visibility 400 m in first fog of Dec 2025 (The Tribune).
 * - Photo: Wikimedia Commons, Ambala_Cantonment_railway_station.jpg, CC BY-SA 4.0, cropped.
 */

export const ambalaCantt: CityContent = {
  slug: "/ambala-cantt",
  metaTitle: "Packers and Movers in Ambala Cantt and City | Trans Cargo",
  metaDescription:
    "Packers and movers in Ambala Cantt and City for Army, Air Force and railway postings. Transfer claim guide, flood timing, 47 km from Chandigarh.",
  h1: "Packers and movers in Ambala Cantt",
  lead: "Trans Cargo moves homes and offices in Ambala Cantt and Ambala City, about 47 km from Chandigarh on the Ambala expressway. Room shifting starts at about ₹1,500, and a full home moving to another city usually costs ₹9,000 to ₹22,000 or more, depending on distance and volume. Many moves here are postings, so this page also explains what the central transfer allowance covers and what paperwork a claim needs.",
  points: ["Army, Air Force and railway postings", "Ambala Cantt and Ambala City", "47 km from Chandigarh"],
  image: TOWN.ambalaCantt,
  priceRange: { low: 1500, high: 22000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Ambala: two towns, and a lot of postings",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Ambala is really two towns about 8 km apart. Ambala Cantt grew around a cantonment set up in 1843 that
              still covers about 8,100 acres, with the railway junction and the GT Road running through it. Ambala
              City, to the north, is the older market town, with the newer HSVP sectors on its edges.
            </>,
            <>
              The cantonment explains most of our calls. II Corps, the Kharga Corps, has had its headquarters here
              since 1985, and Air Force Station Ambala is home to the Rafale squadron. Ambala is also the
              headquarters of a Northern Railway division. So families arrive and leave on posting orders all year,
              often at short notice, and many of them have moved a dozen times before. The date is set by the posting order, and the bill often has to support a transfer claim.
            </>,
            <>
              Ambala is also known as the city of scientific instruments, with more than a thousand small makers of lab
              glassware, microscopes and teaching equipment. When one of those units moves, its glassware and instruments need the kind of packing a laboratory gets.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Ambala",
          items: [
            "Army and Air Force families on posting",
            "Railway staff joining or leaving the Ambala division",
            "Homes moving between Ambala City and Ambala Cantt",
            "Ambala to Chandigarh, Mohali, Panchkula and Zirakpur",
            "Instrument workshops, stock and offices",
            "Long-distance moves to Delhi, Dehradun, Jammu and other postings",
          ],
        },
      ],
    },
    {
      id: "transfer-claim",
      nav: "Transfer claims",
      title: "Moving on a posting: what the transfer allowance covers",
      intro:
        "For central government staff, the 7th Pay Commission rules decide how much of a move is reimbursed. Here is the short version, so you can plan the move around your entitlement.",
      blocks: [
        {
          kind: "table",
          caption: "Personal effects on transfer, central government (7th CPC)",
          head: ["Pay level", "By rail (weight)", "By road (rate per km)"],
          rows: [
            ["Level 12 and above", "6,000 kg, or one double container", "₹63 per km"],
            ["Level 6 to 11", "6,000 kg, or one single container", "₹63 per km"],
            ["Level 5", "3,000 kg", "₹31 per km"],
            ["Level 4 and below", "1,500 kg", "₹19 per km"],
          ],
          footnote:
            "Road rates were ₹50, ₹25 and ₹15 per km in 2017 and rise by 25% each time DA rises by 50%. The figures shown are the Railway Board's revision of June 2024 (RBE 51/2024). Armed forces personnel should check the current rates with their unit or PCDA.",
        },
        {
          kind: "text",
          body: [
            <>
              The road allowance is calculated from the distance travelled. That matters at Ambala, where many postings are short hops. At ₹63 a km, a 47 km move from Chandigarh earns about ₹3,000, while a 200 km move from
              Delhi earns about ₹12,600. On top of that comes the Composite Transfer Grant, 80% of your last basic
              pay, when your station changes by 20 km or more. Officers at Level 6 and above may also move one car
              or one two-wheeler; Level 5 and below one two-wheeler. We can ship it with our{" "}
              <A href="/car-transportation-services">car carrier service for officers on posting</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Paperwork to settle before the move",
          items: [
            "Check with your office which receipts the claim needs. The rules ask for actual receipts or vouchers.",
            "Tell us when you book that the move is for a transfer claim, so the bill carries what your office asks for.",
            "Keep the consignment note and the final bill together with your posting order.",
            "File the claim in time. Central rules give 60 days for personal effects and conveyance.",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Ambala areas we cover",
      intro: "We cover all of Ambala Cantt, Ambala City and the roads between them, and we move families on to Kurukshetra, Yamunanagar, Karnal and Panipat.",
      blocks: [
        {
          kind: "table",
          caption: "Ambala localities and what a move there involves",
          head: ["Area", "What a move here involves"],
          rows: [
            [
              "Military station and Air Force station",
              "Entry and vehicle timings are set by the station. We follow the gate procedure your unit gives us and bring the IDs it asks for.",
            ],
            [
              "Mahesh Nagar, Preet Nagar, Kabir Nagar, Ram Bagh Road",
              "Established civil colonies of Ambala Cantt, close to the station and Sadar area.",
            ],
            [
              "New Aman Nagar, Prabhu Prem Puram, New Tagore Garden",
              "Colonies near the Tangri river bed. Water entered homes here in July 2023 and August 2025, so monsoon dates need care.",
            ],
            [
              "HSVP Sector 34 and the new Cantt sectors",
              "Planned sectors with plotted houses. New Sectors 27, 28, 36, 40 and 42 bring first move-ins.",
            ],
            ["Ambala City: HSVP Sectors 8, 9 and 10", "Planned sectors with wide roads, where a truck can reach the door."],
            ["Baldev Nagar and the old city", "Older, denser streets. Goods may be carried to a truck parked on the main road."],
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Ambala",
      intro: "Ambala is reached on the four-lane Ambala–Chandigarh Expressway (NH-152), through Zirakpur and Dera Bassi.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Ambala Cantt by road",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Zirakpur", km: 12, note: "Start of the Ambala expressway" },
            { name: "Dera Bassi", km: 22 },
            { name: "Ambala Cantt", km: 47, note: "Dappar toll plaza on the way" },
          ],
          footnote: "About 45 to 47 km, roughly an hour's drive outside rush hour. Ambala City is about 8 km further.",
        },
        {
          kind: "text",
          body: [
            <>
              The expressway opened in 2009 and carries heavy traffic at the Zirakpur end, so we avoid the morning
              and evening peaks there. A second road is coming: a six-lane, 61 km greenfield expressway from Ambala
              to Mohali that bypasses Zirakpur and Dera Bassi. Its Ambala-side section was reported in October 2026
              to be likely to open in mid-December 2026. Once it does, moves between Ambala and Mohali should get
              noticeably quicker. Moving into Ambala City rather than the Cantt? See our{" "}
              <A href="/packers-and-movers-chandigarh-to-ambala-city">
                Chandigarh to Ambala City packers and movers charges
              </A>{" "}
              for 1, 2 and 3 BHK rates on this route.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Road distances from Ambala for long-distance moves",
          head: ["From Ambala to", "Approx. distance"],
          rows: [
            ["Patiala", "53 km"],
            ["Ludhiana", "110 km"],
            ["Dehradun", "150 km"],
            ["Delhi", "200 km"],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Ambala Cantt",
      intro:
        "Room shifting starts at about ₹1,500. A full home moving to another city usually costs ₹9,000 to ₹22,000 or more. Every other move is quoted after a survey, based on the factors below.",
      blocks: [
        plainsCostFactors(
          "Ambala Cantt",
          "A move between Ambala City and Cantt costs far less than one to Chandigarh (47 km) or Delhi (200 km). Long postings are priced per route.",
        ),
        {
          kind: "text",
          body: [
            <>
              Moving an instrument workshop or a lab? Glassware, optics and calibrated equipment are packed piece
              by piece, with crates for the heavy items, under our{" "}
              <A href="/office-shifting-services">commercial and workshop relocation service</A>. For a home,{" "}
              <A href="/request-quote">book a free survey in Ambala</A> and get a written quote before you decide.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move in Ambala",
      blocks: [
        {
          kind: "climate",
          place: "Ambala",
          station: "Ambala",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Ambala)", href: IMD_NORMALS },
          max: [18.1, 22.5, 27.7, 35.1, 38.4, 37.9, 34.5, 33.5, 33.1, 31.7, 26.9, 21.0],
          min: [6.7, 9.6, 14.3, 19.6, 23.8, 25.5, 25.7, 25.1, 23.3, 17.8, 11.8, 7.5],
          rain: [30.7, 35.9, 29.4, 20.1, 35.3, 111.4, 257.0, 228.0, 136.5, 14.3, 6.5, 15.4],
          seasons: [
            { label: "Fog", months: [12, 1] },
            { label: "Peak heat", months: [5, 6] },
            { label: "Monsoon", months: [7, 8, 9] },
          ],
          takeaway:
            "Ambala gets about 920 mm of rain a year, and July and August alone bring 485 mm of it. That is also when the Tangri floods its riverside colonies. May and June average 38°C by day. Winter fog slows the highway in December and January. October, November and March are the easiest months to move.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Ambala",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Tangri-side colonies",
              text: "If your new or old home is near the Tangri river bed, avoid moving in late July and August if you can, and keep a spare day in the plan if you can't.",
            },
            {
              title: "Short-notice postings",
              text: "Send us the posting order date as soon as you have it. A move within Haryana or Punjab can often be planned within a few days.",
            },
            {
              title: "Between quarters",
              text: (
                <>
                  Waiting for government accommodation? Keep your goods in{" "}
                  <A href="/warehousing-services">storage until your quarter is allotted</A>.
                </>
              ),
            },
            {
              title: "Bikes on posting",
              text: (
                <>
                  A two-wheeler can travel with your household goods, or separately with{" "}
                  <A href="/bike-transportation-services">bike transport from Ambala</A>.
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
      title: "Planning your move in Ambala",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Share your posting date and the address at both ends.",
            "Ask your unit or office what the transfer claim needs, and tell us before the move.",
            "For a military or Air Force station, get the gate and vehicle permissions arranged in advance.",
            "Moving near the Tangri in the monsoon? Keep a spare day.",
            "In May and June, plan for loading early in the morning.",
            "Keep ID, documents, medals and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a move inside Ambala or to the tricity, and about two weeks ahead for a long-distance posting.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Ambala Cantt, Ambala City and the villages around them.",

  faqTitle: "Questions about packers and movers in Ambala Cantt",
  faqs: [
    {
      q: "How much do packers and movers charge in Ambala Cantt?",
      a: "Room shifting starts at about ₹1,500. A full home moving from Ambala to another city usually costs ₹9,000 to ₹22,000 or more, depending on distance and volume. Moves inside Ambala and office moves are quoted after a free survey.",
    },
    {
      q: "How much does the government pay for moving household goods on transfer?",
      a: "For central government staff moving by road, the 7th CPC rate after the 2024 revision is about ₹63 per km at Level 6 and above (₹62.50 in some departments), ₹31 at Level 5 and ₹19 at Level 4 and below, plus a Composite Transfer Grant of 80% of basic pay. Armed forces should check current rates with their unit.",
    },
    {
      q: "What bills do I need for my transfer claim?",
      a: "The central rules ask for actual receipts or vouchers, and the claim has to be filed within 60 days. Ask your office exactly which documents it wants, and tell us when you book, so your bill and consignment note carry what the claim needs.",
    },
    {
      q: "How far is Ambala Cantt from Chandigarh?",
      a: "About 45 to 47 km on the Ambala–Chandigarh Expressway through Zirakpur and Dera Bassi, roughly an hour's drive. Ambala City is about 8 km beyond the Cantt. A local move between the two is usually done in a day.",
    },
    {
      q: "When is the best time to move in Ambala?",
      a: "October, November and March. July and August bring about 485 mm of rain, and the Tangri has flooded riverside colonies in Ambala Cantt in 2023 and 2025. May and June average 38°C by day, and fog slows the highway in December and January.",
    },
    {
      q: "Can you move my car along with the household goods?",
      a: "Yes. A car goes on a separate carrier and a two-wheeler can travel with the household goods. Under the central rules, Level 6 and above may move one car or one two-wheeler on transfer, and Level 5 and below one two-wheeler.",
    },
  ],
};
