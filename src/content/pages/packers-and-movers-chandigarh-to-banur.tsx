import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "@/content/types";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { TRICITY_PRICES } from "../cities/pricing";

/*
 * Sources (checked 2026-12-14):
 * - Distance & corridor: Banur in SAS Nagar (Mohali) district, Punjab; ~25–30 km from Chandigarh along NH-7
 *   (via Zirakpur and Azizpur Toll Plaza) and intersecting NH-205A (Kharar–Banur–Tepla) near Airport Road / IT City.
 *   Also cited on /patiala (68.8 km Sector 17 to Patiala via Zirakpur, Banur, NH-7; Azizpur toll plaza).
 * - Chitkara University Punjab campus at Village Jansla, Rajpura–Banur highway (Wikipedia / UGC).
 * - Banur Municipal Council, SAS Nagar district, Punjab (punjab.gov.in / sasnagar.nic.in).
 * - Azizpur Toll Plaza (NH-7): FASTag mandatory; car ₹45, LCV ₹75, 2-axle truck/bus ₹160 single journey
 *   (NHAI fee table via GoodReturns / Fastagji, checked Dec 2026).
 * - E-way bill exemption: CBIC CGST Rule 138(14) Annexure item 7 ("Used personal and household effects",
 *   taxinformation.cbic.gov.in) — no e-way bill between Chandigarh UT (04) and Punjab (03).
 * - Vehicle re-registration: Motor Vehicles Act, 1988, Section 47 (indiacode.nic.in) — 12-month rule.
 * - Rates: aligned 100% with PRICING (src/lib/site.ts) and TRICITY_PRICES (src/content/cities/pricing.ts),
 *   same ~22–25 km corridor band as /dera-bassi and /packers-and-movers-chandigarh-to-dera-bassi.
 */
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";
const INDIA_CODE_MV_ACT = "https://www.indiacode.nic.in";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";

const ROOM_PRICE = tri("Room or PG shifting");
const ONE_BHK_LOCAL = chd("1 RK / 1 BHK");
const ONE_BHK_ROUTE = tri("1 BHK flat");
const TWO_BHK_PRICE = chd("2 BHK");
const THREE_BHK_PRICE = chd("3 BHK");
const FOUR_BHK_PRICE = chd("4 BHK / Villa");
const OFFICE_PRICE = tri("Office shifting");

export const PATH = "/packers-and-movers-chandigarh-to-banur";

export const TITLE = "Packers and Movers Chandigarh to Banur | Trans Cargo";
export const DESCRIPTION =
  "Chandigarh to Banur (~25 km) household and office shifting by trained packers. Safe loading, insured transit, no hidden charges.";

export const H1 = "Packers and movers Chandigarh to Banur";
export const LEAD = `When you hire packers and movers in Chandigarh for a Chandigarh to Banur move (~25–30 km via Zirakpur on NH-7), a full household shift finishes the same day in 45 to 75 minutes of drive time. Indicative 2026 charges are ${ONE_BHK_ROUTE} for 1 BHK flat shifting (local 1 BHK shifting in Chandigarh costs ${ONE_BHK_LOCAL}), ${TWO_BHK_PRICE} for a 2 BHK, ${THREE_BHK_PRICE} for a 3 BHK, ${ROOM_PRICE} for a student PG room, ₹1,500–₹3,500 for a bike and ₹3,000–₹5,000 for a car, with insured transit and no e-way bill required.`;

export const POINTS = [
  "~25 km via NH-7 · Same-day delivery",
  "1 BHK ₹3,500+ · 2 BHK ₹7,000+",
  "Insured transit · No hidden charges",
  "Chitkara belt & Banur MC covered",
];

export const IMAGE = {
  src: "/images/movers-sofa.webp",
  alt: "Two Trans Cargo movers carrying a stretch-wrapped sofa toward a closed truck for Chandigarh to Banur shifting",
};

export const PRICE_RANGE = { low: 1500, high: 42000 };

