import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "@/content/types";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";

/*
 * Primary keyword: "packers and movers Chandigarh to Ambala City" (title, H1, lead, first H2, FAQ).
 * Semantic set used in the copy: packers and movers in Chandigarh / Chandigarh packers and movers,
 * Chandigarh to Ambala City shifting charges, house shifting from Chandigarh to Ambala City,
 * 1 BHK shifting in Chandigarh, 1 BHK flat shifting, 2 BHK shifting, 3 BHK, car and bike transport
 * Chandigarh to Ambala, Ambala City to Chandigarh.
 *
 * Sources (checked 2026-12-16):
 * - Twin cities: Ambala City and Ambala Cantonment are about 8 km apart; Ambala is about 47 km south of
 *   Chandigarh, between the Ghaggar (north) and the Tangri (south); GT Road / NH-44 (Wikipedia, "Ambala").
 *   Cab and bus operators give 42 to 47 km Chandigarh-Ambala, 1 to 1.5 h, via Zirakpur, Dera Bassi and Lalru
 *   (Zingbus, FlixBus, EaseMyTrip, inDrive). The page says "about 50 km" (45 to 55 km by pickup and drop point).
 * - Ambala-Chandigarh Expressway: 35 km, four lanes, on NH-152, built by GMR on BOT, operational since
 *   December 2009 (Wikipedia, "Ambala-Chandigarh Expressway").
 * - Dappar toll plaza, rates from 1 Sep 2023: car Rs 50, LCV / mini bus Rs 90, truck / bus Rs 175,
 *   multi-axle Rs 280 single journey; concession ends 17 Jul 2027, then the fee falls by 40%
 *   (The Tribune, "Toll up, Ambala expressway travel to cost more", 28 Aug 2023). Linked below.
 * - Mohali-Ambala greenfield expressway: six lanes, 61.23 km, Rs 3,166.96 crore; the first 30 km, from the
 *   Ambala side to IT City Chowk, "likely" to open on 15 Dec 2026 (not an official NHAI date); estimated
 *   saving 40-50 min by bypassing Zirakpur and Dera Bassi (Business Today, 26-27 Oct 2026).
 * - July 2023 floods: Ambala police restored heavy-vehicle traffic on the Chandigarh-Ambala highway via Dera
 *   Bassi and advised light vehicles to use Ambala - Baldev Nagar underpass - Panjokhra Sahib - Jatwar -
 *   Barwala - Panchkula (The Tribune, 11 Jul 2023).
 * - Ambala City localities: HSVP Sectors 8, 9, 10 and Baldev Nagar (HSVP notices, as cited on /ambala-cantt).
 *   Wholesale cloth market (Wikipedia, "Ambala").
 * - Climate: IMD normals 1991-2020, Ambala station: Jul 257 mm, Aug 228 mm, Oct 14.3 mm, Nov 6.5 mm,
 *   May 38.4 °C, Jun 37.9 °C (as on /ambala-cantt).
 * - E-way bill: used personal and household effects are exempt, CGST Rule 138(14), Annexure item 7 (CBIC). Linked below.
 * - Re-registration: Motor Vehicles Act, 1988, Section 47 (12 months in another state). Ambala RTO code HR-01.
 *
 * PRICES: indicative, set between the site's published local tricity rates (PRICING in src/lib/site.ts) and
 * its own intercity figures (/ambala-cantt: full home to another city Rs 9,000-22,000+; /patiala: Rs 8,000-20,000
 * to Chandigarh). The live site never published a Chandigarh-Ambala City table. CONFIRM WITH THE OWNER.
 *
 * TODO (owner): there is no real photo of a Chandigarh-Ambala City move and no review from a customer on this
 * route yet. When they arrive, add the photo as a { kind: "figure" } block in the "ambala-local" section and
 * the review as a { kind: "note" } in "process-trust". Never invent either.
 */
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";
const TRIBUNE_DAPPAR_TOLL = "https://www.tribuneindia.com/news/chandigarh/toll-up-ambala-expressway-travel-to-cost-more-539018";

/** Local (inside the tricity) rates, from the site's published price list. */
const local = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const LOCAL_1BHK = local("1 RK / 1 BHK");
const LOCAL_2BHK = local("2 BHK");
const LOCAL_3BHK = local("3 BHK");

