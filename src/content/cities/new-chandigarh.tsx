import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { HERO, IMD_NORMALS } from "./images";
import type { CityContent } from "./types";

/*
 * Target keywords: "packers and movers New Chandigarh" (title, lead, H2s, body, FAQ),
 * "packers and movers in New Chandigarh" (H1, lead, H2s, FAQ), with natural variants
 * "movers and packers in New Chandigarh", "packers and movers Mullanpur",
 * "house shifting in New Chandigarh" and "New Chandigarh packers and movers".
 *
 * Geographic & factual notes (verified 2026-12-18):
 * - New Chandigarh (Mullanpur Local Planning Area, SAS Nagar / Mohali district) sits across
 *   Chandigarh's northern boundary near Dhanas and PGIMER, planned by GMADA (Sectors 1 to 27).
 * - Landmarks & townships: Omaxe New Chandigarh, Eco City 1 & 2, DLF Hyde Park Estate,
 *   Medicity (including Homi Bhabha Cancer Hospital & Research Centre), Maharaja Yadavindra
 *   Singh International Cricket Stadium (Mullanpur), and Mullanpur Garibdass village side.
 * - Road corridors: Madhya Marg Extension (Sarangpur–Mullanpur), PR-4 / PR-7 peripheral roads;
 *   about 8–12 km from Sector 17 / PGIMER and ~15 km from Trans Cargo's Manimajra head office.
 * - Climate: IMD 1991–2020 normals for Chandigarh station (immediately adjacent).
 */

