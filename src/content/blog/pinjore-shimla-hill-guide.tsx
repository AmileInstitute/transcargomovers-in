import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-12-16):
 * - Distances from Pinjore (22 km from Chandigarh in src/lib/cities.ts): Parwanoo 30 km - 22 km = ~8 km;
 *   Dharampur 51 km - 22 km = ~29 km; Solan 69 km - 22 km = ~47 km; Shimla 116 km - 22 km = ~94 km (as on
 *   /pinjore, /dharampur, /solan, /shimla). Kalka sits ~3-5 km above Pinjore at the foot of the NH-5 climb.
 * - NH-5 road conditions: four-lane Parwanoo-Solan opened Jun 2021; Chakki Mor and Datiyar landslide zones;
 *   Sanwara FASTag-only toll plaza; Shimla old wards (>80% homes off motorable roads) and Cart Road sealed /
 *   restricted road permits (as cited on /solan and /shimla).
 * - HP Toll Policy 2026-27 (Department of State Taxes & Excise, hptax.gov.in PDF): entry toll at Parwanoo barrier
 *   paid once on entry (₹170 up to 7,500 kg GVW, ₹320 for 7.5-12 t, ₹570 for two-axle up to 20 t; valid 24h).
 * - CBIC CGST Rules, Rule 138(14) Annexure item 7 (taxinformation.cbic.gov.in): used personal and household effects
 *   exempt from e-way bill on Haryana-Himachal interstate movement.
 * - Pricing: TRICITY_PRICES (intercity Himachal ₹9,000–₹24,000; 1 BHK local ₹3,500–₹8,000) and SOLAN_PRICES /
 *   SHIMLA_PRICES on /solan and /shimla.
 */
const HP_TOLL_POLICY = "https://www.hptax.gov.in/public/setpdf/Toll%20Policy%202026_27.pdf";
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";

const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const ONE_BHK_LOCAL = tri("1 BHK flat");
const INTERCITY_HIMACHAL = tri("House move to another city");