/** Chandigarh to Ambala City rates. Every figure on the page reads from here. */
const ROUTE = {
  room: "₹2,500 – ₹5,000",
  oneBhk: "₹6,000 – ₹10,000",
  twoBhk: "₹9,000 – ₹15,000",
  threeBhk: "₹12,000 – ₹20,000",
  fourBhk: "₹16,000 – ₹26,000+",
  office: "₹12,000 – ₹42,000",
  bike: "₹2,000 – ₹4,000",
  car: "₹4,500 – ₹7,500",
};

export const PATH = "/packers-and-movers-chandigarh-to-ambala-city";

export const TITLE = "Packers and Movers Chandigarh to Ambala City | Trans Cargo";
export const DESCRIPTION =
  "Chandigarh to Ambala City (~50 km) shifting for homes, offices and vehicles. Trained packers, GPS trucks, transit insurance. Free quote.";

export const H1 = "Packers and movers Chandigarh to Ambala City";
export const LEAD = `Trans Cargo packers and movers shift homes from Chandigarh to Ambala City in a single day: the trip is about 50 km on the Ambala–Chandigarh highway through Zirakpur, Dera Bassi and Lalru, roughly 1.5 to 2 hours for a loaded truck. Indicative 2026 charges are ${ROUTE.oneBhk} for 1 BHK flat shifting, ${ROUTE.twoBhk} for a 2 BHK and ${ROUTE.threeBhk} for a 3 BHK, with bike transport from ₹2,000 and car transport from ₹4,500. Used household goods need no e-way bill, and every price is fixed in a written quote after a free survey.`;

export const POINTS = [
  "~50 km · Same-day delivery",
  "1 BHK ₹6,000+ · 2 BHK ₹9,000+",
  "Car & bike moved the same day",
  "Insured transit · No e-way bill",
];

export const IMAGE = {
  src: "/images/truck-side.webp",
  alt: "Trans Cargo closed container truck with a navy cab on a highway, used for Chandigarh to Ambala City house shifting",
};

export const PRICE_RANGE = { low: 2000, high: 42000 };

export const NEARER_CITIES = ["/ambala-cantt", "/dera-bassi", "/zirakpur", "/patiala", "/panchkula", "/mohali"];

