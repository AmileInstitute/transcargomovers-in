import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { MANALI_PRICES, SHIMLA_PRICES, SOLAN_PRICES, TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-12-11):
 * - HP Department of State Taxes & Excise, Toll Policy 2026-27 (notification No. 7-2/2026-EXN-Toll-4016-4048,
 *   effective 01-04-2026 to 31-03-2027, hptax.gov.in PDF): goods vehicle up to 7,500 kg GVW ₹170/day,
 *   7,500–12,000 kg ₹320/day, two-axle 12,000–20,000 kg ₹570/day, three-axle up to 25,000 kg ₹600/day;
 *   paid once at first entry barrier (Parwanoo for Solan/Shimla on NH-5, Garamaura for Mandi/Kullu/Manali).
 * - District Administration Kullu, Manali Entry / Green Tax portal (rohtangpermits.hp.gov.in):
 *   out-of-state goods vehicle ₹500 (valid 7 days, printed slip shown at barrier).
 * - CBIC CGST Rules, Rule 138(14) Annexure item 7 (taxinformation.cbic.gov.in): "Used personal and household
 *   effects" require no e-way bill on interstate movement (Chandigarh UT code 04 to Himachal Pradesh code 02).
 * - Distances & route notes: /solan (69 km on NH-5, four-lane Parwanoo–Solan, Chakki Mor & Datiyar slide spots,
 *   Sanwara FASTag toll), /shimla (116 km on NH-5, >80% houses in old wards off motorable roads, sealed &
 *   restricted roads off Cart Road), /manali (270 km via Kiratpur–Nerchowk four-lane & NH-3, Left Bank road,
 *   Old Manali & Vashisht narrow lanes), all already documented on the site.
 * - Pricing: local Chandigarh rates from PRICING (src/lib/site.ts) and TRICITY_PRICES; Solan, Shimla and Manali
 *   local figures from SOLAN_PRICES, SHIMLA_PRICES and MANALI_PRICES (src/content/cities/pricing.ts); intercity
 *   hill figures aligned with TRICITY_PRICES Himachal intercity range (₹9,000–₹24,000), MANALI_PRICES
 *   long-distance household range (₹12,000–₹35,000) and top SERP benchmarks.
 */
const HP_TOLL_POLICY = "https://www.hptax.gov.in/public/setpdf/Toll%20Policy%202026_27.pdf";
const MANALI_GREEN_TAX = "https://rohtangpermits.hp.gov.in/ManaliEntry/InformatoryScreen";
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const sol = (label: string) => SOLAN_PRICES.find((p) => p.label === label)?.price ?? "";
const shm = (label: string) => SHIMLA_PRICES.find((p) => p.label === label)?.price ?? "";
const man = (label: string) => MANALI_PRICES.find((p) => p.label === label)?.price ?? "";

const CHD_ROOM = tri("Room or PG shifting");
const CHD_1BHK = chd("1 RK / 1 BHK");
const CHD_2BHK = chd("2 BHK");
const CHD_3BHK = chd("3 BHK");
const SOL_1BHK = sol("1 BHK home");
const SOL_2BHK = sol("2 BHK home");
const SHM_1BHK = shm("1 BHK home");
const SHM_2BHK = shm("2 BHK home");
const MAN_LONG = man("Full household, long distance");