export const pinjoreShimlaHillGuide: BlogContent = {
  slug: "pinjore-se-solan-shimla-parwanoo-shifting-hill-road-moving-guide",
  metaTitle: "Shifting from Pinjore to Shimla, Solan & Parwanoo: Hill Guide",
  metaDescription:
    "Shifting from Pinjore to Shimla, Solan or Parwanoo on NH-5: hill packing, Kalka monsoon blocks, last-mile hand carry, HP entry tax & booking tips.",
  h1: "Pinjore se Solan, Shimla ya Parwanoo shift kaise karein: hill road moving guide",
  lead: `Shifting from Pinjore to Shimla (~94 km), Solan (~47 km) or Parwanoo (~8 km) climbs NH-5 straight after Kalka, so packing and vehicle planning matter far more than the short distance. A 1 BHK household move up this Himachal corridor typically runs ₹6,000–₹13,500 (inside our ₹9,000–₹24,000 regional range for full homes), requires five-layer moisture-proof packing, load lashing for hairpin bends, a ₹170–₹570 Himachal entry toll at Parwanoo, and a 3 to 7 day advance booking—or 1 to 2 weeks with a spare monsoon day.`,
  excerpt:
    "Complete NH-5 hill-moving guide for shifting from Pinjore and Kalka to Parwanoo, Dharampur, Solan and Shimla: five-layer hill packing, monsoon blocks above Kalka, last-mile hand carry and booking timelines.",
  updated: "2026-12-16T10:00:00+05:30",
  image: {
    src: "/images/truck-highway.webp",
    alt: "Closed Trans Cargo moving truck climbing NH-5 above Pinjore and Kalka toward Parwanoo, Solan and Shimla",
  },

  sections: [
    {
      id: "why-pinjore-hill-moves-differ",
      title: "Shifting from Pinjore to Shimla, Solan and Parwanoo: Why Hill Moves Need a Different Plan",
      intro:
        "Pinjore and Kalka sit right where the Chandigarh–Panchkula plains end and the Shivalik climb begins. A truck that feels fine on flat Panchkula sector roads faces sharp gradients, continuous curves and unpredictable hill weather within ten minutes of leaving Kalka.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Whether you are booking <strong>packers and movers Pinjore to Parwanoo</strong> for an industrial or
              defence shift, hiring <strong>packers and movers Pinjore to Solan</strong> for a university or family move,
              or planning full <strong>Kalka to Shimla house shifting</strong>, the first rule is simple: never treat an
              uphill NH-5 move like a local Tricity run. On plain highways, cartons mostly experience gentle forward and
              backward braking. Above Kalka, every hairpin bend pushes tall furniture sideways for one to four hours
              straight, shaking loose drawers, rubbing unguarded wood edges and stressing fridge compressors.
            </>,
            <>
              Working with experienced{" "}
              <A href="/pinjore">packers and movers in Pinjore</A>{" "}
              ensures your goods leave in a closed, waterproof vehicle rather than an open tempo, with every large bed,
              wardrobe and appliance anchored inside the body. If your relocation continues higher up the highway, our{" "}
              <A href="/household-shifting-services">door-to-door household shifting in Himachal</A>{" "}
              handles dismantling in Pinjore or Kalka, safe uphill transit and room-by-room reassembly at your Himachal
              address.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Distance, drive time and delivery plan from Pinjore on NH-5",
          head: ["Destination from Pinjore", "Approx. road distance", "Loaded truck time", "Typical delivery plan"],
          rows: [
            ["Parwanoo (HP entry barrier)", "~8 km (past Kalka)", "25–35 minutes", "Same-day morning or afternoon"],
            ["Dharampur (Kasauli turn)", "~29 km", "1–1.5 hours", "Same-day delivery"],
            ["Solan (end of 4-lane NH-5)", "~47 km", "1.5–2.5 hours", "Same-day delivery"],
            ["Shimla (Cart Road / wards)", "~94 km", "3.5–5 hours", "Same day if loaded by 7 am; else next morning"],
          ],
          footnote:
            `Approximate distances derived from NH-5 corridor benchmarks (Pinjore ~22 km from Chandigarh; Parwanoo 30 km; Dharampur 51 km; Solan 69 km; Shimla 116 km). Local Pinjore 1 BHK shifting runs ${ONE_BHK_LOCAL}, while regional Himachal moves span ${INTERCITY_HIMACHAL}.`,
        },
      ],
    },
    {
      id: "hill-packing-tips",
      title: "Hill Road Moving Tips: How Packing Changes Above Kalka",
      intro:
        "Good hill road moving tips start inside your living room before a single box reaches the truck. Packing for mountain bends requires tighter void-filling, moisture barriers and mechanical strapping.",
      blocks: [
        {
          kind: "table",
          caption: "Plains shifting vs. hill-route packing from Pinjore to Himachal",
          head: ["Item category", "Standard plains packing", "Hill-drive packing for Solan & Shimla"],
          rows: [
            [
              "LED TVs, monitors & glass tops",
              "Single bubble-wrap layer inside carton",
              "Foam sheet on screen + double bubble wrap + corrugated corner caps + upright edge loading",
            ],
            [
              "Wooden beds, almirahs & tables",
              "Moved whole or loosely wrapped",
              "Bolts dismantled and bagged; polished panels covered in foam + corrugated sheets to stop curve friction",
            ],
            [
              "Refrigerator & washing machine",
              "Taped doors in upright position",
              "Defrosted/drained 24h early; drum cushioned; strapped upright with ratchet belts to truck side rails",
            ],
            [
              "Sofas, mattresses & woollens",
              "Basic stretch wrap or cloth cover",
              "Sealed in thick waterproof polythene + stretch film to block Kalka/Shimla mist and sudden showers",
            ],
            [
              "Kitchen crockery & heavy books",
              "Large 25–30 kg cartons",
              "Compact 15–18 kg heavy-duty cartons stuffed tight with crushed paper so nothing rattles or tears on stairs",
            ],
          ],
        },
        {
          kind: "checklist",
          title: "Five essential hill-packing checks before departure",
          items: [
            "Insist on a closed-body container or tarpaulin-locked truck—open tempos expose upholstery to hill rain and dust",
            "Keep cartons under 18 kg so porters can carry them safely up Kalka, Dharampur or Shimla staircases",
            "Tape every cabinet drawer and fridge door shut, then wrap the full body in stretch film",
            "Verify ratchet-belt lashing inside the truck before the vehicle leaves Pinjore or Kalka",
            "Carry jewellery, original papers, medicines and laptops in your own car rather than the goods truck",
          ],
        },
      ],
    },
    {
      id: "monsoon-and-route-issues",
      title: "Monsoon Road Issues Above Kalka and NH-5 Bottlenecks",
      intro:
        "Even though the Parwanoo–Solan stretch became four-lane in 2021, heavy monsoon spells from July to September still disrupt household shifting in Himachal right above Kalka.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Ten minutes past Pinjore, trucks cross Kalka and climb past the Parwanoo entry barrier onto NH-5. Two
              geologically fragile zones—<strong>Chakki Mor</strong> and <strong>Datiyar</strong> below{" "}
              <A href="/dharampur">Dharampur on the Kalka–Shimla highway</A>—regularly narrow to single-lane traffic or
              close temporarily after heavy rain due to rockfalls and slope slips. At Saproon near{" "}
              <A href="/solan">Solan</A>, ongoing slope-protection work can also hold heavy vehicles during wet weeks.
            </>,
            <>
              If your move turns off NH-5 at Dharampur toward Kasauli, Garkhal junction and Sanawar have single-lane
              stretches where large 17-ft trucks cannot pass oncoming buses. Also note that the{" "}
              <strong>Sanwara toll plaza</strong> between Parwanoo and Solan accepts FASTag only, and any outside-state
              goods truck pays the{" "}
              <A href={HP_TOLL_POLICY} target="_blank" rel="noopener">
                HP Toll Policy 2026–27
              </A>{" "}
              entry toll once at the Parwanoo barrier (₹170/day up to 7,500 kg GVW, ₹320 up to 12,000 kg GVW, ₹570 for
              two-axle trucks, valid 24 hours). For a full route breakdown further up the hills, see our{" "}
              <A href={blogHref("chandigarh-se-shimla-manali")}>
                Chandigarh to Shimla and Manali hill moving guide
              </A>{" "}
              and{" "}
              <A href={blogHref("himachal-entry-tax")}>Himachal entry tax guide by truck weight</A>.
            </>,
          ],
        },
        {
          kind: "note",
          title: "Monsoon & paperwork rule to remember",
          body: (
            <>
              Between July and September, always book with one spare buffer day and dispatch from Pinjore by 7:00 am
              after checking morning highway updates. On the paperwork side, under{" "}
              <A href={CBIC_RULE_138} target="_blank" rel="noopener">
                CBIC CGST Rule 138(14) Annexure item 7
              </A>
              , used household goods need no e-way bill when crossing from Haryana/Pinjore into Himachal Pradesh—just
              carry your packing list, signed self-declaration, ID proof and the mover&apos;s consignment note.
            </>
          ),
        },
      ],
    },
    {
      id: "last-mile-and-booking",
      title: "Last-Mile Hand Carry in Shimla & Solan and When to Book",
      intro:
        "On a Pinjore-to-Shimla move, the highway drive is often smoother than the final hundred metres from Cart Road to your front door.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Last-mile hand carry & Cart Road restrictions",
              text: (
                <>
                  In <A href="/shimla">Shimla</A>, Mall Road and The Ridge prohibit motor vehicles, Cart Road feeder
                  lanes require district permits, and in Lower Bazaar, Kaithu, Ruldhu Bhatta and Phagli more than 80% of
                  houses sit off motorable roads. Movers transfer goods to a compact pickup or carry cartons by hand up
                  stairs—so counting steps beforehand avoids moving-day disputes.
                </>
              ),
            },
            {
              title: "Kalka & Parwanoo narrow-lane shuttles",
              text: "Steep, narrow lanes on the Kalka side or hillside colonies in Parwanoo and Dharampur often cannot fit a 14-ft or 17-ft lorry. Booking a Tata Ace or Bolero pickup keeps door-to-door loading smooth without blocking neighbour gates.",
            },
            {
              title: "How many days ahead should you book?",
              text: "Book 3 to 7 days in advance for off-peak weekday moves from Pinjore to Parwanoo or Solan. During peak transfer months (March to May and October to November), university admissions in Solan (July–August), or monsoon weeks, lock your slot 1 to 2 weeks early.",
            },
            {
              title: "Early-morning dispatch for same-day delivery",
              text: "Starting packing at 6:30–7:00 am in Pinjore lets a 1 BHK or 2 BHK reach Parwanoo, Dharampur or Solan by afternoon—and lets Shimla trucks climb before evening traffic or winter peak-hour restrictions (Dec 20–Jan 20).",
            },
          ],
        },
        {
          kind: "steps",
          items: [
            {
              title: "Send Pinjore pickup and Himachal drop details",
              text: "Share your Pinjore/Kalka sector, exact Himachal road/ward, step count from the nearest motorable point and a short room video.",
            },
            {
              title: "Lock truck size, Parwanoo toll and porterage in writing",
              text: "Confirm whether a pickup shuttle or stair-carrying crew is included so there are zero surprise surcharges at delivery.",
            },
            {
              title: "Prep appliances and day-one essentials",
              text: "Defrost the fridge, drain the washing machine, pack a first-night bag (warm layers, kettle, chargers, medicines) and inspect items on delivery.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Ready to plan your uphill move? Start by checking{" "}
              <A href="/pinjore">our Pinjore and Kalka moving page</A>{" "}
              or{" "}
              <A href="/request-quote">request a fixed written quote</A>{" "}
              for shifting from Pinjore to Parwanoo, Dharampur, Solan or Shimla.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Shifting from Pinjore to Shimla, Solan & Parwanoo: FAQs",
  faqs: [
    {
      q: "How far is Shimla, Solan and Parwanoo from Pinjore by road?",
      a: "On NH-5 from Pinjore, Parwanoo is about 8 km (past Kalka), Dharampur is about 29 km, Solan is about 47 km and Shimla is about 94 km. Parwanoo and Solan moves finish the same day; Shimla moves finish the same evening if loaded early morning, or the next morning.",
    },
    {
      q: "How much does shifting from Pinjore to Solan or Shimla cost?",
      a: "Within Pinjore and Kalka, a 1 BHK costs ₹3,500–₹8,000. Moving uphill into Himachal typically runs ₹6,000–₹13,500 for a 1 BHK and within ₹9,000–₹24,000 for larger regional household moves, depending on volume, hill packing, Parwanoo entry toll and destination stair count.",
    },
    {
      q: "Why does hill-road packing differ from regular shifting in Pinjore?",
      a: "Continuous hairpin bends above Kalka tilt stacked boxes sideways for hours. Hill moves require five-layer wrapping (foam, bubble wrap, corrugated sheets, waterproof stretch film), dismantled furniture corners, compact <18 kg cartons and ratchet-belt lashing inside a closed truck.",
    },
    {
      q: "What happens if a landslide blocks NH-5 above Kalka during monsoon?",
      a: "Chakki Mor and Datiyar above Parwanoo can narrow or close during July–September rains. Reliable movers check morning highway advisories before leaving Pinjore, use closed waterproof trucks and schedule one buffer day during monsoon weeks.",
    },
    {
      q: "How early should I book packers and movers from Pinjore to Shimla?",
      a: "Book 3 to 7 days ahead in normal months, and 1 to 2 weeks ahead during March–May, October–November, July university admissions in Solan, or monsoon weeks so the right closed truck and stair-carrying crew are reserved.",
    },
  ],
};
