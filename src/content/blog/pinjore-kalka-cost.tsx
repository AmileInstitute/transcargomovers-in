import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-12-17):
 * - Published Pinjore, Panchkula & tricity rates: TRICITY_PRICES (src/content/cities/pricing.ts, shown on /pinjore
 *   and /panchkula) and PRICING (src/lib/site.ts, Chandigarh local 1 BHK ₹4,000–₹8,000, 2 BHK ₹7,000–₹12,000,
 *   3 BHK ₹10,000–₹16,000): Room/PG ₹1,500–₹4,000; 1 BHK ₹3,500–₹8,000; 2 or 3 BHK ₹6,500–₹15,000; Regional
 *   intercity ₹9,000–₹24,000; Office ₹12,000–₹42,000; Car ₹4,500–₹16,000; Bike ₹1,500–₹5,500.
 * - Distances: Pinjore to Panchkula ~10–12 km; Pinjore to Chandigarh ~22 km; Kalka sits ~3–5 km above Pinjore
 *   (src/lib/cities.ts, /pinjore, /panchkula).
 * - Per-floor staircase charge (₹200–₹500/floor) and summer peak surcharge (15–25% Apr–Jun): cost-guide.tsx.
 * - CBIC CGST Rule 138(14) Annexure item 7 (taxinformation.cbic.gov.in): used household effects exempt from e-way
 *   bill across Haryana–Chandigarh–Punjab–Himachal borders.
 * - National Consumer Helpline 1915 (consumerhelpline.gov.in): official grievance portal for inflated/hidden bills.
 */
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";
const CONSUMER_HELPLINE = "https://consumerhelpline.gov.in/";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";

const ROOM_LOCAL = tri("Room or PG shifting");
const ONE_BHK_LOCAL = tri("1 BHK flat");
const TWO_THREE_LOCAL = tri("2 or 3 BHK flat");
const TWO_BHK_CHD = chd("2 BHK");
const THREE_BHK_CHD = chd("3 BHK");
const INTERCITY_REGION = tri("House move to another city");
const CAR_INTERCITY = tri("Car transport");
const BIKE_INTERCITY = tri("Bike transport");