export const NEARER_CITIES = [
  "/zirakpur",
  "/mohali",
  "/dera-bassi",
  "/kharar-mohali",
  "/patiala",
  "/ambala-cantt",
];

export const SECTIONS: Section[] = [
  {
    id: "overview",
    nav: "Overview",
    title: "Hire Packers and Movers Chandigarh for Same-Day Chandigarh to Banur Shifting",
    intro:
      "Banur sits just 25 km south-west of Chandigarh where NH-7 meets NH-205A, making it a fast same-day relocation corridor—yet narrow old-town lanes, Azizpur toll crossings and UT-to-Punjab border rules still trip up unorganised tempos.",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            Families moving from Chandigarh sectors to affordable plotted colonies in Banur, Chitkara University students
            and faculty shifting between Sector 15 or Mohali and the Rajpura–Banur campus belt, and businesses relocating
            offices or stock godowns along the Banur–Tepla road all rely on fast turnaround. If you book a roadside
            tempo without trained loaders, furniture scuffs on third-floor sector staircases and unstrapped appliances
            take the brunt of Zirakpur and highway speed breakers.
          </>,
          <>
            When you{" "}
            <A href="/">hire packers and movers Chandigarh</A>{" "}
            crews from our Manimajra head office or nearby{" "}
            <A href="/zirakpur">Zirakpur branch at Dhakoli</A>, your move is handled end-to-end under one written
            quote. Whether you need{" "}
            <A href="/household-shifting-services">complete household shifting from Chandigarh</A>{" "}
            or{" "}
            <A href="/office-shifting-services">commercial and office shifting toward Banur</A>, we match the truck size
            to your exact volume so you finish packing, loading, transit and unloading in a single day.
          </>,
        ],
      },
      {
        kind: "checklist",
        title: "Included in every Chandigarh to Banur shifting booking",
        items: [
          "Free home or WhatsApp video survey with an itemised written quote",
          "Quality cartons, bubble wrap, foam sheets, corrugated rolls and stretch film",
          "Dismantling and reassembly of beds, wardrobes and dining tables",
          "Closed or tarpaulin-sealed GPS-tracked trucks sized to your load",
          "Trained crew carrying through sector stairs or society service lifts",
          "Optional transit insurance cover and 24/7 WhatsApp coordination",
        ],
      },
    ],
  },
  {
    id: "charges",
    nav: "Charges",
    title: "1 BHK Shifting in Chandigarh vs 2 BHK and 3 BHK Costing to Banur (2026)",
    intro:
      "Because Banur lies ~25 km from Chandigarh, route charges align with tricity short-distance slabs rather than long-haul interstate rates. Below is the complete 2026 rate table for homes, offices, cars and two-wheelers.",
    blocks: [
      {
        kind: "price",
        caption: "Packers and movers charges from Chandigarh to Banur (2026)",
        labelHeading: "Move / Vehicle Type",
        rows: [
          { label: "Room / PG / 1 RK (Chitkara or hostel load)", price: ROOM_PRICE, note: "4–10 cartons, bed, desk, cooler" },
          { label: "1 BHK flat shifting", price: ONE_BHK_ROUTE, note: `Local 1 BHK in Chandigarh ${ONE_BHK_LOCAL}` },
          { label: "2 BHK flat shifting", price: TWO_BHK_PRICE, note: "14-ft closed truck, 3–4 packers" },
          { label: "3 BHK flat or independent house", price: THREE_BHK_PRICE, note: "Full household with appliances" },
          { label: "4 BHK or kothi", price: FOUR_BHK_PRICE, note: "Large truck or two-day pack & load" },
          { label: "Office, showroom or godown shift", price: OFFICE_PRICE, note: "Desks, IT systems, racks & files" },
          { label: "Bike / scooter transport", price: "₹1,500 – ₹3,500", note: "Bubble-wrapped on truck or standalone" },
          { label: "Car transport (door to door)", price: "₹3,000 – ₹5,000", note: "Insured driver or single-car carrier" },
        ],
        footnote:
          "Indicative 2026 rates covering packing material, loading, transport and unloading. Final cost depends on goods volume, floor without lift, Azizpur toll class and GST, locked in writing before moving day.",
      },
      {
        kind: "cards",
        items: [
          {
            title: `1 BHK flat shifting in Chandigarh to Banur (${ONE_BHK_ROUTE})`,
            text: `Ideal for couples, young IT staff and faculty moving one double bed, almirah, fridge, washing machine and 10–15 cartons. Local 1 BHK shifting in Chandigarh runs ${ONE_BHK_LOCAL}, and extending 25 km down NH-7 fits a Tata Ace or 14-ft truck within three to five hours total.`,
          },
          {
            title: `2 BHK shifting in Chandigarh to Banur (${TWO_BHK_PRICE})`,
            text: "Covers two beds, sofa set, dining table, wardrobes, kitchenware and 20–30 cartons. Three to four trained packers dismantle bulky wood furniture at your Chandigarh sector and reassemble every piece at your Banur home the same afternoon.",
          },
          {
            title: `3 BHK & office moves (${THREE_BHK_PRICE} / ${OFFICE_PRICE})`,
            text: "Full family houses and commercial units near Banur–Tepla Road need a 17-ft closed vehicle and extra fragile wrapping for glass, TVs and servers. Early-morning loading ensures unpacking wraps up before evening.",
          },
          {
            title: "Car & bike transport costs (₹1,500 – ₹5,000)",
            text: (
              <>
                Send your two-wheeler padded inside the household truck (₹1,500–₹3,500) via{" "}
                <A href="/bike-transportation-services">insured bike shifting from Chandigarh</A>, or book{" "}
                <A href="/car-transportation-services">door-to-door car shifting to Banur</A>{" "}
                for ₹3,000–₹5,000 alongside your move.
              </>
            ),
          },
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Need only single-room or hostel shifting near Sector 15 or Banur? Check our dedicated{" "}
            <A href="/room-shifting-in-chandigarh">PG and room shifting in Chandigarh rates</A>, or review{" "}
            <A href={blogHref("what-does-it-actually-cost")}>
              line-by-line packers and movers charges in Chandigarh
            </A>{" "}
            to see how stairs, packing tiers and month-end dates affect quotes.
          </>,
        ],
      },
    ],
  },
  {
    id: "route",
    nav: "Route & highway",
    title: "Distance, Highway Route and Transit Time: Chandigarh to Banur",
    intro:
      "Two well-connected national highways link Chandigarh and Banur—letting our drivers pick the fastest corridor based on which Chandigarh sector or Mohali phase your pickup starts from.",
    blocks: [
      {
        kind: "route",
        caption: "Chandigarh to Banur via Zirakpur (NH-7) and Chitkara belt",
        stops: [
          { name: "Chandigarh", km: 0 },
          { name: "Zirakpur", km: 12, note: "Patiala Road NH-7 turn" },
          { name: "Azizpur Toll Plaza", km: 19, note: "FASTag toll on NH-7" },
          { name: "Banur", km: 25, note: "NH-7 / NH-205A junction" },
          { name: "Jansla / Chitkara belt", km: 31, note: "Rajpura highway side" },
        ],
        footnote:
          "Approximate road distances from central Chandigarh. Pickups from Mohali IT City / Airport Road can also take the NH-205A Banur link directly, skipping Zirakpur crossings.",
      },
      {
        kind: "table",
        caption: "Chandigarh to Banur distance, highway, toll and transit summary",
        head: ["Route detail", "Chandigarh to Banur specification"],
        rows: [
          ["Road distance", "~25 to 30 km (sector-dependent)"],
          ["Primary highways", "NH-7 (Chandigarh–Zirakpur–Banur–Patiala) & NH-205A (Kharar–Banur–Tepla)"],
          ["Drive time (car / loaded truck)", "40–55 minutes by car · 50–75 minutes by loaded moving truck"],
          ["Transit days (door to door)", "Same-day delivery (packed morning, unloaded afternoon up to 3 BHK)"],
          ["Toll plaza on NH-7", "Azizpur Toll Plaza (FASTag mandatory; ~₹75 LCV / ₹160 2-axle truck single trip)"],
          ["Administrative crossing", "Chandigarh UT (GST code 04) into SAS Nagar / Mohali district, Punjab (code 03)"],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            <strong>Choosing between NH-7 and NH-205A:</strong> Moves starting from Manimajra, Panchkula, Sector 26 or
            southern Chandigarh sectors exit via Dakshin Marg and <A href="/zirakpur">Zirakpur Patiala Road</A> onto
            four-lane NH-7 through the Azizpur Toll Plaza. Moves starting from Sectors 38–47,{" "}
            <A href="/mohali">Mohali Phases and Airport Road</A>, or{" "}
            <A href="/kharar-mohali">Kharar</A> frequently join NH-205A directly into Banur, dodging Zirakpur flyover
            rush. Note that Chandigarh restricts heavy trucks on internal sector roads during daytime hours, so we load
            compact closed trucks early and dispatch mid-morning between traffic peaks.
          </>,
        ],
      },
    ],
  },
  {
    id: "banur-local",
    nav: "Banur local rules",
    title: "Banur Local Access, Chitkara Belt and UT-to-Punjab Paperwork",
    intro:
      "Banur combines an old municipal town, busy student campuses, expanding colonies and highway godowns—each with its own vehicle access and state-border compliance needs.",
    blocks: [
      {
        kind: "table",
        caption: "Delivery zones in and around Banur from Chandigarh",
        head: ["Banur locality / belt", "Who moves here", "Access & loading note"],
        rows: [
          [
            "Banur Municipal Council & Old Bazaar",
            "Local families, traders & heritage homes",
            "Internal lanes are narrow; we deploy compact Tata Ace pickups instead of 17-ft lorries.",
          ],
          [
            "NH-7 Highway Colonies & Banur–Zirakpur Stretch",
            "Commuters working in Zirakpur, Mohali & Chandigarh",
            "Verify exact service-road cut in advance so trucks avoid long U-turns past Azizpur.",
          ],
          [
            "Chitkara University Belt (Jansla / Rajpura Road)",
            "Students, PG tenants & visiting faculty",
            "Peak rush in May–June & July–Aug; share hostel/PG gate rules and split loads with roommates.",
          ],
          [
            "Banur–Tepla & NH-205A Industrial Belt",
            "Warehouse stock, agro-units & staff quarters",
            "Coordinate factory security gate passes and commercial GST invoices beforehand.",
          ],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            <strong>No e-way bill for used household goods:</strong> Even though Chandigarh to Banur crosses from Union
            Territory (04) into Punjab (03),{" "}
            <A href={CBIC_RULE_138} target="_blank" rel="noopener">
              CBIC CGST Rule 138(14) Annexure item 7
            </A>{" "}
            explicitly exempts &ldquo;used personal and household effects&rdquo; from any e-way bill requirement. Keep
            our itemised packing list, consignment note (bilty), photo ID and a signed self-declaration—explained in{" "}
            <A href={blogHref("e-way-bill-household-goods")}>our Chandigarh–Punjab e-way bill guide</A>.
          </>,
          <>
            <strong>Chandigarh car or bike registration rule:</strong> If you shift permanently from Chandigarh to Banur
            with a CH-registered car or scooter,{" "}
            <A href={INDIA_CODE_MV_ACT} target="_blank" rel="noopener">
              Section 47 of the Motor Vehicles Act, 1988
            </A>{" "}
            requires state re-registration if the vehicle stays in Punjab for more than 12 months. For NOC steps and
            documents, see{" "}
            <A href={blogHref("why-bike-transportation-in-dera-bassi")}>
              our guide to moving two-wheelers across the Chandigarh–Punjab border
            </A>
            .
          </>,
        ],
      },
    ],
  },
  {
    id: "process-trust",
    nav: "Packing & reviews",
    title: "Shifting Process, Packing Protection and Customer Reviews",
    intro:
      "Short 25 km moves still cause 90% of damage when furniture is rushed down stairs unwrapped. Here is how our Chandigarh crew protects your goods from pickup to Banur drop-off.",
    blocks: [
      {
        kind: "steps",
        items: [
          {
            title: "Pre-move video survey & written quote",
            text: "Share room photos, floors and Banur drop colony on WhatsApp for a fixed, transparent estimate within minutes.",
          },
          {
            title: "Multi-layer packing & furniture dismantling",
            text: (
              <>
                Our <A href="/packing-moving-services">trained Chandigarh packers</A> wrap LED TVs, fridges, glass and
                wooden corners in bubble wrap, foam and stretch film, numbering every room carton.
              </>
            ),
          },
          {
            title: "Direct GPS-tracked transit via NH-7 or NH-205A",
            text: "Dedicated vehicle moves straight from your Chandigarh sector to Banur in roughly one hour—zero hub reloading.",
          },
          {
            title: "Unloading, refitting & optional storage",
            text: (
              <>
                We carry boxes upstairs, bolt beds back together and clear waste. Need a gap between leases? Use{" "}
                <A href="/warehousing-services">secure warehousing in Chandigarh</A>.
              </>
            ),
          },
        ],
      },
      {
        kind: "note",
        title: "Verified reviews and local office accountability",
        body: (
          <>
            With 2,500+ completed moves since 2018 across Chandigarh, Zirakpur, Dera Bassi, Banur and{" "}
            <A href="/patiala">Patiala</A>, we publish real feedback on our{" "}
            <A href="/testimonial">customer reviews and Google profile links page</A>—backed by walk-in offices in
            Manimajra, Dhakoli (Zirakpur) and Kharar rather than anonymous call centres.
          </>
        ),
      },
    ],
  },
];

