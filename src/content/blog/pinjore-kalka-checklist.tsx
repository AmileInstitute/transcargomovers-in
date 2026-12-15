import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-12-18):
 * - Pinjore, Kalka, HMT, Amravati Enclave & DLF Valley locality details: src/content/cities/pinjore.tsx
 *   (Amravati Enclave & DLF Valley gated entry, wider roads & moving-hour rules; HMT township low-rise
 *   houses; Kalka sloping ground with steps & steep narrow lanes; Pinjore bazaar narrow lanes).
 * - Packing, appliance prep (defrost fridge, drain washing machine), day-one bag & township planning:
 *   /pinjore planning checklist & /packing-moving-services.
 * - Rates: TRICITY_PRICES (Room ₹1,500–₹4,000, 1 BHK ₹3,500–₹8,000, 2–3 BHK ₹6,500–₹15,000).
 * - CBIC CGST Rule 138(14) Annexure item 7 (taxinformation.cbic.gov.in): used household goods exempt from
 *   e-way bill across Haryana (06), Chandigarh (04), Punjab (03) & Himachal (02) borders.
 * - Motor Vehicles Act, 1988, Section 47 (indiacode.nic.in): 12-month registration rule when moving a vehicle
 *   from Chandigarh or Punjab permanently into Haryana (Pinjore/Panchkula HR-03/HR-49).
 */
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";
const INDIA_CODE_MV_ACT = "https://www.indiacode.nic.in";

const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const ONE_BHK_LOCAL = tri("1 BHK flat");
const TWO_THREE_LOCAL = tri("2 or 3 BHK flat");