export const pinjoreKalkaCost: BlogContent = {
  slug: "packers-and-movers-cost-in-pinjore-kalka-rate-guide",
  metaTitle: "Packers and Movers Charges in Pinjore & Kalka (2026 Rates)",
  metaDescription:
    "Packers and movers charges in Pinjore & Kalka 2026: 1 BHK (₹3,500–₹8,000), 2 BHK rates, Pinjore to Panchkula & Chandigarh cost, hidden fees & saving tips.",
  h1: "Packers and movers cost in Pinjore & Kalka 2026: 1 BHK, 2 BHK rate guide aur paise bachane ke tips",
  lead: `Packers and movers charges in Pinjore and Kalka in 2026 run ${ROOM_LOCAL} for a single room, ${ONE_BHK_LOCAL} for 1 BHK shifting, and ${TWO_THREE_LOCAL} for a 2 BHK or 3 BHK move within Pinjore, Kalka, Panchkula (~10–12 km) or Chandigarh (~22 km). Regional intercity moves into Himachal or Punjab cost ${INTERCITY_REGION}. Final quotes rise with upper floors without a lift, narrow Kalka steps, multi-layer hill packing and month-end demand—and you save 15% to 25% by booking mid-month weekdays outside April–June.`,
  excerpt:
    "Complete 2026 house shifting cost guide for Pinjore and Kalka: 1 BHK and 2 BHK shifting charges, Pinjore to Panchkula and Chandigarh rates, hidden-fee traps and practical ways to save.",
  updated: "2026-12-17T10:00:00+05:30",
  image: {
    src: "/images/survey.webp",
    alt: "Trans Cargo consultant inspecting living room furniture during a Pinjore house shifting rate survey",
  },

  sections: [
    {
      id: "rate-table",
      title: "Packers and Movers Charges in Pinjore and Kalka: 2026 Rate Card",
      intro:
        "Because Pinjore and Kalka border Panchkula and sit just 22 km from Chandigarh, local moves here share the Tricity pricing band—until a move climbs into Himachal Pradesh or faces steep Kalka stairs.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              When comparing <strong>house shifting cost in Pinjore</strong> or checking{" "}
              <strong>packers and movers rates in Kalka</strong>, always separate local plains runs from uphill routes.
              Booking local <A href="/pinjore">packers and movers in Pinjore</A> for a shift inside HMT, Pinjore town,
              Amravati Enclave, DLF Valley or across to{" "}
              <A href="/panchkula">house shifting in Panchkula</A> keeps truck travel under 30 minutes, so packing
              volume and stair floors drive most of the bill.
            </>,
          ],
        },
        {
          kind: "price",
          caption: "2026 Pinjore & Kalka shifting rates: local, Panchkula, Chandigarh & regional routes",
          labelHeading: "Home / Move Size",
          rows: [
            {
              label: "Room / PG shifting (within Pinjore–Kalka)",
              price: ROOM_LOCAL,
              note: "Small pickup, 4–10 cartons, single bed or desk",
            },
            {
              label: "1 BHK shifting charges Pinjore / Kalka",
              price: ONE_BHK_LOCAL,
              note: "Local Pinjore, Kalka, Panchkula or Chandigarh",
            },
            {
              label: "2 BHK shifting (Pinjore to Panchkula / Chandigarh)",
              price: `${TWO_BHK_CHD} (within ${TWO_THREE_LOCAL})`,
              note: "14-ft truck, 3–4 packers, dismantling & refitting",
            },
            {
              label: "3 BHK house shifting",
              price: `${THREE_BHK_CHD} (within ${TWO_THREE_LOCAL})`,
              note: "Full household with heavy appliances",
            },
            {
              label: "Regional intercity move (Punjab, Haryana or Himachal)",
              price: INTERCITY_REGION,
              note: "Solan, Shimla, Ambala, Patiala, Ludhiana",
            },
            {
              label: "Car / Bike transport (other cities)",
              price: `${CAR_INTERCITY} (car) · ${BIKE_INTERCITY} (bike)`,
              note: "Local tricity add-ons priced lower on same truck",
            },
          ],
          footnote:
            "Indicative 2026 figures matching our published Pinjore and Panchkula rate cards. Every booking gets a free survey and fixed written quotation before loading.",
        },
        {
          kind: "cards",
          items: [
            {
              title: `1 BHK shifting charges in Pinjore (${ONE_BHK_LOCAL})`,
              text: "A 1 BHK with one bed, almirah, fridge, washing machine and 10–15 cartons fits a Tata Ace or Bolero pickup. Within Pinjore, Kalka or down to Panchkula, the shift completes in 3 to 5 hours.",
            },
            {
              title: `Pinjore to Chandigarh shifting cost (${ONE_BHK_LOCAL} for 1 BHK | ${TWO_BHK_CHD} for 2 BHK)`,
              text: (
                <>
                  At ~22 km via the Panchkula–Madhya Marg corridor, Pinjore to Chandigarh finishes the same day. See how
                  these compare with <A href={blogHref("what-does-it-actually-cost")}>Chandigarh local shifting rates</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "what-increases-cost",
      title: "What Increases House Shifting Cost in Pinjore and Kalka?",
      intro:
        "Two families with identical 2 BHK flats can receive quotes ₹4,000 apart. Four ground realities in the Pinjore–Kalka belt explain why.",
      blocks: [
        {
          kind: "table",
          caption: "Cost drivers in Pinjore, Kalka and township moves",
          head: ["Factor", "Why it changes the rate", "Typical impact on bill"],
          rows: [
            [
              "Upper floors without a lift",
              "Older Pinjore colonies, HMT quarters and Panchkula kothis require carrying heavy beds down tight stairs",
              "Often ₹200–₹500 per floor for heavy furniture",
            ],
            [
              "Kalka slopes & long-carry distance",
              "Where a 14-ft truck stops on the main road, loaders hand-carry cartons 40–100 metres up steps",
              "Adds 1–2 extra helpers or a small pickup shuttle",
            ],
            [
              "Plain tricity vs. hill highway",
              "Moving down to Panchkula is fast; climbing above Kalka to Solan/Shimla slows trucks and needs five-layer wrapping",
              "Extra packing layers + Parwanoo HP toll (₹170–₹570)",
            ],
            [
              "Township lift & gate windows",
              "Amravati Enclave and DLF Valley allow moves only in fixed hours; waiting crews cost extra labour",
              "Preventable ₹500–₹1,500 delay if NOC/lift isn't pre-booked",
            ],
            [
              "Peak transfer & summer rush",
              "April–June school admissions, postings and month-end dates (28th–3rd) tighten truck supply",
              "15% to 25% higher than mid-month off-season dates",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you are hiring <strong>Pinjore to Panchkula packers and movers</strong> for a Sector 20 society flat or a
              kothi in Sectors 2–17, check both ends before requesting estimates: staircase width in older kothis decides
              whether wardrobes must be dismantled inside the room, while society gates decide parking distance.
            </>,
          ],
        },
      ],
    },
    {
      id: "compare-quotes-hidden-fees",
      title: "How to Compare Quotes and Avoid Hidden Charges in Pinjore",
      intro:
        "A ₹3,200 verbal estimate for a 2 BHK almost always hides stair fees, packing material, GST or unloading labour that surface once your sofa is already inside the truck.",
      blocks: [
        {
          kind: "checklist",
          title: "Six line items every written Pinjore quote must state clearly",
          items: [
            "Exact vehicle type (Tata Ace, Bolero pickup, 14-ft or 17-ft closed truck) and crew count",
            "Packing materials included (cartons, bubble wrap, foam, stretch film) vs. extra for fragile TVs/glass",
            "Dismantling and reassembly of bolted beds, dining tables and modular wardrobes",
            "Floor/staircase carry and long-carry charges if the truck cannot park at the gate",
            "Whether GST, highway tolls (or Parwanoo HP entry toll) and transit insurance are included or separate",
            "Total fixed payable amount—no open-ended 'extra at actuals' for regular loading",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Watch out for fake &ldquo;border e-way bill fees&rdquo; too. Even though moving from Pinjore (Haryana, GST
              code 06) to Chandigarh (04) or Punjab (03) crosses a state line,{" "}
              <A href={CBIC_RULE_138} target="_blank" rel="noopener">
                CBIC CGST Rule 138(14) Annexure item 7
              </A>{" "}
              exempts used personal and household effects from e-way bills completely. And always verify a real local
              office and written bill so you have clear recourse under the{" "}
              <A href={CONSUMER_HELPLINE} target="_blank" rel="noopener">
                National Consumer Helpline (1915)
              </A>{" "}
              if any operator tries to demand extra cash mid-transit. For a step-by-step comparison method, see our{" "}
              <A href={blogHref("how-to-get-the-best-quote")}>guide to getting the best written moving quote</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "save-money-tips",
      title: "Off-Season Booking & Practical Tips to Lower Your Shifting Bill",
      intro:
        "You do not need to gamble on an uninsured tempo to cut moving costs in Pinjore or Kalka. Small planning choices cut 15% to 30% off legitimate quotes.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Book mid-month weekdays (10th to 20th) outside April–June",
              text: (
                <>
                  Month-ends and summer school holidays push rates up 15–25%. Booking a Tuesday–Thursday slot in
                  quieter months gives you better truck availability and lower quotes—see{" "}
                  <A href={blogHref("reasons-why-moving-during-the-off-season")}>
                    why off-season shifting saves money
                  </A>
                  .
                </>
              ),
            },
            {
              title: "Declutter heavy low-value items before the survey",
              text: "Old desert coolers, damaged study tables and unused trunks inflate truck size from a Tata Ace to a 14-ft lorry. Selling or donating them before the survey drops the quote immediately.",
            },
            {
              title: "Pack clothes, books and dry linen yourself",
              text: "Using your own suitcases, duffels and zip bags for clothes and bedding saves carton and labour cost—leave fragile kitchen crockery, LED TVs and glass furniture to trained packers.",
            },
            {
              title: "Bundle your bike or car on the same booking",
              text: "Shipping a scooter inside the same household truck (or adding car transport on one quote) avoids paying two separate pickup minimums.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Want an exact number for your home? Share photos or a quick room video on{" "}
              <A href="/request-quote">our free moving quote form</A>, or compare full service details on{" "}
              <A href="/pinjore">our Pinjore and Kalka page</A> and{" "}
              <A href="/panchkula">our Panchkula movers page</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Packers and Movers Charges in Pinjore & Kalka: FAQs",
  faqs: [
    {
      q: "What are the 1 BHK shifting charges in Pinjore and Kalka?",
      a: `Local 1 BHK shifting charges in Pinjore and Kalka (including moves down to Panchkula or Chandigarh) typically cost ${ONE_BHK_LOCAL}, covering basic packing, a small pickup or mini truck, loading and unloading. Upper floors without a lift or uphill Himachal routes increase the rate.`,
    },
    {
      q: "How much does a 2 BHK house shift cost from Pinjore to Chandigarh or Panchkula?",
      a: `A 2 BHK shift from Pinjore to Panchkula (~10–12 km) or Chandigarh (~22 km) generally falls between ${TWO_BHK_CHD} (inside our ${TWO_THREE_LOCAL} 2–3 BHK tricity range), including furniture dismantling, wrapping, 14-ft truck transport and refitting.`,
    },
    {
      q: "Why are packers and movers rates in Kalka sometimes higher than Pinjore?",
      a: "Kalka sits on sloping ground where older colonies have steep stairs and narrow streets that a 14-ft truck cannot enter. Extra loaders for hand-carrying goods 50–100 metres—or a smaller shuttle pickup—add labour time compared with wide-road Pinjore townships.",
    },
    {
      q: "How can I avoid hidden charges when hiring movers in Pinjore?",
      a: "Ask for a video or home survey, then get an itemised written quote listing truck size, packing material, stair/carry charges, furniture dismantling, tolls and GST. Reject vague quotes that say 'extras at delivery' or ask for fake e-way bill fees.",
    },
    {
      q: "When is the cheapest time to shift house in Pinjore and Kalka?",
      a: "Mid-month weekdays between the 10th and 20th—especially outside the peak April–June transfer and school admission rush—are usually 15% to 25% cheaper and easier to book with your preferred morning slot.",
    },
  ],
};