export const FAQ_TITLE = "Chandigarh to Banur Shifting: Frequently Asked Questions";

export const FAQS: FaqItem[] = [
  {
    q: "How much does it cost to hire packers and movers from Chandigarh to Banur?",
    a: `A Chandigarh to Banur (~25 km) move typically costs ${ROOM_PRICE} for a student PG room, ${ONE_BHK_ROUTE} for 1 BHK flat shifting (local 1 BHK shifting in Chandigarh is ${ONE_BHK_LOCAL}), ${TWO_BHK_PRICE} for a 2 BHK and ${THREE_BHK_PRICE} for a 3 BHK, confirmed in writing after a free survey.`,
  },
  {
    q: "How far is Banur from Chandigarh, and is same-day shifting possible?",
    a: "Banur is about 25 to 30 km from Chandigarh via Zirakpur on NH-7 (or via Airport Road and NH-205A). Driving takes 45 to 75 minutes for a loaded truck, so homes up to 3 BHK are packed, moved and unloaded on the exact same day.",
  },
  {
    q: "What is the car and bike transport cost from Chandigarh to Banur?",
    a: "Two-wheeler transport costs ₹1,500 to ₹3,500 wrapped inside your household truck or on a standalone pickup. Door-to-door car shifting costs ₹3,000 to ₹5,000 via insured driver or single-car carrier, with RC, insurance and PUC checked before pickup.",
  },
  {
    q: "Is Azizpur Toll Plaza or an e-way bill charged on Chandigarh to Banur moves?",
    a: "No e-way bill is needed for used household goods under CBIC CGST Rule 138(14). Trucks taking NH-7 cross the Azizpur Toll Plaza (FASTag mandatory); any toll charge is stated upfront inside your written quotation.",
  },
  {
    q: "Do you handle Chitkara University student PG and hostel shifting near Banur?",
    a: "Yes. We regularly move student trunks, study tables, coolers, mattresses and scooters between Chandigarh sectors, Mohali, Kharar and PGs or hostels around Chitkara University on the Banur–Rajpura road, with no minimum load.",
  },
  {
    q: "Do you also provide Banur to Chandigarh shifting services?",
    a: "Yes. Trans Cargo runs two-way household, student and office relocations between Banur and every Chandigarh sector, Mohali, Zirakpur and Panchkula at the same transparent rates and same-day schedule.",
  },
];