export const pinjoreKalkaChecklist: BlogContent = {
  slug: "pinjore-kalka-townships-house-shifting-checklist",
  metaTitle: "House Shifting Checklist Pinjore, Kalka & Townships (2026)",
  metaDescription:
    "House shifting checklist Pinjore & Kalka: Amravati Enclave & DLF Valley move-in rules, HMT & Kalka narrow lanes, appliance prep & day-one essentials bag.",
  h1: "Pinjore, Kalka aur townships mein house shifting checklist (Amravati Enclave, DLF Valley, HMT)",
  lead: `A complete house shifting checklist for Pinjore, Kalka and nearby gated townships starts 5 days before moving day: take written RWA move-in approval and reserve daytime entry hours in Amravati Enclave or DLF Valley, measure narrow lanes and steps in HMT Pinjore or Kalka for shuttle pickups, defrost fridges and drain washing machines 24 hours ahead, and keep valuables, documents and a day-one bag in your own car. Local moves cost ${ONE_BHK_LOCAL} (1 BHK) and ${TWO_THREE_LOCAL} (2–3 BHK).`,
  excerpt:
    "Practical moving checklist for Pinjore, Kalka, Amravati Enclave, DLF Valley and HMT: society NOC and gate hours, narrow-lane and staircase planning, 24-hour appliance prep and your day-one bag.",
  updated: "2026-12-18T10:00:00+05:30",
  image: {
    src: "/images/doorstep.webp",
    alt: "Trans Cargo mover delivering sealed labelled cartons at a home doorstep in the Pinjore–Kalka belt",
  },

  sections: [
    {
      id: "why-locality-matters",
      title: "Moving to Pinjore, Kalka or Townships: One Checklist Does Not Fit Every Street",
      intro:
        "Pinjore and Kalka hold three very different housing layouts within a 10 km stretch: gated townships on the Panchkula side, low-rise HMT colonies, and Kalka's stepped hillside lanes.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Anyone <strong>moving to Pinjore</strong> quickly notices that a truck plan that works effortlessly in
              modern gated sectors fails completely two kilometres up the road in old Pinjore bazaar or Kalka. Wide
              roads inside Amravati Enclave and DLF Valley let a 14-ft closed truck reach the driveway—but society
              security enforces strict entry windows and lift-protection rules. Meanwhile, older HMT Pinjore quarters
              and Kalka&apos;s sloping railway-town lanes have zero gate barriers yet block large lorries with tight
              turns and steep staircases.
            </>,
            <>
              Using a tailored <strong>house shifting checklist in Pinjore</strong> alongside experienced{" "}
              <A href="/pinjore">packers and movers in Pinjore</A>{" "}
              prevents idle truck waiting charges and last-minute hand-carrying surprises. Whether you book full-service{" "}
              <A href="/household-shifting-services">household shifting from Chandigarh and Panchkula</A>{" "}
              or hire <A href="/packing-moving-services">professional packing and moving support</A>{" "}
              for fragile rooms, working through this timeline keeps moving day under four to six hours.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Access rules across Pinjore, Kalka and Panchkula-side townships",
          head: ["Township / locality", "Road & access layout", "What your checklist must include"],
          rows: [
            [
              "Amravati Enclave (NH-5 Pinjore side)",
              "Gated township with wide roads, independent floors & blocks",
              "RWA/estate office move-in pass, daytime truck entry hours, security ID check, service-area protection",
            ],
            [
              "DLF Valley / Valley Gardens (Panchkula–Pinjore)",
              "Planned low-rise floors & gated residential pockets",
              "Advance society NOC (3–5 days early), fixed loading hours (often 9 am–5 pm), stair/lift corridor padding",
            ],
            [
              "HMT Pinjore & older colony lanes",
              "Low-rise factory township quarters & narrow internal streets",
              "Check overhead cable height and turning radius; use compact Bolero pickup or Tata Ace where lanes tighten",
            ],
            [
              "Old Pinjore Bazaar & Garden colonies",
              "Busy market lanes with parked two-wheelers",
              "Load before 9:30 am to avoid market congestion and keep rear staircases clear",
            ],
            [
              "Kalka town & railway-belt slopes",
              "Sloped ground, narrow alleys and houses reached by steps",
              "Count steps from main road; book extra loaders for hand-carrying and keep cartons under 15–18 kg",
            ],
          ],
        },
      ],
    },
    {
      id: "township-and-lane-rules",
      title: "Amravati Enclave & DLF Valley Rules vs. Kalka & HMT Narrow Lanes",
      intro:
        "Sorting permissions and vehicle sizing 3 to 5 days ahead saves hours of gate arguments and prevents double unloading.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Amravati Enclave Pinjore shifting rules",
              text: "For Amravati Enclave Pinjore shifting, confirm gate-pass formalities, truck entry hours and parking rules with the township office at least 3 days early. Share the vehicle number and driver phone with security the evening before so your crew isn't held at the main boom barrier.",
            },
            {
              title: "DLF Valley Panchkula packers and movers coordination",
              text: "When hiring DLF Valley Panchkula packers and movers for low-rise floors or apartments, check whether Sunday/holiday goods movement is allowed, whether common stair walls need corner padding, and if any refundable society move-in deposit applies.",
            },
            {
              title: "HMT Pinjore house shifting & old lanes",
              text: "For HMT Pinjore house shifting and older colonies near Pinjore Gardens, inspect tight 90-degree lane turns and low internet/cable wires beforehand. A compact closed pickup reaches doors that a 17-ft container cannot enter.",
            },
            {
              title: "Kalka house shifting tips: steps and slopes",
              text: "The most important Kalka house shifting tips come down to footwear, weight and dismantling: pack books and crockery in small cartons, dismantle wide double beds inside bedrooms, and confirm exact step count so enough loaders arrive.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you are shifting across from Chandigarh sectors into Pinjore or Kalka, also check{" "}
              <A href={blogHref("truck-no-entry-timings")}>
                Chandigarh Tricity daytime heavy-truck no-entry timings
              </A>{" "}
              so your vehicle exits sector roads smoothly before rush hour. Moving from a Chandigarh or Panchkula flat
              where possession in Amravati Enclave is delayed by a week? Store packed goods temporarily in{" "}
              <A href="/warehousing-services">secure warehousing near Chandigarh</A>{" "}
              rather than paying double rent.
            </>,
          ],
        },
      ],
    },
    {
      id: "packing-and-appliance-checklist",
      title: "48-Hour Packing & Appliance Checklist (Fridge, Washing Machine & Narrow Lanes)",
      intro:
        "Most transit spills and scratches happen in the final 24 hours when appliances are unplugged too late or heavy boxes tear on staircases.",
      blocks: [
        {
          kind: "checklist",
          title: "Appliance & fragile-packing checklist before the truck arrives",
          items: [
            "Defrost and dry your refrigerator 24 hours ahead; wipe trays dry and tape shelves and doors shut",
            "Drain washing machine inlet/outlet hoses completely and secure the drum/cord against the back panel",
            "Empty water purifiers (RO), desert coolers and flower pots two days early so water never wets cartons",
            "Keep book, tool and utensil cartons under 15–18 kg—essential home shifting tips for narrow lanes and Kalka steps",
            "Bag all bed bolts, TV wall-mount screws and curtain brackets in zip pouches taped straight to the furniture frame",
            "Use individual bubble wrap and vertical edge-loading for kitchen crockery, mirrors and LED TVs",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For fragile plates, glassware and mixer jars, follow our room-by-room{" "}
              <A href={blogHref("how-to-pack-and-move-a-full-kitchen")}>
                guide to packing a full kitchen without breaking anything
              </A>
              , or let our <A href="/packing-moving-services">trained packers handle fragile packing and labelling</A>{" "}
              while you pack clothes and linen in your own suitcases. If you are moving from Chandigarh (UT code 04) or
              Punjab (03) into Pinjore/Kalka (Haryana, code 06), remember that{" "}
              <A href={CBIC_RULE_138} target="_blank" rel="noopener">
                CBIC CGST Rule 138(14) Annexure item 7
              </A>{" "}
              requires no e-way bill for used household effects—just keep our packing list and your signed
              self-declaration per our{" "}
              <A href={blogHref("e-way-bill-household-goods")}>household shifting documents checklist</A>. And if you
              permanently relocate a Chandigarh-registered vehicle into Haryana for over 12 months, verify registration
              rules under Section 47 of the{" "}
              <A href={INDIA_CODE_MV_ACT} target="_blank" rel="noopener">
                Motor Vehicles Act, 1988
              </A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "valuables-and-day-one-bag",
      title: "Valuables, Documents and Your Day-One Essentials Bag",
      intro:
        "Never pack high-value personal items or first-night necessities inside general cartons—unwrapping 25 boxes at 9 pm in a new Pinjore flat is avoidable stress.",
      blocks: [
        {
          kind: "table",
          caption: "What travels in your own car vs. the moving truck",
          head: ["Keep with you (personal car / backpack)", "Goes safely in the moving truck"],
          rows: [
            [
              "Gold jewellery, cash, debit/credit cards, house keys & spare vehicle keys",
              "Numbered cartons of clothes, books, kitchenware and home decor",
            ],
            [
              "Aadhaar, PAN, passport, property sale deed / rent NOC, children's school TCs & mover's bilty",
              "Dismantled beds, wardrobes, dining tables and sofa sets",
            ],
            [
              "Laptops, hard drives, daily prescription medicines & medical files",
              "Defrosted fridge, drained washing machine, microwave & wrapped LED TV",
            ],
            [
              "Day-one bag: bedsheets, towels, toiletries, electric kettle, tea/coffee, snacks, torch & phone chargers",
              "Extra mattresses, steel trunks, coolers and seasonal woollens",
            ],
          ],
          footnote:
            "Important safety note: half-used LPG cylinders and loose petrol/flammable cans cannot ride inside a closed moving truck.",
        },
        {
          kind: "steps",
          items: [
            {
              title: "5 days before: lock RWA hours and truck size",
              text: "Get Amravati Enclave or DLF Valley gate passes, measure HMT/Kalka lane width and book your morning slot.",
            },
            {
              title: "24 hours before: prep appliances and pack the day-one bag",
              text: "Defrost the fridge, drain the washing machine and set your valuables and day-one bag aside in one locked corner.",
            },
            {
              title: "Moving morning: walk through empty rooms and inspect delivery",
              text: (
                <>
                  Take electricity meter and empty-room photos for deposit refund, cross-check numbered cartons on
                  unloading, and <A href="/request-quote">book a free pre-move survey</A> or compare{" "}
                  <A href="/panchkula">Panchkula and nearby sector moving services</A> if your move spans both towns.
                </>
              ),
            },
          ],
        },
      ],
    },
  ],

  faqTitle: "Pinjore, Kalka & Townships House Shifting Checklist: FAQs",
  faqs: [
    {
      q: "Do Amravati Enclave and DLF Valley require prior permission for house shifting?",
      a: "Yes. Both gated townships restrict truck entry to designated daytime hours and ask residents for advance intimation, security gate passes for the crew and vehicle, and careful handling of lifts or common stair corridors. Apply 3 to 5 days before moving day.",
    },
    {
      q: "How do packers handle narrow lanes and steps in Kalka or HMT Pinjore?",
      a: "When a 14-ft or 17-ft truck cannot enter narrow HMT streets or steep Kalka lanes, movers deploy a compact Tata Ace/Bolero pickup shuttle or park at the nearest accessible road and hand-carry <18 kg cartons up the steps.",
    },
    {
      q: "How early should I defrost my fridge and drain my washing machine before shifting?",
      a: "Unplug and defrost your refrigerator 24 hours before moving day so ice melts and trays dry completely. Drain washing machine hoses and water purifiers at least 12 to 24 hours ahead to stop water leaks inside the truck.",
    },
    {
      q: "What should I pack in my day-one bag for a Pinjore or Kalka house shift?",
      a: "Carry cash, jewellery, original IDs, rent/sale papers, laptops, daily medicines, phone chargers, bedsheets, towels, toiletries, basic snacks and an electric kettle in your personal car so you can rest comfortably before unpacking every carton.",
    },
    {
      q: "Is an e-way bill required when moving household goods from Chandigarh to Pinjore?",
      a: "No. Under CBIC CGST Rule 138(14), used personal and household effects need no e-way bill when moving between Chandigarh (UT) and Pinjore/Kalka (Haryana). Simply carry an itemised packing list, ID proof, consignment note and signed self-declaration.",
    },
  ],
};