export const SECTIONS: Section[] = [
  {
    id: "overview",
    nav: "Overview",
    title: "Packers and Movers Chandigarh to Ambala City, Packed and Delivered the Same Day",
    intro:
      "Ambala City is close enough for a one-day move, but it sits in another state, on a highway that jams at Zirakpur and has a toll at Dappar. Planning around those three things is most of the job.",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            Most calls we get for this route come from a few kinds of move. A family has bought or rented a house in
            one of Ambala City&rsquo;s HSVP sectors and is leaving a rented flat in the tricity. A trader is moving the
            household back closer to a shop near the wholesale cloth market. An employee has been transferred to an
            Ambala office, or a couple is going home after a few years of work in Chandigarh, Mohali or Panchkula. The
            goods are the same as in any house move. What changes is the road, the state border and the last
            kilometre in Ambala&rsquo;s older streets.
          </>,
          <>
            The survey, packing and loading are handled by the same crews who do our local work as{" "}
            <A href="/">packers and movers in Chandigarh since 2018</A>, from the head office in Manimajra and our{" "}
            <A href="/zirakpur">Zirakpur branch at Dhakoli</A>, which sits at the start of the Ambala highway.
            Whether you need <A href="/household-shifting-services">complete household shifting from Chandigarh</A>{" "}
            or <A href="/office-shifting-services">an office or shop moved to Ambala City</A>, one written quote
            covers packing, loading, the drive and unloading.
          </>,
        ],
      },
      {
        kind: "checklist",
        title: "Included in every Chandigarh to Ambala City shifting booking",
        items: [
          "A free home survey or WhatsApp video survey, then an itemised written quote",
          "Cartons, bubble wrap, foam sheets, corrugated rolls and stretch film",
          "Dismantling and refitting of beds, wardrobes and dining tables",
          "A closed, GPS-tracked truck sized to your load, with no reloading on the way",
          "Loading and unloading by trained packers, stairs and lifts included",
          "Transit insurance on request, and updates 24/7 on call or WhatsApp",
        ],
      },
    ],
  },
  {
    id: "charges",
    nav: "Charges",
    title: "Chandigarh to Ambala City Packers and Movers Charges: 1 BHK, 2 BHK and 3 BHK (2026)",
    intro:
      "Indicative 2026 prices for a door-to-door move of about 50 km, with packing material, loading, transport and unloading included.",
    blocks: [
      {
        kind: "price",
        caption: "Packers and movers charges from Chandigarh to Ambala City (2026)",
        labelHeading: "Type of move",
        rows: [
          { label: "Room, PG or 1 RK", price: ROUTE.room, note: "A few cartons, bed, desk, cooler; can share a truck" },
          { label: "1 BHK flat shifting", price: ROUTE.oneBhk, note: "Small closed truck, two or three packers" },
          { label: "2 BHK flat shifting", price: ROUTE.twoBhk, note: "The most common move on this route" },
          { label: "3 BHK flat or independent house", price: ROUTE.threeBhk, note: "Full household with appliances" },
          { label: "4 BHK or kothi", price: ROUTE.fourBhk, note: "Large truck, or two vehicles" },
          { label: "Office, shop or showroom", price: ROUTE.office, note: "Desks, IT systems, racks, stock and files" },
          { label: "Bike or scooter", price: ROUTE.bike, note: "Padded and loaded with your goods, or on its own" },
          { label: "Car, door to door", price: ROUTE.car, note: "On a carrier or with our insured driver" },
        ],
        footnote:
          "Indicative prices from any Chandigarh sector, Mohali or Panchkula to Ambala City. The written quote lists every charge, including GST and the Dappar toll, before you book.",
      },
      {
        kind: "table",
        caption: "1 BHK, 2 BHK and 3 BHK shifting in Chandigarh compared with a move to Ambala City",
        head: ["Home size", "Local shifting in Chandigarh", "Chandigarh to Ambala City", "What the difference pays for"],
        rows: [
          ["1 BHK / 1 RK", LOCAL_1BHK, ROUTE.oneBhk, "About 100 km of truck running there and back, plus the toll"],
          ["2 BHK", LOCAL_2BHK, ROUTE.twoBhk, "A 14 to 17 ft truck and three or four packers for a full day"],
          ["3 BHK", LOCAL_3BHK, ROUTE.threeBhk, "A bigger truck, a crew of four or five, and more packing time"],
        ],
        footnote: "Local figures are our published rates for moves inside Chandigarh, Mohali and Panchkula.",
      },
      {
        kind: "cards",
        items: [
          {
            title: `1 BHK flat shifting, Chandigarh to Ambala City (${ROUTE.oneBhk})`,
            text: `A double bed, an almirah, a fridge, a washing machine, a TV and 12 to 20 cartons. 1 BHK shifting in Chandigarh itself costs ${LOCAL_1BHK}; the extra covers the 50 km run and the toll. A small closed truck and two or three packers finish it in about five to six hours, door to door.`,
          },
          {
            title: `2 BHK shifting to Ambala City (${ROUTE.twoBhk})`,
            text: "Two beds, a sofa set, a dining table, two wardrobes, a full kitchen and 25 to 35 cartons. Packing takes the morning, the truck usually reaches Ambala City by mid-afternoon, and the beds are back together before dark.",
          },
          {
            title: `3 BHK and independent houses (${ROUTE.threeBhk})`,
            text: "Plotted houses in the HSVP sectors often hold more than a flat: a store room, planters on the terrace, an inverter and its batteries. We list them on the survey so the truck is the right size the first time. Large houses are sometimes packed the evening before.",
          },
          {
            title: "What moves the price most",
            text: (
              <>
                Volume first, then floors without a lift at either end, then access in Ambala City: if a big truck
                cannot reach your lane, goods change to a smaller vehicle or are carried from the main road. See{" "}
                <A href={blogHref("what-does-it-actually-cost")}>
                  a line-by-line breakdown of packers and movers charges in Chandigarh
                </A>
                .
              </>
            ),
          },
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Moving only a room or a PG load? Our{" "}
            <A href="/room-shifting-in-chandigarh">room and PG shifting rates in Chandigarh</A> cover small loads that
            can share a truck. For how a same-day local move is priced against an intercity one, read{" "}
            <A href={blogHref("local-vs-intercity")}>local vs intercity packers and movers in Chandigarh</A>.
          </>,
        ],
      },
    ],
  },
  {
    id: "vehicles",
    nav: "Car & bike",
    title: "Car and Bike Transport from Chandigarh to Ambala City",
    intro:
      "Most families on this route move a vehicle too. At about 50 km, both options are quick, and they arrive on the same day as the household goods.",
    blocks: [
      {
        kind: "table",
        caption: "Car and bike transport charges, Chandigarh to Ambala City",
        head: ["Vehicle", "Indicative cost", "How it travels"],
        rows: [
          ["Bike or scooter, with household goods", "₹2,000 – ₹3,000", "Wrapped in foam and bubble wrap, tied upright inside your household truck"],
          ["Bike or scooter, on its own", "₹3,000 – ₹4,000", "A separate pickup when you are not moving a house"],
          ["Hatchback or sedan", "₹4,500 – ₹6,000", "Single-car carrier, or driven by our insured driver"],
          ["SUV", "₹5,500 – ₹7,500", "Carrier, door to door"],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Before loading, we note scratches and the odometer reading with you and photograph the vehicle. Keep
            copies of the RC, insurance and PUC in the car and the originals with you, and leave about a quarter tank
            of fuel. Book through our <A href="/car-transportation-services">car transportation service in Chandigarh</A>{" "}
            or <A href="/bike-transportation-services">bike shifting from Chandigarh</A>.
          </>,
          <>
            <strong>A CH number in Haryana:</strong> a Chandigarh-registered vehicle can be used in Ambala on its CH
            number, but if it stays in Haryana for more than 12 months, Section 47 of the Motor Vehicles Act, 1988
            requires it to be re-registered there (Ambala numbers start with HR-01), with an NOC from the Chandigarh
            registering authority. Our{" "}
            <A href={blogHref("why-bike-transportation-in-dera-bassi")}>
              guide to moving a two-wheeler across the state border
            </A>{" "}
            lists the NOC papers.
          </>,
        ],
      },
    ],
  },
  {
    id: "route",
    nav: "Route & time",
    title: "Chandigarh to Ambala City Distance, Highway and Transit Time",
    intro:
      "The usual truck route is the four-lane Ambala–Chandigarh highway: out through Zirakpur, past Dera Bassi and the Dappar toll plaza, then through Lalru into Haryana.",
    blocks: [
      {
        kind: "route",
        caption: "Chandigarh to Ambala City by road",
        stops: [
          { name: "Chandigarh", km: 0 },
          { name: "Zirakpur", km: 12, note: "Start of the Ambala highway" },
          { name: "Dera Bassi", km: 22 },
          { name: "Dappar", km: 26, note: "Toll plaza" },
          { name: "Lalru", km: 31 },
          { name: "Ambala City", km: 50 },
        ],
        footnote:
          "Approximate road kilometres from central Chandigarh. Pickups from Mohali or Panchkula add 5 to 10 km. Ambala Cantt is about 8 km from Ambala City.",
      },
      {
        kind: "table",
        caption: "Chandigarh to Ambala City distance, highway, toll and transit summary",
        head: ["Route detail", "Chandigarh to Ambala City"],
        rows: [
          ["Road distance", "About 50 km (45 to 55 km, by pickup sector and drop colony)"],
          ["Main highway", "Ambala–Chandigarh highway via Zirakpur, Dera Bassi and Lalru; its 35 km four-lane expressway section is on NH-152"],
          ["Drive time", "About 1 to 1.25 hours by car; 1.5 to 2 hours for a loaded truck"],
          ["Door-to-door time", "Same day for homes up to 3 BHK: packed in the morning, unloaded by evening"],
          ["Toll", "Dappar toll plaza, FASTag only. On the 2023 rate card, ₹90 for a light commercial vehicle and ₹175 for a truck, one way"],
          ["State crossing", "Chandigarh UT, through Punjab, into Haryana. No e-way bill for used household goods"],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            <strong>Timing the Zirakpur end.</strong> The slowest part of the trip is the first 15 km. The Zirakpur
            flyovers and the Bhankharpur stretch jam in the morning and evening peaks, and heavy vehicles are
            restricted on city roads during the day, so we load early and leave between the peaks. Our guide to{" "}
            <A href={blogHref("truck-no-entry-timings")}>truck no-entry timings in Chandigarh, Mohali and Zirakpur</A>{" "}
            explains the rules. Past Dera Bassi, the highway usually runs freely to Ambala.
          </>,
          <>
            <strong>The toll at Dappar.</strong> The expressway was built by GMR and has been open since December
            2009, and its toll is collected at Dappar.{" "}
            <A href={TRIBUNE_DAPPAR_TOLL} target="_blank" rel="noopener">
              The Tribune reported the plaza&rsquo;s revised rate card in 2023
            </A>
            , noting that the concession runs until July 2027, after which the fee is due to fall by 40%. Whatever
            the rate on your moving day, it is written into the quote, not added at the end.
          </>,
          <>
            <strong>The new Mohali–Ambala expressway.</strong> NHAI is building a six-lane, 61 km greenfield road
            from the Ambala side to IT City Chowk in Mohali that bypasses Zirakpur and Dera Bassi. Its first 30 km
            was reported in October 2026 as likely to open in mid-December 2026, with an estimated saving of 40 to 50
            minutes. Once it is open to trucks, pickups from Mohali and Airport Road will use it; we confirm the road
            on the morning of the move.
          </>,
          <>
            <strong>In the monsoon.</strong> When the Ghaggar flooded around Dera Bassi in July 2023, the highway was
            closed, then reopened first to heavy vehicles, while Ambala police sent cars to Panchkula through the
            Baldev Nagar underpass, Panjokhra Sahib and Barwala. A move in July or August keeps a spare half-day in
            the plan.
          </>,
        ],
      },
    ],
  },
  {
    id: "ambala-local",
    nav: "Ambala City areas",
    title: "Shifting into Ambala City: Local Areas, Access and Paperwork",
    intro:
      "Ambala City is the older half of Ambala's twin cities, which sit between the Ghaggar to the north and the Tangri to the south. Where you are moving to decides the truck size and the arrival time.",
    blocks: [
      {
        kind: "table",
        caption: "Where we deliver in Ambala City from Chandigarh",
        head: ["Area", "What to arrange before the truck arrives"],
        rows: [
          ["HSVP Sectors 8, 9 and 10", "Planned sectors with wide roads, so the truck usually reaches the gate. Share the house number, the floor and any society rules."],
          ["Baldev Nagar and the old city", "Dense streets where a large truck cannot turn. Goods go the last stretch in a smaller vehicle or by hand from the main road; mention it at the survey so it is in the quote."],
          ["Shops and homes near the wholesale cloth market", "Market lanes are crowded in business hours, so shop and stock moves are planned for early morning or after closing, with a carton list per shelf."],
          ["Ambala Cantt, about 8 km away", "Military and Air Force station homes follow the station's gate and vehicle rules. Share them when you book."],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Moving to the Cantonment side, or on a government posting? Our page for{" "}
            <A href="/ambala-cantt">packers and movers in Ambala Cantt</A> covers station gate rules and what the 7th
            Pay Commission transfer allowance pays per km, so your bill can support the claim.
          </>,
        ],
      },
      {
        kind: "checklist",
        title: "Paperwork for a Chandigarh to Ambala City move",
        items: [
          <>
            No e-way bill:{" "}
            <A href={CBIC_RULE_138} target="_blank" rel="noopener">
              CGST Rule 138(14)
            </A>{" "}
            exempts used personal and household effects, even across Chandigarh, Punjab and Haryana. The truck
            carries our packing list, the consignment note (bilty) and your signed self-declaration; our{" "}
            <A href={blogHref("e-way-bill-household")}>e-way bill guide for household goods</A> explains why.
          </>,
          "New goods with a shop invoice, and stock for a business, follow the normal GST rules. Tell us at the survey.",
          "Settle the final electricity and water bills in Chandigarh. Ambala's power supply is with UHBVN, so apply for a connection or name change there in advance.",
          "Update Aadhaar first, then your bank, employer, insurer and gas agency.",
          "Keeping a CH-registered car or bike in Haryana for more than 12 months? Re-register it there.",
        ],
      },
      {
        kind: "table",
        caption: "Best time to shift from Chandigarh to Ambala City",
        head: ["Months", "Weather in Ambala", "What it means for the move"],
        rows: [
          ["October to November", "The driest months, about 14 mm and 7 mm of rain", "The easiest window. Book early around Diwali and the wedding season."],
          ["December to February", "Cool, with dense fog on some mornings", "Load after the fog lifts; the highway is slow at dawn."],
          ["March to April", "Warm and mostly dry", "A good second window."],
          ["May to June", "About 38°C by day", "Load early, so electronics are not in a hot truck at noon."],
          ["July to September", "Monsoon, about 485 mm in July and August together", "Wrap everything for rain and keep a spare half-day."],
        ],
        footnote: "IMD climatological normals 1991 to 2020, Ambala station.",
      },
    ],
  },
  {
    id: "process-trust",
    nav: "How it works",
    title: "How Our Chandigarh Packers and Movers Handle the Ambala City Move",
    intro: (
      <>
        Four steps, the same as in our <A href="/working-process">step-by-step moving process</A>, timed around the
        Zirakpur traffic and the toll.
      </>
    ),
    blocks: [
      {
        kind: "steps",
        items: [
          {
            title: "Survey and written quote",
            text: "Share photos or a video of each room, the floors at both ends and your Ambala City colony on WhatsApp. The quote names the truck, the crew, the price and the delivery time.",
          },
          {
            title: "Packing in Chandigarh",
            text: (
              <>
                Our <A href="/packing-moving-services">trained packers in Chandigarh</A> wrap furniture, appliances,
                crockery and TVs, label each carton by room, and dismantle beds and wardrobes. A 2 BHK takes about
                four hours.
              </>
            ),
          },
          {
            title: "One truck, straight to Ambala City",
            text: "Your goods travel in one closed, GPS-tracked vehicle with no depot stop and no reloading, so the only handling is at your two doors.",
          },
          {
            title: "Unloading and setting up",
            text: (
              <>
                The crew carries everything in, refits the furniture, unpacks the cartons you choose and takes the
                packing waste away. Need a few weeks between houses? Use our{" "}
                <A href="/warehousing-services">secure warehousing in Chandigarh</A>.
              </>
            ),
          },
        ],
      },
      {
        kind: "note",
        title: "Reviews and a local office you can visit",
        body: (
          <>
            With 2,500+ moves since 2018, we publish customer feedback and links to our Google profiles on the{" "}
            <A href="/testimonial">customer reviews page</A>. You deal with a walk-in office in Manimajra or
            Zirakpur, not a call centre, and if anything is damaged, our{" "}
            <A href={blogHref("how-to-file-a-claim")}>guide to filing a damage claim</A> explains how it is settled.
          </>
        ),
      },
    ],
  },
];

