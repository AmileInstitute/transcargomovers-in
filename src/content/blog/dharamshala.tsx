import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Live version of this post (transcargomovers.in): intent (charges, process, tips); its price figures differ from
 *   the published Dharamshala table, so only the table in src/content/cities/pricing.ts (DHARAMSHALA_PRICES) is used.
 *   The live post also names April to June as tourist season, when transport is harder to book (owner to confirm).
 * - "The drive from Chandigarh takes most of a day": the owner's earlier /dharamshala copy.
 * - Lower town about 1,200 m, McLeod Ganj about 1,830 m; about 252 km from Chandigarh on NH-503 (HPTDC; district
 *   administration lists 255 km); about 3,000 mm of rain a year, August averaging over 940 mm (IMD normals
 *   1991-2020, Dharamshala). All as cited on /dharamshala.
 * - 17 Aug 2025: trucks and heavy vehicles banned from 6 pm on the Dharamshala-McLeod Ganj bypass; Kotwali Bazaar
 *   one-way 10:30 am to 8 pm except Mondays and market holidays (The Tribune, as cited on /dharamshala).
 * - 12 Aug 2025: Khara Danda road, the shortcut to McLeod Ganj, blocked by a landslide; water supply disrupted in
 *   Ramnagar and Shamnagar; bus services suspended on many routes (The Tribune, "Monsoon nightmare: Dharamsala faces
 *   Rs 12 crore infra damage").
 * - 26 Aug 2025: sections of NH-503 between the War Memorial and McLeod Ganj caved in; Kotwali Bazaar route called the
 *   last surviving link to McLeod Ganj, Bhagsunag, Naddi and Dharamkot (The Tribune, "Hopes sinking...").
 * - SERP check (US-based search tool), "packers and movers Dharamshala charges tips moving guide": results were
 *   national price guides (AssureShift, Porter) and out-of-area vendor pages; none gave Dharamshala-specific advice.
 *   Gaps covered here: preparing a home for a rain move, packing for hill roads, upper-town access, what to ask.
 */

export const dharamshalaGuide: BlogContent = {
  slug: "best-packers-and-movers-services-in-dharamshala-charges,-process-&-tips-2026",
  metaTitle: "Moving to Dharamshala: Hill-Route Guide and Tips (2026)",
  metaDescription:
    "How to plan a move to Dharamshala or McLeod Ganj: rain-proofing the house, packing for 250 km of hill road, upper-town access and what to ask a mover.",
  h1: "Moving to Dharamshala: a hill-route guide with charges and tips",
  lead: "A move to Dharamshala is planned around two things: the rain, which tops 3,000 mm a year and peaks in July and August, and the 600 m climb from the lower town to McLeod Ganj, where trucks are off the bypass from 6 pm. Pick October or November if you can, pack for a full day of hill road, and get a quote that says how the goods reach the door. A 1 BHK within Dharamshala costs about ₹6,000 to ₹15,000.",
  excerpt:
    "Rain-proofing your home, packing for the hill road, getting goods up to McLeod Ganj and the questions to ask a mover before a Dharamshala move.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/truck-highway.webp",
    alt: "Trans Cargo truck on a highway through the hills",
  },

  sections: [
    {
      id: "date",
      title: "Pick the date before you pick the mover",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              In Dharamshala, fix the date first, because it decides how much else needs planning. The town gets around 3,000 mm of rain in a normal year, and July and
              August bring well over 850 mm each. In the 2025 monsoon the Khara Danda shortcut to McLeod Ganj was
              blocked by a landslide, sections of NH-503 below McLeod Ganj caved in, and the Kotwali Bazaar road was
              left as the main link to the upper town for a while.
            </>,
            <>
              October and November are dry and the roads are usually clear. March is workable, though April to June
              is the tourist season, when hotels fill up and vehicles are booked further ahead. If your posting or lease forces a monsoon date, the rest of this guide is mostly
              for you. For local rates, areas and truck timings, see our{" "}
              <A href="/dharamshala">Dharamshala and McLeod Ganj moving rates and local truck rules</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "monsoon-prep",
      title: "Preparing a house for a move in the rain",
      intro: "Water does more damage on a hill move than the road does. These steps keep it out of the cartons.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Clear one dry room near the door as a staging area. Packed cartons wait there, off the floor, on planks or a tarpaulin.",
            "Ask for mattresses, sofas and upholstered chairs to go in plastic sheeting or stretch film before any outer layer.",
            "Put clothes, bedding and books in plastic bags inside their cartons, so a wet box does not mean wet contents.",
            "Keep old towels and a mop at both doors for the crew's shoes and the floor.",
            "Empty and dry the fridge and washing machine a full day ahead. Damp inside a closed appliance smells by the time it arrives.",
            "Check the new house for seepage, roof leaks and drain blockages before the goods arrive, not after.",
            "If the new home is in Ramnagar, Shamnagar or another area where supply was hit in 2025, fill a few buckets before moving day.",
          ],
        },
      ],
    },
    {
      id: "packing",
      title: "Packing for 250 km of hill road",
      intro: "The trip from Chandigarh takes most of a day, with long climbs and constant bends after Una. Loads shift on turns, so the packing has to hold everything in place.",
      blocks: [
        {
          kind: "table",
          caption: "How to pack common items for the road to Dharamshala",
          head: ["Item", "What works on hill roads"],
          rows: [
            ["Glass, crockery, idols", "Wrapped one by one and packed on edge, with crushed paper filling every gap so nothing rattles on the bends."],
            ["Fridge", "Kept upright all the way, door taped shut, and left standing for a few hours after delivery before it is switched on."],
            ["Wardrobes and beds", "Dismantled, with bolts in a labelled bag taped to the frame. Flat panels load lower and do not tip."],
            ["TV and computer", "In the original box if you still have it, or a padded carton marked with the screen side."],
            ["Plants", "Watered two days before, not on the day, so the pot is lighter and does not leak onto other cartons."],
            ["Heavy cartons", "Kept small. A carton of books should be a weight one person can carry up steps, because many homes here are reached by steps."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Ask for{" "}
              <A href="/packing-moving-services">multi-layer packing that stands up to rain and hill bends</A> on
              anything you cannot replace. If your move continues past Dharamshala or starts lower down the valley,{" "}
              <A href={blogHref("packers-and-movers-in-kangra")}>planning a Kangra valley house move around the rain</A>{" "}
              covers the town at the foot of the hill.
            </>,
          ],
        },
      ],
    },
    {
      id: "mcleod-ganj",
      title: "Getting your goods up to McLeod Ganj",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Finish by daylight",
              text: "Heavy vehicles have been barred from the McLeod Ganj bypass from 6 pm since August 2025. A truck coming from Chandigarh therefore leaves early or unloads the next morning, never late in the evening.",
            },
            {
              title: "The last stretch",
              text: "Above McLeod Ganj, in Bhagsunag, Dharamkot and Naddi, roads are narrow. A full-size truck may stop lower down, with the goods moved on in a smaller vehicle.",
            },
            {
              title: "Count the steps",
              text: "Many homes and guest houses sit above or below the road. Tell the mover how many steps there are and how far the carry is. It changes the crew size.",
            },
            {
              title: "Lower town timing",
              text: "Kotwali Bazaar is one-way from 10:30 am to 8 pm except on Mondays and market holidays. Loading in the lower town is easier early in the day.",
            },
          ],
        },
      ],
    },
    {
      id: "ask",
      title: "What to ask a mover before you book",
      intro: "A cheap quote for a hill move often leaves out the parts that cost money on the day. Ask about each of these and get the answers in writing.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Does the price include carrying goods from the road to the door, and up how many steps?",
            "If the truck cannot reach the house, is a smaller vehicle included or charged extra?",
            "How are cartons and furniture covered against rain on the carry from the vehicle?",
            "If a slide closes the road on the way, where does the truck wait, and who pays for the extra day?",
            "Is transit insurance included, and how is a claim made if something arrives wet or broken?",
            "Will the same crew unload and refit beds and wardrobes at the new home?",
          ],
        },
      ],
    },
    {
      id: "moving-day",
      title: "Moving-day checklist",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "The evening before",
              text: "Check the weather and any road closure on NH-503 and the McLeod Ganj roads. Keep your phone charged and the mover's number saved.",
            },
            {
              title: "Morning of loading",
              text: "Walk through each room with the crew lead and agree the inventory. Keep documents, jewellery, medicines and a change of clothes in your own bag.",
            },
            {
              title: "Before the truck leaves",
              text: "Check every room, the loft and the balcony. Take a meter reading and photos of the empty house for your deposit.",
            },
            {
              title: "On the road",
              text: "If you drive up separately, aim to reach before the truck, so someone is there to open the house and guide the vehicle.",
            },
            {
              title: "At the new house",
              text: "Point each carton to its room, check the furniture as it is unwrapped, and note any damage on the delivery receipt before signing.",
            },
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving to Dharamshala",
  faqs: [
    {
      q: "How much do packers and movers charge in Dharamshala?",
      a: "Within Dharamshala, room shifting costs about ₹3,000 to ₹8,000, a 1 BHK flat ₹6,000 to ₹15,000 and a 2 or 3 BHK home ₹12,000 to ₹30,000. Moves in McLeod Ganj and above sit at the top of these ranges because of the climb, the daylight-only loading and the carrying from the road.",
    },
    {
      q: "What is the best time of year to move to Dharamshala?",
      a: "October and November are the best months: dry, with roads usually clear after the monsoon. July and August are the hardest, with well over 850 mm of rain each and a history of landslides on the roads to McLeod Ganj. If you must move then, keep a spare day.",
    },
    {
      q: "Can a moving truck reach McLeod Ganj?",
      a: "Yes, by day. Since August 2025 trucks and heavy vehicles have been barred from the Dharamshala to McLeod Ganj bypass from 6 pm, so upper-town moves start early. Above McLeod Ganj the roads are narrow, and goods may be moved on in a smaller vehicle or carried the last part.",
    },
    {
      q: "How long does a truck take from Chandigarh to Dharamshala?",
      a: "Most of a day. The road is about 252 km through Ropar, Una, Amb, Dehra and Kangra on NH-503, with hill sections after Una. Goods packed in the morning usually arrive the same evening or are unloaded the next morning, especially for McLeod Ganj.",
    },
    {
      q: "How do I protect furniture from rain during a Dharamshala move?",
      a: "Ask for sofas, mattresses and upholstered chairs to be sealed in plastic or stretch film before the outer packing, and for clothes and bedding to go in plastic bags inside cartons. Keep a dry staging room at both houses, and cover the carry from the truck with a tarpaulin.",
    },
  ],
};
