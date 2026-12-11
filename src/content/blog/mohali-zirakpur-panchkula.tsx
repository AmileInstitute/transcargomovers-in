import { A } from "@/components/page/Blocks";
import { PRICING } from "@/lib/site";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-12-11):
 * - Mohali sectors, phases (1-11, Sectors 66-91, Aerocity, IT City, Industrial Area Phases 7-8B), society rules,
 *   and shifting charges (Room ₹1,800–₹5,000; 1 BHK ₹4,000–₹10,000; 2 BHK ₹7,000–₹16,000; 3 BHK ₹11,000–₹24,000):
 *   src/content/cities/mohali.tsx and src/content/blog/mohali-vs-chandigarh.tsx.
 * - Zirakpur localities (VIP Road, Patiala Road, Ambala highway side, Baltana, Lohgarh, Peer Muchalla, Gazipur),
 *   society NOC/lift rules, and Tricity pricing: src/content/cities/zirakpur.tsx, src/content/cities/pricing.ts,
 *   and src/content/blog/zirakpur-society.tsx.
 * - Panchkula localities (Sectors 2-12A, 15-17, Sector 20 societies, Mansa Devi Complex Sectors 4-6, trans-Ghaggar
 *   Sectors 23-28, Industrial Area & IT Park Sector 22, Chandimandir), kothi vs society moves, and Tricity pricing:
 *   src/content/cities/panchkula.tsx and src/content/cities/pricing.ts.
 * - Neighbouring tricity towns (Dhakoli, Kharar, New Chandigarh, Dera Bassi, Pinjore): src/lib/cities.ts and
 *   src/content/cities/{dhakoli,kharar,new-chandigarh,dera-bassi,pinjore}.tsx.
 * - Rent bands (2025-2026 tricity rental listings): 1 BHK, 2 BHK and 3 BHK ranges across Zirakpur, Mohali and
 *   Panchkula, plus 1-2 months security deposit and separate society maintenance.
 * - Tenant verification in Punjab (Mohali and Zirakpur): Punjab Police Saanjh portal (https://ppsaanjh.in/).
 * - Chandigarh local rates: PRICING in src/lib/site.ts.
 */

const SAANJH_PORTAL = "https://ppsaanjh.in/";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";

export const mohaliZirakpurPanchkula: BlogContent = {
  slug: "where-to-shift-mohali-zirakpur-or-panchkula-rent-sectors-moving-tips",
  metaTitle: "Where to Shift: Mohali, Zirakpur or Panchkula? (2026)",
  metaDescription:
    "Compare Mohali, Zirakpur and Panchkula before you move: monthly rent by BHK, best sectors and societies, commute, and practical moving tips.",
  h1: "Where to shift: Mohali, Zirakpur or Panchkula? Rent, sectors and moving tips",
  lead: "Choose Zirakpur for the lowest monthly rent and ready high-rise flats, Mohali for IT offices, airport access and wide sectors, and Panchkula for quiet streets, parks and family living. All three sit 10 to 12 km from Chandigarh, so a local move finishes in one day. Here is how their rents, sectors and moving rules compare.",
  excerpt:
    "A plain comparison of Mohali, Zirakpur and Panchkula covering monthly rent by BHK, popular sectors and societies, daily commute, and practical moving tips.",
  updated: "2026-12-11T16:48:00+05:30",
  image: {
    src: "/images/household-shifting.webp",
    alt: "Two Trans Cargo movers in navy uniforms carrying packed cartons through an apartment",
  },

  sections: [
    {
      id: "quick-pick",
      title: "Mohali vs Zirakpur vs Panchkula: how to pick the right town",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              People moving near Chandigarh usually compare three neighbouring towns: Mohali, Zirakpur and Panchkula.
              They sit minutes apart on the map, yet daily life feels quite different in each. One gives you modern
              IT hubs and wide roads, one offers affordable gated apartments, and one gives you calm, green sector
              living.
            </>,
            <>
              Before booking <A href="/">packers and movers Chandigarh</A>, compare the rent, building types and daily
              travel in each area. A short local move across the tricity usually finishes in a single day, but choosing
              the right locality first saves money and stress later.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Mohali, Zirakpur and Panchkula compared at a glance",
          head: ["What matters", "Mohali", "Zirakpur", "Panchkula"],
          rows: [
            [
              "Monthly budget",
              "Mid to high; newer sectors cost more",
              "Lowest entry rent for gated flats",
              "Mid to high; steady sector rates",
            ],
            [
              "Main home types",
              "Kothi floors (Phases 1–11); Airport Road towers",
              "High-rise societies and builder floors",
              "Kothi floors and Sector 20 flats",
            ],
            [
              "Best suited for",
              "IT staff, flyers, young families",
              "Budget renters, first jobs, highway commuters",
              "Families, retirees, defence staff",
            ],
            [
              "Daily traffic",
              "Wide roads; busy Airport Road",
              "Highway access, slow signal crossings",
              "Calm sector roads, light traffic",
            ],
            [
              "Moving-day work",
              "Stairs in phases; lift slots in towers",
              "Society NOC, small lifts, tight lanes",
              "Kothi stairs; fixed Sector 20 hours",
            ],
          ],
          footnote: "Based on typical residential housing and local shifting conditions across the tricity.",
        },
      ],
    },
    {
      id: "rent-comparison",
      title: "Monthly rent in Mohali, Zirakpur and Panchkula",
      intro:
        "Rent depends on whether you pick an unfurnished independent floor or a furnished society flat. Expect one to two months of rent as security deposit, plus monthly society maintenance in gated towers.",
      blocks: [
        {
          kind: "table",
          caption: "Indicative monthly rent by home size (2026)",
          head: ["Home size", "Mohali", "Zirakpur", "Panchkula"],
          rows: [
            ["1 BHK / Studio", "₹9,000 – ₹18,000", "₹6,500 – ₹14,000", "₹8,000 – ₹15,000"],
            ["2 BHK flat or floor", "₹14,000 – ₹25,000", "₹11,000 – ₹22,000", "₹13,000 – ₹24,000"],
            ["3 BHK flat or kothi floor", "₹22,000 – ₹40,000+", "₹18,000 – ₹32,000+", "₹24,000 – ₹45,000+"],
          ],
          footnote:
            "Unfurnished builder floors sit near the lower end; furnished flats in prime gated societies sit near the top.",
        },
        {
          kind: "cards",
          items: [
            {
              title: "Why Zirakpur stays lower",
              text: "High supply along VIP Road and Patiala Road keeps rents 20 to 30 percent lower than Mohali or Panchkula.",
            },
            {
              title: "What drives Mohali rents",
              text: "IT staff and students keep demand high near Airport Road. Older phases cost less if stairs are fine.",
            },
            {
              title: "How Panchkula prices hold",
              text: "Planned sector housing keeps rents steady. Ground-floor kothi homes cost noticeably more than upper floors.",
            },
            {
              title: "Extra monthly charges",
              text: "Gated societies in Zirakpur and Mohali add ₹1,500 to ₹4,000 maintenance monthly; independent homes rarely do.",
            },
          ],
        },
      ],
    },
    {
      id: "mohali-sectors",
      title: "Best sectors and areas in Mohali",
      intro:
        "Mohali blends older Chandigarh-style phases near the border with wide modern sectors stretching toward the airport.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Mohali has two distinct sides. Phases 1 to 11 sit beside Chandigarh and feature independent kothis, green
              belts and busy local markets. Beyond Sector 65, wide roads hold gated towers, colleges and IT offices.
              Whether you plan <A href="/mohali">house shifting across Mohali&apos;s phases and towers</A> for a
              family floor or a 1 BHK flat, each pocket suits a different routine.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Where to live in Mohali by lifestyle and budget",
          head: ["Area / Sector", "Housing style", "Best for"],
          rows: [
            [
              "Phases 1 to 11",
              "Kothis and independent floors, mostly without lifts",
              "Families and students wanting quick access to Chandigarh",
            ],
            [
              "Sectors 66 to 71",
              "Plotted houses mixed with mid-sized societies",
              "Couples wanting balanced rent near Phase 8 offices",
            ],
            [
              "Sectors 76 to 91 & Airport Road",
              "High-rise gated societies with lifts and security",
              "Renters wanting power backup, lifts and covered parking",
            ],
            [
              "Aerocity & IT City",
              "New residential plots, floors and apartments",
              "IT staff and frequent flyers near the airport",
            ],
            [
              "Industrial Area Phases 7 to 8B",
              "Commercial hubs with nearby PGs and flats",
              "Office employees who want a short commute",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For lower rents just outside Mohali, students and young workers often book{" "}
              <A href="/kharar-mohali">affordable flat and PG moves in Kharar</A> around Sunny Enclave and Landran
              Road. Buyers and families seeking brand-new townships on the northern side also check{" "}
              <A href="/new-chandigarh">home shifting to Omaxe and Eco City in New Chandigarh</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "zirakpur-areas",
      title: "Best areas and societies in Zirakpur",
      intro:
        "Zirakpur is the tricity's largest apartment rental market, sitting at the road junction linking Chandigarh, Panchkula and Haryana.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Renters working across the tricity often choose <A href="/zirakpur">society flat relocation in Zirakpur</A>{" "}
              because modern 2 BHK and 3 BHK flats with lifts, parks and guards cost less here. Before finalising a
              flat, check road traffic outside your gate at 9 am and 6:30 pm so daily bottlenecks do not surprise you.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Popular residential belts in Zirakpur",
          head: ["Locality", "What to expect", "Best for"],
          rows: [
            [
              "VIP Road",
              "High-rise societies, cafés, groceries and coaching centres",
              "Young families and professionals wanting walkable daily shops",
            ],
            [
              "Patiala Road",
              "Newer towers and builder floors along a busy corridor",
              "Tenants seeking spacious 2 and 3 BHK flats at fair rent",
            ],
            [
              "Peer Muchalla & Gazipur",
              "Large society clusters bordering Panchkula Sector 20",
              "Panchkula and IT Park commuters on a tighter budget",
            ],
            [
              "Baltana & Lohgarh",
              "Older colonies and builder floors on narrower roads",
              "Budget renters preferring low or zero society maintenance",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Right along Old Ambala Road near Panchkula, many renters prefer{" "}
              <A href="/dhakoli">society flat shifting in Dhakoli</A> for quick border crossings. Further down the
              highway where factories and affordable plots sit,{" "}
              <A href="/dera-bassi">house and industrial moving in Dera Bassi</A> offers much lower housing costs.
            </>,
          ],
        },
      ],
    },
    {
      id: "panchkula-sectors",
      title: "Best sectors and areas in Panchkula",
      intro:
        "Panchkula lies on Chandigarh's eastern border near the Shivalik hills, known for quiet sectors, parks and smooth roads.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              If you want calm streets without highway noise, Panchkula stands out. Its numbered sectors have clean
              parks, good schools and short drives to Chandigarh IT Park and Manimajra. Families planning{" "}
              <A href="/panchkula">home shifting across Panchkula&apos;s sectors and MDC</A> rarely leave once settled.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Where to live in Panchkula by sector",
          head: ["Area / Sector", "Housing style", "Best for"],
          rows: [
            [
              "Sectors 2 to 12A & 15 to 17",
              "Independent kothis rented floor by floor with stairs",
              "Families wanting quiet parks and central markets",
            ],
            [
              "Sector 20",
              "Main cluster of gated group-housing societies with lifts",
              "Families and couples wanting security at mid-range rent",
            ],
            [
              "Mansa Devi Complex (Sectors 4 to 6)",
              "Spacious kothis and modern flats near IT Park",
              "Senior staff and families commuting to IT Park",
            ],
            [
              "Sectors 23 to 28 (Trans-Ghaggar)",
              "Newer sectors across the river with plots and flats",
              "Renters looking for newer homes at slightly softer rates",
            ],
            [
              "Sector 22 & Chandimandir",
              "Close to Industrial Area, IT Park and defence cantonment",
              "Industrial staff and defence families on posting",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Want hillside greenery with lower rent just beyond Panchkula? Look a short drive north at{" "}
              <A href="/pinjore">home relocation in Pinjore near the foothills</A>, which keeps daily Panchkula access
              within reach.
            </>,
          ],
        },
      ],
    },
    {
      id: "commute-lifestyle",
      title: "Commute, power, water and state rules compared",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Commute and bottlenecks",
              text: "Panchkula offers smooth roads and quick IT Park access. Mohali links well to the airport, while Zirakpur sees peak-hour highway jams.",
            },
            {
              title: "Power backup and water",
              text: "Zirakpur and new Mohali towers offer DG backup and steady water. In kothi floors, check inverter setup and tank sharing.",
            },
            {
              title: "Schools and healthcare",
              text: "Panchkula sectors and Mohali phases have established schools and clinics nearby. Zirakpur has daily markets everywhere, with major hospitals close by.",
            },
            {
              title: "Punjab vs Haryana rules",
              text: "Mohali and Zirakpur are in Punjab; Panchkula is in Haryana. Crossing borders changes power boards, water offices and vehicle rules after 12 months.",
            },
          ],
        },
      ],
    },
    {
      id: "moving-tips",
      title: "Shifting charges and practical moving tips",
      intro:
        "Even a short 10 km move hits snags if society lift bookings, truck parking or tenant verification are left late.",
      blocks: [
        {
          kind: "table",
          caption: "Indicative local shifting charges across the tricity",
          head: ["Home size", "Chandigarh", "Mohali", "Zirakpur & Panchkula"],
          rows: [
            ["Room or PG", "Priced by volume", "₹1,800 – ₹5,000", tri("Room or PG shifting")],
            ["1 BHK", chd("1 RK / 1 BHK"), "₹4,000 – ₹10,000", tri("1 BHK flat")],
            ["2 BHK", chd("2 BHK"), "₹7,000 – ₹16,000", `${tri("2 or 3 BHK flat")}*`],
            ["3 BHK", chd("3 BHK"), "₹11,000 – ₹24,000", `${tri("2 or 3 BHK flat")}*`],
          ],
          footnote:
            "Indicative local rates covering packing, loading, transport and unloading. *Published tricity band covers 2 and 3 BHK homes together.",
        },
        {
          kind: "steps",
          items: [
            {
              title: "Book society NOC and service lift early",
              text: "Gated societies in Zirakpur, Mohali towers and Sector 20 Panchkula need 24 to 72 hours' notice, cleared dues, a gate pass and a service-lift slot. Many restrict trucks after 5 or 6 pm.",
            },
            {
              title: "Measure kothi stairs and narrow turns",
              text: "Upper floors in Mohali Phases 1–11 and Panchkula Sectors 2–17 usually have no lift. Measure stair turns for big fridges or sofas, and ask movers to dismantle wardrobes inside.",
            },
            {
              title: "Start loading by 8 am",
              text: "Zirakpur service lanes fill with cars by evening and highway junctions slow down. Starting early lets you finish unloading in daylight.",
            },
            {
              title: "Complete tenant police verification",
              text: (
                <>
                  Renting in Mohali or Zirakpur requires police verification, and societies often check the receipt for
                  gate passes. Submit it online on the{" "}
                  <A href={SAANJH_PORTAL} target="_blank" rel="noopener">
                    Punjab Police Saanjh online portal
                  </A>
                  .
                </>
              ),
            },
            {
              title: "Keep documents and valuables with you",
              text: "Used household goods crossing tricity borders need no e-way bill—just a signed packing list, consignment note and ID copy. Carry cash, jewellery and rent papers yourself.",
            },
          ],
        },
        {
          kind: "checklist",
          title: "Quick checklist before moving day",
          items: [
            "Confirm who pays society shifting fees or refundable lift deposits.",
            "Photograph the lift and lobby before loading and after unloading.",
            "Note final electricity and water meter readings at the old house.",
            "Defrost the fridge and drain the washing machine a day earlier.",
            "Book movers 3 to 7 days ahead, or 10 to 14 days at month-end.",
            "Get a written quote stating floor, dismantling and packing terms.",
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about shifting to Mohali, Zirakpur or Panchkula",
  faqs: [
    {
      q: "Which is cheapest to rent: Mohali, Zirakpur or Panchkula?",
      a: "Zirakpur has the lowest entry rent. A 1 BHK runs ₹6,500 to ₹14,000 and a 2 BHK runs ₹11,000 to ₹22,000—roughly 20 to 30 percent cheaper than Mohali or Panchkula. Check monthly society maintenance separately.",
    },
    {
      q: "Is Mohali or Panchkula better for families?",
      a: "Panchkula suits families wanting calm parks, sector streets and quick Chandigarh IT Park access. Mohali suits families working near Airport Road, Aerocity or IT City who prefer modern gated towers with power backup.",
    },
    {
      q: "Is Zirakpur good for people working in Chandigarh or Mohali?",
      a: "Yes, if you want a modern society flat on a moderate rent budget. VIP Road, Patiala Road and Peer Muchalla offer many choices, though leaving early helps avoid highway traffic.",
    },
    {
      q: "How much does house shifting cost in Mohali, Zirakpur or Panchkula?",
      a: "A local 1 BHK move costs ₹3,500 to ₹8,000 in Zirakpur and Panchkula, and ₹4,000 to ₹10,000 in Mohali. A 2 BHK runs ₹6,500 to ₹16,000 depending on volume, stairs and society timings.",
    },
    {
      q: "Do societies ask for an NOC before shifting?",
      a: "Most gated societies in Zirakpur, Mohali and Sector 20 Panchkula require a gate pass or NOC, cleared dues, the truck number and a lift booking one to three days ahead.",
    },
  ],
};
