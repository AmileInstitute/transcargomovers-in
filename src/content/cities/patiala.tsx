import { A } from "@/components/page/Blocks";
import { IMD_NORMALS, TOWN } from "./images";
import { PATIALA_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Heavy-vehicle order: ADM Patiala under BNSS 2023 s.163, dated 06-11-2026, valid 13-11-2026 to 12-01-2027,
 *   heavy vehicles barred 8 am to 8 pm on Rajpura Chungi - old bus stand - Fountain Chowk (The Mall) - Lower Mall -
 *   Mohindra College - Sanauri Adda (patiala.nic.in announcements). Earlier rounds: Dec 2024 to Feb 2025 (The Tribune,
 *   8 Dec 2024) and Jul to Sep 2026 (district site).
 * - Route: Sector 17 to central Patiala 68.8 km via Zirakpur, Banur, Rajpura bypass and NH-7 (OSRM / OpenStreetMap).
 *   Toll plazas at Azizpur and Dharheri Jattan (The Tribune archive). Patiala to Delhi 275 km, Ludhiana 111 km,
 *   Bathinda 155 km, Ambala Cantt about 53 km (OSRM).
 * - Northern Patiala Bypass: 28.9 km, four lanes, Rs 1,255.59 crore, approved by MoRTH 17 Oct 2024 (NBM&CW, 18 Oct 2024).
 * - Old city: Qila Mubarak, Adalat Bazaar, Dharampura Bazaar, Sheranwala, Sirhindi, Sunami and Topkhana gates;
 *   Mini Secretariat on Nabha Road (Wikipedia).
 * - Urban Estate Phases 1 to 3 (PUDA); Phase 4 at Falauli on Bhadson Road (The Tribune; GMADA tender 2026).
 *   PDA-Omaxe City on Sirhind Road at Baran, 336.5 acres (omaxe.com). SST Nagar, Tripuri.
 * - PSPCL headquarters, The Mall (Punjab Dept of Power). DMW renamed Patiala Locomotive Works on 1 Feb 2022
 *   (The Tribune). Thapar Institute on Bhadson Road; Punjabi University on the Chandigarh road about 7 km out;
 *   Government Medical College and Rajindra Hospital (Wikipedia). Patiala Military Station (The Tribune, 2021).
 * - Punjab general transfers 2025: 15 Jul to 5 Aug, extended to 20 Aug (ANI, Aug 2025).
 * - Climate: IMD 1991-2020, Patiala station. Fog: IMD press release 26 Dec 2023, Patiala visibility 25 m.
 * - Photo: Wikimedia Commons, Moti_Bhag_Palace.jpg, CC BY-SA 4.0.
 */

export const patiala: CityContent = {
  slug: "/patiala",
  metaTitle: "Packers and Movers in Patiala | Local Office | Trans Cargo",
  metaDescription:
    "Packers and movers in Patiala with a local office in Bank Colony. Loading planned around the city's daytime truck ban. 1 BHK from ₹3,000. Free quote.",
  h1: "Packers and movers in Patiala",
  lead: "Trans Cargo moves homes, student rooms and offices across Patiala from its local office in Bank Colony. A 1 BHK move inside the city costs about ₹3,000 to ₹7,000 and a 2 or 3 BHK ₹6,000 to ₹14,000. Patiala is about 69 km from Chandigarh, and the city bars heavy trucks on its main roads from 8 am to 8 pm, so we plan the loading time for your street before we quote.",
  points: ["Local office in Bank Colony", "Old city, Urban Estate, Tripuri, Sirhind Road", "69 km from Chandigarh"],
  image: TOWN.patiala,
  priceRange: { low: 1500, high: 35000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Patiala: who moves, and why timing matters",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Much of Patiala works for large institutions. PSPCL, Punjab&apos;s power corporation, has its headquarters on The
              Mall. The railway&apos;s Patiala Locomotive Works, known as DMW until 2022, employs a large staff on
              its own campus. Thapar Institute, Punjabi University, the Government Medical College with Rajindra
              Hospital, and the National Institute of Sports bring in students and faculty every year, and the
              Army has a military station here.
            </>,
            <>
              That shapes the calls we get. Officers and engineers arrive on transfer, often in the state
              government&apos;s transfer window (in 2025 it ran from mid-July to 20 August). Students and
              resident doctors move rooms at the end of a semester or a posting. Families move out of the old city
              into the newer colonies on Bhadson Road and Sirhind Road. And many people simply move between
              Patiala and Chandigarh for work.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Patiala",
          items: [
            "Transfers of PSPCL, railway and state government staff",
            "Student and PG rooms near Thapar and Punjabi University",
            "Houses in the walled city around Qila Mubarak",
            "Family homes in Urban Estate, Tripuri and SST Nagar",
            "Patiala to Chandigarh, Mohali and Zirakpur",
            "Long-distance moves to Delhi, Bathinda, Ludhiana and other states",
          ],
        },
      ],
    },
    {
      id: "truck-timing",
      nav: "Truck timing",
      title: "The 8 am to 8 pm heavy-vehicle ban, and how we plan around it",
      intro:
        "The district keeps heavy trucks off the main roads by day, and that decides when your truck can load.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              The district administration issues a recurring order, under section 163 of the BNSS, that keeps
              heavy vehicles off the city&apos;s main spine between 8 am and 8 pm. The order dated 6 November 2026
              runs from 13 November 2026 to 12 January 2027 and covers the road from Rajpura Chungi to the old bus
              stand, on to Fountain Chowk along The Mall, through Lower Mall to Mohindra College, and from there to
              Sanauri Adda. Similar orders ran from December 2024 to February 2025 and again from July to
              September 2026, so expect it to be in force whenever you move.
            </>,
            <>
              Many homes in the older parts of the city can only be reached through that stretch. For them we do
              one of two things: load the truck early in the morning or after 8 pm, or use a smaller vehicle to
              carry goods out to a truck waiting outside the restricted roads. Which one suits your house is decided
              at the survey, and the plan is written into your quote.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Where in Patiala the truck plan changes",
          head: ["Your home is", "What we usually do"],
          rows: [
            [
              "On or inside the restricted roads (The Mall, Lower Mall, old bus stand, Sanauri Adda)",
              "Load before 8 am or after 8 pm, or shuttle goods out in a smaller vehicle.",
            ],
            [
              "Inside the walled city (Adalat Bazaar, Dharampura Bazaar, the gates)",
              "The truck waits at the nearest open road and goods are carried out. Allow extra time for a full house.",
            ],
            [
              "In the outer colonies (Urban Estate, Tripuri, Bhadson Road, Sirhind Road)",
              "The truck can usually come to the door during the day.",
            ],
          ],
          footnote:
            "Based on the district order of 6 November 2026. The exact roads and dates change with each order, so we check the current one before your move.",
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Patiala areas we cover",
      intro: "We work across the city and its outskirts, and out to Rajpura, Nabha, Sirhind and Sangrur.",
      blocks: [
        {
          kind: "table",
          caption: "Patiala localities and what a move there involves",
          head: ["Area", "What a move here involves"],
          rows: [
            [
              "Walled city: Qila Mubarak, Adalat Bazaar, Dharampura Bazaar",
              "Old houses on bazaar lanes inside the historic gates. Goods are carried out to the nearest road a truck can use.",
            ],
            [
              "The Mall, Lower Mall and Baradari",
              "Central Patiala, near the PSPCL headquarters. Inside the heavy-vehicle zone, so loading is timed.",
            ],
            [
              "Urban Estate Phases 1 to 3",
              "Planned PUDA sectors of plotted houses with wide roads. Phase 4 is coming up at Falauli on Bhadson Road.",
            ],
            ["Model Town and SST Nagar", "Established residential colonies close to the city centre."],
            [
              "Tripuri and Bhadson Road",
              "The side of the city around Thapar Institute, with family homes and student rooms.",
            ],
            [
              "Punjabi University and the Chandigarh road",
              "About 7 km out, on the road towards Rajpura. Hostel, staff and student moves.",
            ],
            [
              "Sirhind Road and PDA-Omaxe City",
              "Newer townships, including the 336-acre PDA-Omaxe City at Baran. Mostly first move-ins.",
            ],
            [
              "Sanaur Road, Chaura Road and the outer colonies",
              "Fast-growing colonies, some with unfinished roads. We check the approach at the survey.",
            ],
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "Chandigarh to Patiala, and Patiala to other cities",
      intro: "Most of our Patiala moves start or end in the tricity. The road runs through Zirakpur and Rajpura.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Patiala by road",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Zirakpur", km: 13 },
            { name: "Banur", km: 27, note: "Azizpur toll plaza on this road" },
            { name: "Rajpura", km: 42, note: "Bypass, then NH-7" },
            { name: "Patiala", km: 69, note: "Dharheri Jattan toll plaza before the city" },
          ],
          footnote:
            "About 69 km from Sector 17 to central Patiala. The drive takes about an hour on a clear road and up to two hours with traffic.",
        },
        {
          kind: "table",
          caption: "Road distances from Patiala for long-distance moves",
          head: ["From Patiala to", "Approx. distance"],
          rows: [
            ["Ambala Cantt", "53 km"],
            ["Ludhiana", "111 km"],
            ["Bathinda", "155 km"],
            ["Delhi", "275 km"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              In October 2024 the road ministry approved a 28.9 km, four-lane Northern Patiala Bypass that will
              close the ring road around the city. Until it opens, trucks heading north and east still pass close to
              the centre, which is one more reason the loading time matters. Moving directly from the tricity? Read our{" "}
              <A href="/packers-and-movers-chandigarh-to-patiala">
                Chandigarh to Patiala packers and movers route and charges guide
              </A>
              , or see our <A href="/household-shifting-services">full-home packing and shifting service</A>. If your
              move stops halfway along NH-7 around Chitkara or Banur, see{" "}
              <A href="/packers-and-movers-chandigarh-to-banur">Chandigarh to Banur packers and movers</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Patiala",
      intro: "Local prices inside Patiala, plus the usual range for a home moving to another city in Punjab.",
      blocks: [
        priceBlock("Patiala", PATIALA_PRICES),
        {
          kind: "text",
          body: [
            <>
              Two things move a Patiala quote more than anything else: whether goods have to be carried out of a
              lane in the old city, and whether the truck has to load at night because of the heavy-vehicle order.
              Both are checked at the free survey. Moving out of state? Read{" "}
              <A href="/working-process">how a move runs from survey to delivery</A>, then{" "}
              <A href="/request-quote">ask for a written Patiala quote</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move in Patiala",
      blocks: [
        {
          kind: "climate",
          place: "Patiala",
          station: "Patiala",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Patiala)", href: IMD_NORMALS },
          max: [18.7, 22.5, 28.0, 35.2, 39.3, 38.3, 34.4, 33.4, 33.1, 32.6, 27.7, 21.2],
          min: [6.7, 9.5, 14.1, 19.3, 24.2, 26.5, 27.0, 26.3, 24.3, 18.2, 11.9, 7.8],
          rain: [26.3, 31.9, 35.7, 20.6, 28.5, 111.6, 225.8, 204.5, 158.9, 13.1, 5.7, 12.9],
          seasons: [
            { label: "Fog", months: [12, 1] },
            { label: "Peak heat", months: [5, 6] },
            { label: "Monsoon", months: [7, 8, 9] },
          ],
          takeaway:
            "May averages over 39°C by day, so summer loading starts at dawn. July and August bring about 430 mm of rain between them, so goods are wrapped for the wet. In late December and January dense fog can cut visibility on the highway to a few metres (IMD recorded 25 m at Patiala on 26 December 2023), which slows early starts. October, November, February and March are the easiest months.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Patiala",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Transfer moves",
              text: "If your department reimburses the move, ask what bills and receipts the claim needs and tell us when you book, so the paperwork matches from the start.",
            },
            {
              title: "Student rooms",
              text: (
                <>
                  A hostel or PG room near Thapar or Punjabi University fits in a small vehicle. Going home with a
                  scooter as well? Send it with our <A href="/bike-transportation-services">two-wheeler transport from Patiala</A>.
                </>
              ),
            },
            {
              title: "Paddy season traffic",
              text: "In October and November paddy arrives at the grain markets around Patiala and Sanaur, and the roads near them slow down. We avoid those routes in the busy hours.",
            },
            {
              title: "Gap between homes",
              text: (
                <>
                  New flat on Sirhind Road not ready yet? Keep your goods in{" "}
                  <A href="/warehousing-services">secure storage near Chandigarh between moves</A>.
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
      title: "Planning your move in Patiala",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us your exact address, so we can check it against the current heavy-vehicle order.",
            "Ask your office what the transfer claim needs before the move, not after.",
            "Mention if your lane is too narrow for a truck. Old-city houses need more carrying time.",
            "Book society lift slots in new townships in advance.",
            "In May and June, plan for loading at dawn. In December and January, allow for fog delays on the road.",
            "Keep ID, documents, jewellery and cash with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a move inside Patiala, and about two weeks ahead for a move to another state. In the transfer season, book as soon as your order comes.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Patiala, run from our local office in Bank Colony.",

  faqTitle: "Questions about packers and movers in Patiala",
  faqs: [
    {
      q: "How much do packers and movers charge in Patiala?",
      a: "Inside Patiala, room shifting costs about ₹1,500 to ₹4,000, a 1 BHK ₹3,000 to ₹7,000 and a 2 or 3 BHK ₹6,000 to ₹14,000. A home moving to another city in Punjab costs about ₹8,000 to ₹20,000. Office shifting runs ₹10,000 to ₹35,000 by size.",
    },
    {
      q: "Can trucks enter Patiala city during the day?",
      a: "Not on the main spine. A district order bars heavy vehicles from 8 am to 8 pm on the road from Rajpura Chungi through the old bus stand, The Mall and Lower Mall to Sanauri Adda. The current order runs to 12 January 2027. We load early, late, or shuttle goods in a smaller vehicle.",
    },
    {
      q: "How far is Patiala from Chandigarh, and how long does the move take?",
      a: "About 69 km by road through Zirakpur, Banur and Rajpura. The drive takes one to two hours, so most Patiala to Chandigarh moves are packed, loaded and delivered on the same day.",
    },
    {
      q: "Can you move a house in the old walled city?",
      a: "Yes. Around Qila Mubarak, Adalat Bazaar and the old gates the lanes are too narrow for a truck, so it parks at the nearest open road and the team carries goods out. We check the route at the survey and include the extra time in the quote.",
    },
    {
      q: "What is the best time of year to move in Patiala?",
      a: "October to November and February to March. May averages over 39°C by day, July and August bring about 430 mm of rain, and dense fog in late December and January can slow highway driving.",
    },
    {
      q: "Do you shift student rooms near Thapar and Punjabi University?",
      a: "Yes. Hostel and PG rooms are moved in a small vehicle, usually in a few hours. Room shifting inside Patiala costs about ₹1,500 to ₹4,000, and a bike or scooter can be sent to your home city with the rest of your things.",
    },
  ],
};