export const chandigarhShimlaManali: BlogContent = {
  slug: "chandigarh-se-shimla-manali-shifting-pahadi-raaston-moving-guide",
  metaTitle: "Hire Packers and Movers Chandigarh: Shimla & Manali Guide",
  metaDescription:
    "Hire packers and movers Chandigarh for Shimla & Manali shifting: 1 BHK & 2 BHK flat shifting costs, NH-5 Solan route, green tax & hill packing guide.",
  h1: "Chandigarh se Shimla & Manali Shifting: Pahadi Raaston ke liye Moving Guide",
  lead: `When you hire packers and movers in Chandigarh for Shimla or Manali shifting, budget ₹9,000–₹14,000 for a 1 BHK and ₹13,000–₹21,000 for a 2 BHK to Shimla (116 km via Solan), or ₹12,000–₹18,000 (1 BHK) and ₹17,000–₹26,000 (2 BHK) to Manali (270 km via Mandi). Local 1 BHK shifting in Chandigarh costs ${CHD_1BHK} and 2 BHK shifting costs ${CHD_2BHK}. Hill moves add closed trucks, five-layer packing, Himachal entry toll (₹170–₹600/day), Manali green tax (₹500) and last-mile stair porterage.`,
  excerpt:
    "Complete hill-route moving guide from Chandigarh to Shimla and Manali: 1 BHK and 2 BHK flat shifting costs, NH-5 via Solan vs NH-3 via Mandi, HP entry tax, pickup transfers and hill packing.",
  updated: "2026-12-11T17:00:00+05:30",
  image: {
    src: "/images/truck-highway.webp",
    alt: "Closed Trans Cargo moving truck climbing a Himachal mountain highway from Chandigarh toward Shimla and Manali",
  },

  sections: [
    {
      id: "why-hire-specialists",
      title: "Why Hire Packers and Movers Chandigarh for Shimla and Manali Hill Moves",
      intro:
        "Moving across flat Tricity sectors is routine; climbing pahadi raaston into Himachal demands closed trucks, tighter load lashing and pre-planned last-mile transfers.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Hiring an unverified roadside tempo for a Chandigarh se Shimla or Manali shift creates three avoidable
              risks. Hairpin bends rock stacked cartons sideways for hours, rubbing through weak boxes. Mountain rain
              or winter mist ruins open-load furniture. And full-size container trucks cannot enter narrow approaches in
              Sanjauli, Old Manali or Vashisht, stranding your belongings on the highway unless a pickup transfer is
              booked ahead.
            </>,
            <>
              When you{" "}
              <A href="/">hire packers and movers Chandigarh</A>{" "}
              teams with weekly Himachal dispatches, every detail—from Sector 15 or Manimajra loading up past{" "}
              <A href="/solan">movers and packers in Solan</A>{" "}
              (69 km on NH-5)—is priced upfront, including tolls, permits and stair crews.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What changes on pahadi raaston moves",
          items: [
            "Closed waterproof trucks instead of open-top tempos",
            "Five-layer hill packing: corrugated sheet, bubble wrap, foam corners, carton and stretch film",
            "Ratchet-belt lashing inside the truck body so beds and appliances stay anchored on curves",
            "Pre-booked Tata Ace or Bolero pickup shuttle for narrow hill lanes and Cart Road restrictions",
          ],
        },
      ],
    },
    {
      id: "cost-breakdown",
      title: "1 BHK Shifting in Chandigarh vs 2 BHK Costing: Local and Hill Rates (2026)",
      intro:
        "Most Himachal moves start from a rented 1 BHK or 2 BHK flat in Chandigarh, Mohali, Panchkula or Zirakpur. Below are transparent 2026 rates comparing 1 BHK flat shifting in Chandigarh with Solan, Shimla and Manali.",
      blocks: [
        {
          kind: "table",
          caption: "1 BHK and 2 BHK shifting charges: Chandigarh local vs Solan, Shimla and Manali (2026)",
          head: [
            "Home size / move type",
            "Chandigarh local",
            "To Solan (69 km)",
            "To Shimla (116 km)",
            "To Manali (270 km)",
          ],
          rows: [
            ["Room / 1 RK (light load)", CHD_ROOM, "₹4,500 – ₹7,500", "₹5,500 – ₹8,500", "₹7,500 – ₹11,500"],
            ["1 BHK flat shifting", CHD_1BHK, "₹7,000 – ₹11,500", "₹9,000 – ₹14,000", "₹12,000 – ₹18,000"],
            ["2 BHK flat shifting", CHD_2BHK, "₹10,000 – ₹16,500", "₹13,000 – ₹21,000", "₹17,000 – ₹26,000"],
            ["3 BHK household", CHD_3BHK, "₹14,000 – ₹23,000", "₹18,000 – ₹28,000", "₹24,000 – ₹35,000"],
            ["Bike / scooter", "₹1,200 – ₹2,500", "₹2,000 – ₹3,500", "₹2,500 – ₹4,500", "From ₹3,500"],
            ["Car transport", "₹2,500 – ₹4,500", "₹4,000 – ₹6,500", "₹5,000 – ₹9,000", "₹7,000 – ₹13,000"],
          ],
          footnote:
            `Indicative 2026 door-to-door quotes covering packing, loading, transport and unloading. Local moves inside Solan run ${SOL_1BHK} (1 BHK) and ${SOL_2BHK} (2 BHK); inside Shimla ${SHM_1BHK} and ${SHM_2BHK}; Manali long-distance ${MAN_LONG}. Confirmed after a free survey.`,
        },
        {
          kind: "cards",
          items: [
            {
              title: `1 BHK flat shifting in Chandigarh (${CHD_1BHK} local | ₹9,000–₹18,000 hills)`,
              text: "Covers one bed, almirah, fridge, washing machine, stove and 10–15 cartons in a Tata Ace or 14-ft truck. Locally done in 3–5 hours; Shimla moves loaded at 6:30 am often deliver the same evening, while Manali delivers next day.",
            },
            {
              title: `2 BHK shifting in Chandigarh (${CHD_2BHK} local | ₹13,000–₹26,000 hills)`,
              text: "Covers two beds, sofa, dining set, wardrobes and 20–30 cartons in a 14-ft to 17-ft closed truck with 3–4 packers for dismantling and refitting. Verify truck parking width at your Shimla or Manali gate before booking.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Only taking essentials up the hill? Our{" "}
              <A href="/household-shifting-services">household shifting service in Chandigarh</A>{" "}
              can split your 2 BHK load, sending daily furniture to Himachal while storing extras locally. Compare{" "}
              <A href={blogHref("what-does-it-actually-cost")}>real packers and movers charges in Chandigarh</A>{" "}
              to see how floors and month-end dates affect pricing.
            </>,
          ],
        },
      ],
    },
    {
      id: "route-guide",
      title: "Pahadi Raaston Route Guide: Chandigarh to Shimla (NH-5) and Manali (NH-3)",
      intro:
        "Understanding where four-lane highways end, where monsoon slides strike and where trucks need permits prevents mid-journey delays.",
      blocks: [
        {
          kind: "table",
          caption: "Chandigarh to Shimla (NH-5) vs Chandigarh to Manali (NH-3)",
          head: ["Factor", "Shimla route (NH-5)", "Manali route (NH-3)"],
          rows: [
            ["Distance", "~116 km (Solan at 69 km)", "~270 km (Mandi 164 km, Kullu 229 km)"],
            ["Highway type", "Four-lane Parwanoo–Solan; widening beyond", "Kiratpur–Nerchowk four-lane tunnels, then NH-3"],
            ["HP entry barrier", "Parwanoo", "Garamaura"],
            ["Key bottlenecks", "Chakki Mor & Datiyar slides; Sanwara FASTag toll", "Pandoh–Aut stretch; July–Oct Kullu apple trucks"],
            ["Delivery window", "Same day (early load) or next morning", "1 to 2 days (climb past Mandi in daylight)"],
            ["Last-mile challenge", "Cart Road permits; stairways in old wards", "Old Manali & Vashisht narrow lanes; Left Bank"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              <strong>NH-5 via Solan to Shimla:</strong> Trucks cross Parwanoo (30 km) onto the four-lane climb past{" "}
              <A href="/solan">Solan</A>{" "}
              (69 km), watching Chakki Mor and Datiyar during rain. In{" "}
              <A href="/shimla">Shimla house shifting</A>, Mall Road and The Ridge prohibit vehicles, Cart Road feeder
              roads require district permits, and over 80% of homes in Lower Bazaar, Kaithu, Ruldhu Bhatta and Phagli
              are reached only by stairs—making step count critical for labour planning.
            </>,
            <>
              <strong>NH-3 via Mandi to Manali:</strong> The Kiratpur–Nerchowk four-lane tunnels bypass older ghats
              before Pandoh and Kullu. Avoid peak July–October fruit-truck gridlocks if possible; see{" "}
              <A href={blogHref("best-time-to-move-to-kullu-manali")}>the best months to move to Kullu and Manali</A>.
              For <A href="/manali">Manali household shifting</A>, Model Town and Gompa Road unload early morning, while
              Old Manali and Vashisht use smaller shuttle pickups.
            </>,
          ],
        },
        {
          kind: "note",
          title: "Solan as a practical staging point on NH-5",
          body: (
            <>
              Because <A href="/solan">Solan</A> sits 69 km from Chandigarh at the end of the four-lane highway and 47
              km below Shimla, faculty, university students and families shifting into Solan or upper Shimla often
              coordinate smaller pickup transfers or split-load drops through our Solan route plan. Within Solan
              town, 1 BHK shifting runs {SOL_1BHK} and 2 BHK shifting runs {SOL_2BHK}.
            </>
          ),
        },
      ],
    },
    {
      id: "hidden-costs-taxes",
      title: "Himachal Entry Tax, Manali Green Tax and Last-Mile Porterage Costs",
      intro:
        "State entry tolls, Manali environmental fees and stair porterage explain most price gaps between Chandigarh movers.",
      blocks: [
        {
          kind: "table",
          caption: "Hill-specific taxes and add-ons to check in your quote",
          head: ["Item", "Rate (2026-27)", "When it applies"],
          rows: [
            ["Himachal entry toll", "₹170 (≤7.5 t) · ₹320 (7.5–12 t) · ₹570 (two-axle)", "Once at first barrier (Parwanoo / Garamaura); valid 24h"],
            ["Manali Green Tax", "₹500 (goods vehicle)", "Out-of-state trucks entering Manali; valid 7 days"],
            ["Pickup shuttle", "₹1,500 – ₹3,500 per trip", "Transferring from 14-ft/17-ft truck to Tata Ace"],
            ["Stair porterage", "₹200 – ₹500 per floor / 25–50 steps", "Non-motorable hill walkways in Shimla or Manali"],
            ["Transit insurance", "1.5% – 3% of declared value", "Covers mountain bends, rain and electronics"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Under the{" "}
              <A href={HP_TOLL_POLICY} target="_blank" rel="noopener">
                HP Toll Policy 2026–27
              </A>{" "}
              (Department of State Taxes &amp; Excise), outside trucks pay state entry toll once on entry and nothing on
              exit. Manali trucks also need a printed ₹500 permit from the{" "}
              <A href={MANALI_GREEN_TAX} target="_blank" rel="noopener">
                Manali Entry Green Tax portal
              </A>
              —see{" "}
              <A href={blogHref("himachal-entry-tax-house-shifting-truck")}>
                Himachal entry tax by truck size
              </A>
              .
            </>,
            <>
              Additionally, under{" "}
              <A href={CBIC_RULE_138} target="_blank" rel="noopener">
                CBIC CGST Rule 138(14) Annexure item 7
              </A>
              , used household effects need zero e-way bill between Chandigarh (04) and Himachal (02). Carry a packing
              list, bilty, ID proof and signed self-declaration per our{" "}
              <A href={blogHref("e-way-bill-household-goods")}>household shifting documents guide</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "hill-packing-checklist",
      title: "Hill-Grade Packing and Seasonal Timing for 1 BHK and 2 BHK Shifting",
      intro:
        "Mountain curves and weather punish weak cartons. Time your move outside monsoon slides and pack for moisture and slopes.",
      blocks: [
        {
          kind: "table",
          caption: "Best windows for Chandigarh to Shimla or Manali moves",
          head: ["Months", "Road condition", "Booking advice"],
          rows: [
            ["Oct to mid-Dec", "Driest roads, post-harvest highways", "Best overall window for Shimla & Manali"],
            ["Apr to mid-Jun", "Clear roads, summer tourist buildup", "Book 2 weeks ahead; unload weekday mornings"],
            ["Jul to Sep", "Monsoon slides, Kullu apple trucks", "Avoid if possible; keep 2 spare days"],
            ["Late Dec to Feb", "Snow in Shimla/Manali; Dec 20–Jan 20 curbs", "Drain appliances; pick clear-sky windows"],
          ],
        },
        {
          kind: "checklist",
          title: "7-point packing checklist for pahadi raaston",
          items: [
            "Wrap TVs, glass and wood corners in corrugated sheets, bubble wrap and stretch film",
            "Keep book and kitchen cartons under 15–18 kg for safe stair carrying",
            "Seal sofas, mattresses and woollens inside waterproof plastic sheeting",
            "Drain washing machines and RO filters 24 hours ahead so water does not freeze",
            "Lash appliances upright against the truck wall using ratchet belts",
            "Carry medicines, warm clothes, chargers and originals in your own car",
            "Store non-essential furniture in Chandigarh if monsoon blocks roads",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Book{" "}
              <A href="/packing-moving-services">multi-layer hill packing services in Chandigarh</A>{" "}
              for fragile kitchens,{" "}
              <A href="/car-transportation-services">car transport to Himachal</A>{" "}
              or{" "}
              <A href="/bike-transportation-services">bike shifting from Chandigarh</A>{" "}
              on the same plan, and{" "}
              <A href="/warehousing-services">climate-controlled storage in Chandigarh</A>{" "}
              if your hill possession date shifts.
            </>,
          ],
        },
      ],
    },
    {
      id: "how-to-hire",
      title: "How to Hire Packers and Movers in Chandigarh Without Getting Overcharged",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Count rooms and hill-end steps",
              text: "Share exact furniture, carton count and steps from the nearest road in Shimla or Manali.",
            },
            {
              title: "Take a free video or home survey",
              text: "A 5-minute survey matches the right truck size (Tata Ace, 14-ft or 17-ft) and crew count.",
            },
            {
              title: "Verify GSTIN and Chandigarh office",
              text: "Confirm a real Tricity address (such as our Manimajra head office) before paying any advance.",
            },
            {
              title: "Lock tolls, shuttles and GST in writing",
              text: "Ensure HP entry toll, Manali green tax, pickup shuttle, stair charges and GST are itemised.",
            },
            {
              title: "Cross-check inventory on delivery",
              text: "Inspect numbered cartons against your signed bilty before clearing final payment.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              <A href="/request-quote">Request a free written quote from Trans Cargo Chandigarh</A>{" "}
              with your pickup sector and Shimla, Solan or Manali drop address for a locked hill-moving plan.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Chandigarh to Shimla & Manali Shifting: FAQs",
  faqs: [
    {
      q: "How much does it cost to hire packers and movers in Chandigarh for Shimla or Manali?",
      a: "Hiring packers and movers in Chandigarh costs roughly ₹9,000–₹14,000 for a 1 BHK and ₹13,000–₹21,000 for a 2 BHK to Shimla. For Manali, plan on ₹12,000–₹18,000 (1 BHK) and ₹17,000–₹26,000 (2 BHK), depending on volume and hill stair access.",
    },
    {
      q: "What is the cost of 1 BHK flat shifting in Chandigarh vs shifting to Shimla or Manali?",
      a: `Local 1 BHK flat shifting in Chandigarh costs ${CHD_1BHK} and finishes in 3–5 hours. Moving a 1 BHK up hill roads costs ₹7,000–₹11,500 to Solan, ₹9,000–₹14,000 to Shimla and ₹12,000–₹18,000 to Manali.`,
    },
    {
      q: "How much does 2 BHK shifting cost from Chandigarh to Shimla or Manali?",
      a: `Local 2 BHK shifting in Chandigarh runs ${CHD_2BHK}. Intercity hill moves cost ₹10,000–₹16,500 to Solan, ₹13,000–₹21,000 to Shimla and ₹17,000–₹26,000 to Manali, including dismantling, five-layer packing, closed truck transport and unloading.`,
    },
    {
      q: "Can a big moving truck enter Shimla or Old Manali streets?",
      a: "Usually not to the doorstep. Mall Road and Cart Road feeder lanes in Shimla are restricted, and Old Manali lanes are narrow. Movers transfer goods into a smaller Tata Ace pickup or use porters for the final steps.",
    },
    {
      q: "Is an e-way bill or Himachal entry tax required for household shifting?",
      a: "Used household goods need no e-way bill under CBIC Rule 138(14). Out-of-state trucks pay Himachal entry toll once (₹170–₹600/day by GVW), and Manali moves add a ₹500 online green tax.",
    },
  ],
};