export const newChandigarh: CityContent = {
  slug: "/new-chandigarh",
  updated: "2026-12-18",
  metaTitle: "Packers and Movers New Chandigarh | ₹3,500+ | Trans Cargo",
  metaDescription:
    "Packers and movers in New Chandigarh (Mullanpur) for Omaxe, Eco City, DLF Hyde Park & Medicity. 1 BHK ₹3,500+, villa moves & storage. Free quote.",
  h1: "Packers and movers in New Chandigarh",
  lead: "Trans Cargo shifts homes, villas, offices and vehicles across Mullanpur, Omaxe, Eco City 1 & 2, DLF Hyde Park and Medicity, and from New Chandigarh to anywhere in the tricity or India. A local 1 BHK move costs about ₹3,500 to ₹8,000, a 2 BHK ₹6,500 to ₹11,500 and a 3 BHK ₹9,500 to ₹15,000, with short-term storage available if possession slips. Every price is fixed in a written quote after a free survey, with transit insurance on request.",
  points: [
    "Omaxe, Eco City, DLF Hyde Park & Medicity",
    "1 BHK from ₹3,500 · villa & floor protection",
    "About 15 km from our Chandigarh base",
  ],
  image: HERO.loading,
  priceRange: { low: 1500, high: 24000 },
  alsoServes: ["Mullanpur", "Omaxe New Chandigarh", "Eco City"],

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House Shifting in New Chandigarh: Mostly First-Time Township Move-Ins",
      intro:
        "New Chandigarh—still widely called Mullanpur—is a GMADA-planned extension of Chandigarh across its northern edge near Dhanas and PGIMER. Almost every call we take here is a move into a brand-new home.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Unlike older sectors, New Chandigarh is a mix of newly handed-over villas, independent floors, high-rise
              towers in developer townships such as Omaxe and DLF Hyde Park, and self-built plotted houses in Eco City 1
              and 2. Families arrive here from Chandigarh, Mohali and Kharar, alongside doctors and hospital staff
              joining Medicity and families relocating from Delhi NCR and other cities.
            </>,
            <>
              Moving into a newly finished property brings three practical problems: possession dates slip by weeks,
              service lifts in new towers are not always commissioned, and fresh marble, wooden flooring and new paint
              mark easily. As experienced movers and packers in New Chandigarh, we plan for all three—offering{" "}
              <A href="/warehousing-services">secure intermediate storage</A> when handover is delayed, checking gate
              and lift access before moving day, and padding floors and door frames during unloading. For how our team
              operates across the tricity, see <A href="/">packers and movers in Chandigarh</A> or{" "}
              <A href="/household-shifting-services">our household shifting service</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in New Chandigarh (Mullanpur)",
          items: [
            "Chandigarh, Mohali or Panchkula to a new home in New Chandigarh",
            "Large villa, kothi and independent-floor shifting in Omaxe, Eco City and DLF Hyde Park",
            "High-rise tower flat moves with maintenance-office and service-lift scheduling",
            "Interstate relocations from Delhi NCR, Mumbai, Bengaluru and Pune into New Chandigarh",
            "Doctor, faculty and hospital-staff moves around Medicity and Homi Bhabha Cancer Hospital",
            "Split moves with temporary warehousing while tiling, woodwork or finishing wraps up",
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and Movers Charges in New Chandigarh (2026): Flat, Villa & Intercity Rates",
      intro:
        "Indicative 2026 rates for house shifting in New Chandigarh, covering multi-layer packing, loading, closed-truck transport and unloading.",
      blocks: [
        {
          kind: "table",
          caption: "Packers and movers New Chandigarh charges by home size and route",
          head: ["Move route", "1 BHK", "2 BHK", "3 BHK"],
          rows: [
            ["Within New Chandigarh / Mullanpur", "₹3,500 – ₹8,000", "₹6,500 – ₹11,500", "₹9,500 – ₹15,000"],
            ["New Chandigarh ↔ Chandigarh, Mohali or Kharar", "₹3,500 – ₹8,000", "₹6,500 – ₹12,000", "₹10,000 – ₹16,000"],
            ["New Chandigarh ↔ Panchkula or Zirakpur", "₹4,000 – ₹8,500", "₹7,000 – ₹13,000", "₹10,500 – ₹17,500"],
            ["New Chandigarh ↔ Patiala, Ambala or Baddi", "₹6,500 – ₹12,000", "₹9,000 – ₹17,000", "₹13,000 – ₹24,000"],
            ["New Chandigarh ↔ Delhi NCR (Gurgaon / Noida)", "₹8,000 – ₹18,000", "₹14,000 – ₹30,000", "₹19,000 – ₹38,000"],
          ],
          footnote:
            "Indicative 2026 prices. 4 BHK homes and full villas typically range from ₹14,000 to ₹24,000 locally based on actual load volume. The written quote lists every item, GST and any optional transit insurance before booking.",
        },
        {
          kind: "price",
          caption: "Villa, room, office, car and bike shifting charges in New Chandigarh",
          labelHeading: "Service / move type",
          rows: [
            { label: "Room or PG shifting", price: "₹1,500 – ₹4,000", note: "Local, single room or a few cartons" },
            { label: "4 BHK / Independent Villa (local)", price: "₹14,000 – ₹24,000", note: "Volume-based survey, 20–24 ft container" },
            { label: "Office or clinic relocation", price: "₹12,000 – ₹42,000", note: "Local or intercity, by workstations" },
            { label: "Bike or scooter (tricity / intercity)", price: "₹1,200 – ₹5,500", note: "Local ₹1,200–₹2,500; intercity ₹1,500–₹5,500" },
            { label: "Car transport (tricity / intercity)", price: "₹2,500 – ₹16,000", note: "Local ₹2,500–₹4,500; carrier ₹4,500–₹16,000" },
          ],
        },
        {
          kind: "table",
          caption: "Recommended vehicle and crew size for New Chandigarh moves",
          head: ["Home size", "Usual closed vehicle", "Packing crew", "Typical local duration"],
          rows: [
            ["Room or 1 RK", "Tata Ace / pickup", "2 packers", "2 to 3 hours"],
            ["1 BHK flat", "14-ft closed truck", "2 to 3 packers", "3 to 5 hours"],
            ["2 BHK flat or floor", "17-ft closed truck", "3 to 4 packers", "5 to 7 hours"],
            ["3 BHK, 4 BHK or villa", "19 to 24-ft container", "4 to 6 packers", "Full day (or 2 trips for stage-wise moves)"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Homes in New Chandigarh tend to be larger than older tricity flats—a villa in Omaxe or a three-floor
              house in Eco City carries far more furniture than a standard 3 BHK apartment. That is why we price on
              actual volume after a home or video survey, never a blind BHK guess. If you are moving in stages while
              interior work finishes, two smaller trips can cost less than holding a large truck.{" "}
              <A href="/request-quote">Get a written quote for your New Chandigarh move</A>, or check{" "}
              <A href="/room-shifting-in-chandigarh">room and single-item shifting rates</A> for smaller loads.
            </>,
          ],
        },
      ],
    },
    {
      id: "distances",
      nav: "Distances",
      title: "Distance and Transit Time to New Chandigarh",
      intro:
        "New Chandigarh sits directly north of Chandigarh via Madhya Marg Extension (Sarangpur–Mullanpur) and the PR-4 / PR-7 arterial corridors, keeping travel time short across the tricity.",
      blocks: [
        {
          kind: "route",
          caption: "Route from central Chandigarh into New Chandigarh (Mullanpur)",
          stops: [
            { name: "Manimajra (Head office)", km: 0 },
            { name: "Sector 17 / PGIMER", km: 8, note: "Madhya Marg" },
            { name: "Sarangpur border", km: 11, note: "Punjab entry" },
            { name: "New Chandigarh (Mullanpur)", km: 15, note: "Omaxe / Eco City / Medicity" },
          ],
          footnote:
            "Approximate road kilometres from our Manimajra base. From PGIMER and Sector 17, New Chandigarh townships are roughly 8 to 12 km.",
        },
        {
          kind: "table",
          caption: "Road distances and delivery windows to and from New Chandigarh",
          head: ["Route", "Approx. distance", "Main corridor", "Typical delivery"],
          rows: [
            ["Chandigarh (Sector 17 / PGIMER)", "8 to 12 km", "Madhya Marg Extension / Sarangpur", "Same day (half day)"],
            ["Manimajra / IT Park", "About 15 km", "Madhya Marg / PR-4", "Same day"],
            ["Kharar / Sunny Enclave", "12 to 15 km", "Kurali–Chandigarh / PR-4 link", "Same day"],
            ["Mohali (Sectors 66–82 / Airport Rd)", "15 to 20 km", "PR-4 / PR-7 Airport Road", "Same day"],
            ["Panchkula / Zirakpur", "22 to 26 km", "Madhya Marg / Dakshin Marg / PR-7", "Same day"],
            ["Baddi (Himachal industrial belt)", "About 28 to 32 km", "Siswan–Baddi road", "Same day"],
            ["Delhi NCR (Delhi / Gurgaon / Noida)", "255 to 280 km", "NH-44 via Ambala", "Next day (1–2 days)"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Because our Manimajra head office (~15 km) and our <A href="/kharar-mohali">Kharar branch</A> (~15 km)
              sit on opposite approaches to New Chandigarh, crews reach Omaxe, Eco City and DLF Hyde Park early in the
              morning and finish local moves the same day. Moving between nearby tricity sectors? See our{" "}
              <A href="/mohali">Mohali packers and movers</A> and <A href="/baddi">Baddi relocation</A> pages.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Townships and Sectors We Cover in New Chandigarh",
      intro:
        "All GMADA sectors, private integrated townships and older Mullanpur localities are covered by our local crews.",
      blocks: [
        {
          kind: "table",
          caption: "New Chandigarh localities and what a move there involves",
          head: ["Township / locality", "Housing type & move-day specifics"],
          rows: [
            [
              "Omaxe New Chandigarh (The Lake, Cassia, Ambrosia, Silver Birch, Celestia)",
              "Villas, independent floors and high-rise towers in a gated township. Maintenance-office move-in form, truck gate pass and permitted hours required.",
            ],
            [
              "Eco City 1 and Eco City 2 (GMADA)",
              "Plotted residential sectors with newly built 2- to 3-storey kothis and full household loads. Staircase wrapping and multi-floor carrying are planned in advance.",
            ],
            [
              "DLF Hyde Park Estate",
              "Gated low-rise independent floors, plots and villas. Upper floors often rely on stairs without a lift, so extra manpower is assigned.",
            ],
            [
              "Medicity & Homi Bhabha Cancer Hospital belt",
              "Institutional residential quarters and nearby rental flats for doctors, nurses and hospital staff arriving on transfers from across India.",
            ],
            [
              "Altus, Palm Residency & GMADA Sectors",
              "Developing pockets where approach roads or society lifts may still be finishing; we confirm truck clearance and turnaround space beforehand.",
            ],
            [
              "Mullanpur Garibdass & Cricket Stadium side",
              "Older village-side houses, newer independent colonies and homes around Maharaja Yadavindra Singh International Cricket Stadium on narrower lanes.",
            ],
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to Plan Before Shifting to New Chandigarh",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Delayed possession & split delivery",
              text: (
                <>
                  If your old lease ends before handover or woodwork finishes in New Chandigarh, we pick up on time, store
                  goods in our CCTV-monitored warehouse and deliver once keys are ready. Read our{" "}
                  <A href={blogHref("flat-possession-delayed")}>
                    guide to storing household goods when possession is delayed
                  </A>
                  .
                </>
              ),
            },
            {
              title: "Township NOC & service-lift slots",
              text: "Omaxe, DLF Hyde Park and tower RWAs usually require a move-in form, security clearance and a reserved service-lift window. Submit paperwork 2–3 days early so the truck is not held at the boom barrier.",
            },
            {
              title: "Fresh floors, polish & wall protection",
              text: "Heavy wardrobes, sofas and appliances are carried—never dragged—with corrugated sheets over new tiles or wooden floors and corner guards on freshly painted walls.",
            },
            {
              title: "Unfinished pockets & truck sizing",
              text: "Some newly handed-over lanes still have construction material or narrow turns. We confirm exact road access and pick a compact closed pickup or 17-ft container accordingly.",
            },
          ],
        },
        {
          kind: "climate",
          place: "New Chandigarh",
          station: "Chandigarh",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Chandigarh)", href: IMD_NORMALS },
          max: [18.2, 22.6, 28.0, 34.6, 38.6, 37.7, 34.1, 33.2, 32.9, 32.0, 27.0, 22.1],
          min: [7.2, 10.4, 14.7, 20.3, 24.7, 26.7, 26.9, 26.2, 24.4, 18.4, 12.3, 8.0],
          rain: [37.8, 37.3, 27.4, 17.5, 26.8, 146.7, 275.6, 273.0, 154.6, 14.2, 5.2, 22.3],
          seasons: [
            { label: "Peak heat", months: [5, 6] },
            { label: "Monsoon", months: [7, 8, 9] },
          ],
          takeaway:
            "New Chandigarh sits directly beside Chandigarh, so weather follows the same pattern: May and June average 38 to 39°C by day (we schedule 7 am loading), while July to September bring monsoon showers where stretch-film wrapping and closed-body trucks protect mattresses, sofas and cartons from rain and unpaved mud.",
        },
      ],
    },
    {
      id: "process",
      nav: "How it works",
      title: "How We Handle a Move in New Chandigarh",
      intro: (
        <>
          Four clear steps from survey to setup, following our{" "}
          <A href="/working-process">standard moving process</A> with extra care for brand-new homes.
        </>
      ),
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Free survey & itemised written quote",
              text: "Send a room-by-room video on WhatsApp or schedule a home visit. Your written quote specifies the truck size, crew count, packing layers and total price—no surprise stair or gate add-ons.",
            },
            {
              title: "Multi-layer packing & furniture dismantling",
              text: (
                <>
                  Our <A href="/packing-moving-services">trained packers</A> wrap glass, TVs, marble tops and furniture
                  using 5-ply cartons, bubble wrap, foam sheets, corrugated rolls and stretch film, labelling every box
                  by room and dismantling beds and wardrobes.
                </>
              ),
            },
            {
              title: "Closed-truck transport & live updates",
              text: "Goods travel in a single dedicated closed container with heavy items strapped down, avoiding roadside transshipment and rain exposure.",
            },
            {
              title: "Protected unloading, reassembly & GST bill",
              text: "At your New Chandigarh home, we lay floor protection, place heavy furniture room-by-room, reassemble beds and hand over a valid GST invoice and transit insurance copy if opted.",
            },
          ],
        },
        {
          kind: "checklist",
          title: "Quick checklist before moving into New Chandigarh",
          items: [
            "Confirm written handover/possession and verify water, power and lift operation.",
            "Submit your township move-in form (Omaxe, DLF Hyde Park or RWA) and share truck entry hours.",
            "Measure staircases, foyer turns and lift doors for king beds, L-sofas and double-door fridges.",
            "Tell us if floor polishing or wall painting finished within the past week.",
            "Stock drinking water and essentials for day one—some new sectors still have few nearby shops.",
            "Carry cash, jewellery, keys and property/handover documents with you personally.",
          ],
        },
        {
          kind: "note",
          title: "Local office accountability & verified paperwork",
          body: (
            <>
              Trans Cargo has completed 2,500+ moves since 2018 from our walk-in head office in Manimajra (Chandigarh)
              and branch in Sunny Enclave, Kharar. Read customer feedback on our{" "}
              <A href="/testimonial">reviews page</A>, check{" "}
              <A href={blogHref("e-way-bill-household")}>why used household goods are exempt from e-way bills</A>, or
              see <A href={blogHref("how-to-file-a-claim")}>how transit insurance claims are handled</A>.
            </>
          ),
        },
      ],
    },
  ],

  servicesIntro:
    "All six services are available across New Chandigarh (Mullanpur), including Omaxe, Eco City 1 & 2, DLF Hyde Park and Medicity—booked standalone or combined.",

  faqTitle: "Questions about packers and movers in New Chandigarh",
  faqs: [
    {
      q: "How much do packers and movers charge in New Chandigarh?",
      a: "For a local move within New Chandigarh (Mullanpur) or to Chandigarh and Mohali, room shifting costs about ₹1,500 to ₹4,000, a 1 BHK ₹3,500 to ₹8,000, a 2 BHK ₹6,500 to ₹11,500, a 3 BHK ₹9,500 to ₹15,000 and a 4 BHK or villa ₹14,000 to ₹24,000. Intercity moves to Delhi NCR start around ₹8,000 for 1 BHK. Exact pricing is confirmed in writing after a free survey.",
    },
    {
      q: "Which are the best packers and movers in New Chandigarh?",
      a: "Look for a mover with a real local office, a pre-move survey, an itemised written quote, multi-layer floor-safe packing and GST billing. Trans Cargo has handled 2,500+ moves since 2018 from our Manimajra head office (~15 km away) and Kharar branch, with closed trucks and optional transit insurance.",
    },
    {
      q: "Do you have an office in New Chandigarh?",
      a: `We serve New Chandigarh directly from two nearby bases: our head office in Manimajra, Chandigarh (~15 km via Madhya Marg) and our branch in Sunny Enclave, Kharar (~15 km). Home surveys happen at your doorstep, and our team is available 24/7 on ${SITE.phone.display}.`,
    },
    {
      q: "Is New Chandigarh the same as Mullanpur, and which areas do you cover?",
      a: "Yes. New Chandigarh is the GMADA-planned township developed at Mullanpur in Mohali district, bordering Chandigarh near Dhanas and PGIMER. We cover Omaxe New Chandigarh (The Lake, Cassia, Ambrosia, Silver Birch, Celestia), Eco City 1 & 2, DLF Hyde Park, Medicity, Altus, Palm Residency, all GMADA sectors and Mullanpur village.",
    },
    {
      q: "My new house or flat possession is delayed. Can you store my goods?",
      a: "Yes. We can pack and collect your household goods on your vacate date, store them in our 24/7 CCTV-monitored Chandigarh warehouse, and deliver them to New Chandigarh as soon as your handover or interior work is complete.",
    },
    {
      q: "Do I need permission from Omaxe, DLF Hyde Park or RWA to move in?",
      a: "Yes. Most gated townships in New Chandigarh require a move-in form, maintenance clearance and gate pass, and restrict truck entry to daytime hours or designated service lifts. Submit the form 2–3 days ahead and share the permitted slot with us.",
    },
    {
      q: "How do you protect new marble floors, wooden stairs and fresh paint?",
      a: "Heavy furniture and appliances are lifted—never dragged—over protective corrugated sheets, and door frames, corners and lift walls are padded. Let us know if polishing or painting finished recently so we bring extra padding.",
    },
    {
      q: "How long does a move from Chandigarh or Mohali to New Chandigarh take?",
      a: "New Chandigarh is 8 to 15 km from Chandigarh and 15 to 20 km from Mohali, so it is a same-day local move. A 1 BHK takes 3 to 5 hours, a 2 BHK 5 to 7 hours, and a large 3 BHK or villa a full day.",
    },
    {
      q: "Can you transport my car or bike to or from New Chandigarh?",
      a: "Yes. Local tricity bike shifting costs about ₹1,200 to ₹2,500 and local car shifting ₹2,500 to ₹4,500. For outstation moves (such as Delhi NCR, Mumbai or Bengaluru), foam-wrapped bike transport costs ₹1,500 to ₹5,500 and enclosed/open car carrier transport ₹4,500 to ₹16,000.",
    },
    {
      q: "When should I book packers and movers in New Chandigarh?",
      a: "Book 3 to 7 days ahead for local tricity or New Chandigarh moves, and 10 to 15 days ahead during peak seasons (March–May and October–November) or around month-end possession dates when society lift slots fill quickly.",
    },
  ],
};