export const FAQ_TITLE = "Chandigarh to Ambala City Shifting: Frequently Asked Questions";

export const FAQS: FaqItem[] = [
  {
    q: "How much do packers and movers charge from Chandigarh to Ambala City?",
    a: `Indicative 2026 charges are ${ROUTE.room} for a room or PG, ${ROUTE.oneBhk} for 1 BHK flat shifting, ${ROUTE.twoBhk} for a 2 BHK, ${ROUTE.threeBhk} for a 3 BHK and ${ROUTE.fourBhk} for a large house. For comparison, local 1 BHK shifting in Chandigarh costs ${LOCAL_1BHK}. The final price is fixed in a written quote after a free survey.`,
  },
  {
    q: "How far is Ambala City from Chandigarh, and can the move finish in one day?",
    a: "About 50 km on the Ambala–Chandigarh highway through Zirakpur, Dera Bassi and Lalru: 1 to 1.25 hours by car and 1.5 to 2 hours for a loaded truck. Homes up to 3 BHK are packed in the morning and unloaded in Ambala City the same evening.",
  },
  {
    q: "What does car and bike transport from Chandigarh to Ambala City cost?",
    a: `A bike or scooter costs ${ROUTE.bike}: about ₹2,000 to ₹3,000 inside your household truck, more on its own. A car costs ${ROUTE.car} on a carrier or with our insured driver, door to door, usually on the same day as the household goods.`,
  },
  {
    q: "Is an e-way bill or a toll charged on a Chandigarh to Ambala City move?",
    a: "No e-way bill is needed for used household goods under CGST Rule 138(14), even though the truck crosses from Chandigarh into Punjab and Haryana. The truck pays the toll at the Dappar plaza on the highway, and that amount is written into your quote.",
  },
  {
    q: "Do you also cover Ambala Cantt and government postings?",
    a: "Yes. Ambala Cantt is about 8 km from Ambala City, and we regularly move Army, Air Force, railway and other government families there. Tell us when you book if the move is for a transfer claim, so the bill and consignment note carry what your office asks for.",
  },
  {
    q: "Do you shift from Ambala City to Chandigarh as well?",
    a: "Yes. We move households and offices both ways, from Ambala City to any Chandigarh sector, Mohali, Panchkula or Zirakpur, at the same rates and on the same one-day schedule.",
  },
];
