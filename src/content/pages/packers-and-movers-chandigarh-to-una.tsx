import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "@/content/types";
import { blogHref } from "@/lib/blog";
import { HEAD_OFFICE, SITE, mapsLink, whatsappLink } from "@/lib/site";

/*
 * Primary keyword: "packers and movers Chandigarh to Una" (title, H1, lead, H2s, body, FAQs).
 * Secondary keywords: Chandigarh to Una shifting, household shifting Chandigarh to Una,
 * office relocation Una, industrial staff shifting Una, movers and packers Una charges,
 * car transport Chandigarh to Una.
 *
 * Sources (all checked in repo):
 * - Route & distance: Chandigarh -> Kharar -> Ropar (45 km) -> Kiratpur (75 km) -> Nangal ->
 *   Mehatpur (HP border) -> Una (~110 km), cited in chandigarh-to-kangra.tsx, hamirpur.tsx, and
 *   himachal-entry-tax.tsx.
 * - Himachal Entry Toll 2026-27 (HP Dept of State Taxes & Excise, Notification No. 7-2/2026-EXN-Toll-4016-4048,
 *   effective 01-04-2026 to 31-03-2027, cited in blog/himachal-entry-tax.tsx):
 *   Up to 7,500 kg GVW ₹170/day; 7,500–12,000 kg GVW ₹320/day; 12,000–20,000 kg GVW ₹570/day.
 *   Paid once at the first barrier of entry (Mehatpur on the Nangal–Una highway); receipt valid 24h.
 * - E-way bill: used personal and household effects exempt under CGST Rule 138(14), Annexure item 7.
 *   Commercial/industrial plant stock or billed machinery follows normal GST e-way bill rules.
 * - Vehicle re-registration: Motor Vehicles Act, 1988, Section 47 (12 months in another state).
 * - IMD climatological normals 1991–2020 (Una station, cited in cities/hamirpur.tsx):
 *   May 38.4°C, Jun 37.7°C; Jul 316.1 mm, Aug 338.0 mm; Oct 22.8 mm, Nov 7.3 mm.
 * - Prices: aligned between Chandigarh–Patiala (~69 km) and Chandigarh–Kangra (~237 km), within
 *   TRICITY_PRICES ("House move to another city ₹9,000 – ₹24,000") and site.ts ("Intercity from ₹8,000").
 */

const HP_TOLL_POLICY = "https://www.hptax.gov.in/public/setpdf/Toll%20Policy%202026_27.pdf";

export const PATH = "/packers-and-movers-chandigarh-to-una";

export const TITLE = "Packers and Movers Chandigarh to Una | Trans Cargo";
export const DESCRIPTION =
  "Chandigarh to Una (~110 km) shifting for homes, offices and industrial staff. Trained packers, insured transit, GPS trucks. Get a free quote.";

export const H1 = "Packers and Movers Chandigarh to Una – Trained Packers, Insured Transit, GPS Trucks";
export const LEAD =
  "Looking for reliable packers and movers Chandigarh to Una? Trans Cargo handles door-to-door household shifting, office relocation, car or bike transport, and dedicated industrial staff shifting across the ~110 km Chandigarh–Ropar–Nangal–Una corridor. Every move includes trained in-house packers, multi-layer wrapping, GPS-tracked closed container trucks, optional transit insurance, and upfront written pricing starting around ₹8,000 for a 1 BHK—with zero hidden charges.";

export const POINTS = [
  "~110 km via Ropar & Nangal",
  "Trained packers & GPS trucks",
  "Industrial staff batch shifting",
  "Insured transit & HP entry clear",
];

export const IMAGE = {
  src: "/images/truck-highway.webp",
  alt: "Packers and movers Chandigarh to Una GPS truck on the highway toward Himachal Pradesh",
};

export const PRICE_RANGE = { low: 3500, high: 38000 };

export const NEARER_CITIES = ["/kangra", "/hamirpur", "/baddi", "/nalagarh", "/dharamshala", "/palampur"];

export const SECTIONS: Section[] = [
  {
    id: "overview",
    nav: "Overview",
    title: "Dependable Chandigarh to Una Shifting for Homes, Offices and Industrial Staff",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            Una sits right across the Punjab–Himachal border at the foothills of the Shivalik range and serves as both a
            growing residential district headquarters and one of Himachal&apos;s key manufacturing belts. Families
            moving into Una city, engineers and managers joining plants in Mehatpur, Tahliwal–Haroli or Gagret, faculty
            heading to IIIT Una, and businesses shifting equipment from the tricity all rely on organised{" "}
            <strong>packers and movers Chandigarh to Una</strong> rather than unverified open tempos.
          </>,
          <>
            At roughly 110 km by road via Kharar, Ropar, Kiratpur, Nangal and the Mehatpur border barrier, a{" "}
            <strong>Chandigarh to Una shifting</strong> job involves highway speeds, a state-border toll crossing, and
            varied drop points ranging from wide sector streets to factory townships. From{" "}
            <A href="/">our Chandigarh headquarters in Manimajra</A>, Trans Cargo coordinates the survey, packing,
            HP border paperwork, GPS-monitored highway transit and unloading under one written quote. Call{" "}
            <a
              href={`tel:${SITE.phone.tel}`}
              className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
            >
              {SITE.phone.display}
            </a>{" "}
            or <A href="/request-quote">get a free quote</A> today.
          </>,
        ],
      },
    ],
  },
  {
    id: "why-choose",
    nav: "Why us",
    title: "Why Choose Trans Cargo for Chandigarh to Una Shifting?",
    intro:
      "Built around the three essentials customers ask for on an interstate Himachal run: trained packers, insured transit and GPS-tracked trucks.",
    blocks: [
      {
        kind: "cards",
        items: [
          {
            title: "Trained in-house packers",
            text: "Since 2018, our 50+ member crew has completed 2,500+ relocations. Trained staff dismantle beds and modular furniture, pad appliances and wrap fragile glassware carefully without outsourcing to untrained labour.",
          },
          {
            title: "Insured transit protection",
            text: "Every shipment leaves Chandigarh with a signed packing inventory and consignment note (bilty). Optional transit insurance covers your household or commercial goods against accidental damage or transit loss.",
          },
          {
            title: "GPS-tracked closed container trucks",
            text: "Your goods travel inside weatherproof, GPS-enabled closed trucks rather than open pickups exposed to highway dust or rain. Our 24/7 support desk shares live transit updates whenever you call or WhatsApp.",
          },
          {
            title: "On-time delivery across Una district",
            text: "Because we dispatch early around Ropar and Nangal bottlenecks and clear the Mehatpur barrier smoothly, 1 BHK and 2 BHK homes can be packed and delivered on schedule without unexpected layovers.",
          },
          {
            title: "Transparent, written pricing",
            text: "After a free home or WhatsApp video survey, you receive an itemised quote covering labour, packing material, truck hire, tolls and Himachal entry toll—no surprise fees at delivery.",
          },
          {
            title: "Experience with industrial & campus moves",
            text: "Whether it is a single staff room in Tahliwal, a batch relocation for Haroli factory personnel, or a family move near IIIT Una, we match the vehicle size and crew to the exact schedule.",
          },
        ],
      },
    ],
  },
  {
    id: "services",
    nav: "Services",
    title: "Our Services on Chandigarh–Una Route",
    intro:
      "Every residential, corporate, industrial staff and vehicle relocation service on the Chandigarh to Una highway.",
    blocks: [
      {
        kind: "cards",
        items: [
          {
            title: "Household Shifting",
            text: (
              <>
                Our <A href="/household-shifting-services">household shifting Chandigarh to Una</A> service covers 1 RK
                rooms, 1 BHK, 2 BHK, 3 BHK flats and independent kothis. We pack kitchen crockery, refrigerators,
                washing machines, wardrobes and sofas room by room, dismantle and reassemble beds, and unload directly
                into each room across Una city, Bangana, Amb and Gagret.
              </>
            ),
          },
          {
            title: "Office / Commercial Relocation",
            text: (
              <>
                Planning an <A href="/office-shifting-services">office relocation to Una</A> or moving an industrial
                administrative office from Chandigarh or Mohali? We label workstations, filing cabinets, computers,
                printers and conference furniture by department and schedule weekend or early-morning loading so your
                team loses minimal working hours during the ~110 km move.
              </>
            ),
          },
          {
            title: "Industrial Staff Shifting",
            text: (
              <>
                Una&apos;s manufacturing zones—Mehatpur, Tahliwal, Haroli, Gagret and Santokhgarh—see regular transfers
                of plant engineers, supervisors and skilled workers. Our{" "}
                <strong>industrial staff shifting Una</strong> model handles both individual staff rooms and
                company-sponsored <strong>batch shifting</strong> (2 to 5 employee households consolidated on one
                GPS-tracked closed truck) for faster turnaround and lower per-person cost, with GST-ready documentation.
              </>
            ),
          },
          {
            title: "Car and Bike Transportation",
            text: (
              <>
                Book <A href="/car-transportation-services">car transport Chandigarh to Una</A> or{" "}
                <A href="/bike-transportation-services">two-wheeler shifting</A> alongside your house move or
                independently. Motorcycles and scooters are wrapped in foam and bubble wrap and strapped upright inside
                the closed container, while cars travel on carriers or with an insured driver after a joint condition
                and odometer check.
              </>
            ),
          },
          {
            title: "Packing & Unpacking",
            text: (
              <>
                Our <A href="/packing-moving-services">packing and moving team</A> brings 5-ply corrugated boxes,
                bubble wrap, foam sheets, stretch film and corner protectors sized for a 110 km intercity run. At your
                Una address, the crew unboxes heavy cartons, places appliances, reassembles dismantled furniture and
                clears away used packing wrap. Need temporary storage first? Use our{" "}
                <A href="/warehousing-services">warehousing near Chandigarh</A>.
              </>
            ),
          },
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Need a quick estimate for a single employee transfer or a multi-family factory batch with{" "}
            <strong>packers and movers Chandigarh to Una</strong>? Call{" "}
            <a
              href={`tel:${SITE.phone.tel}`}
              className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
            >
              {SITE.phone.display}
            </a>{" "}
            or{" "}
            <a
              href={whatsappLink("Hi Trans Cargo, I need a quote for Chandigarh to Una shifting.")}
              target="_blank"
              rel="noopener"
              className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
            >
              WhatsApp our Chandigarh desk
            </a>{" "}
            for a custom plan.
          </>,
        ],
      },
    ],
  },
  {
    id: "process",
    nav: "Process",
    title: "Our Moving Process",
    intro: (
      <>
        A disciplined six-step workflow—built on <A href="/working-process">our standard moving process</A>—keeps
        interstate Chandigarh to Una relocations smooth from inquiry to setup.
      </>
    ),
    blocks: [
      {
        kind: "steps",
        items: [
          {
            title: "Enquiry & free survey",
            text: "Share your Chandigarh pickup sector, Una drop locality, inventory list and preferred moving date by call, WhatsApp or our quote form. For full homes or staff batches, we conduct a free home or video survey.",
          },
          {
            title: "Written quotation",
            text: "You receive an upfront, itemised quote specifying truck capacity, crew size, packing materials, transit insurance option and Himachal entry toll before confirming.",
          },
          {
            title: "Multi-layer packing",
            text: "Trained packers wrap furniture, appliances, electronics and kitchenware in bubble wrap, foam and 5-ply cartons, labelling every box by room or staff member name for batch moves.",
          },
          {
            title: "Careful loading",
            text: "Heavy white goods and dismantled bed frames go into the closed container first and are lashed securely so nothing shifts on highway curves or speed breakers.",
          },
          {
            title: "GPS-tracked transit",
            text: "The truck runs via Ropar, Kiratpur, Nangal and the Mehatpur HP entry barrier directly to Una with real-time GPS visibility and 24/7 phone/WhatsApp updates.",
          },
          {
            title: "Unloading & setup",
            text: "Our crew unloads into your rooms or company quarters, refits beds and tables, unpacks selected cartons and confirms every item against your signed inventory list.",
          },
        ],
      },
    ],
  },
  {
    id: "charges",
    nav: "Charges",
    title: "Chandigarh to Una Packers and Movers Charges",
    intro:
      "Indicative 2026 movers and packers Una charges for the ~110 km intercity route. Because Una is roughly 110 km away and crosses into Himachal Pradesh—nearly 40 km farther than Patiala—charges are slightly higher than Chandigarh to Patiala shifting to cover fuel, driver hours and the state entry toll.",
    blocks: [
      {
        kind: "price",
        caption: "Indicative packers and movers Chandigarh to Una charges (2026)",
        labelHeading: "Shifting type",
        rows: [
          {
            label: "Industrial staff (per batch / shared load)",
            price: "₹3,500 – ₹6,500 per staff room",
            note: "Consolidated 2–5 staff batch or part-load pickup",
          },
          {
            label: "1 BHK household shifting",
            price: "₹8,000 – ₹13,000",
            note: "14-ft closed truck, 2–3 trained packers",
          },
          {
            label: "2 BHK household shifting",
            price: "₹12,000 – ₹18,500",
            note: "17-ft closed truck, full packing & loading",
          },
          {
            label: "3 BHK household shifting",
            price: "₹16,000 – ₹24,000",
            note: "Full home with appliances and crew of 4–5",
          },
          {
            label: "4 BHK / independent house",
            price: "₹21,000 – ₹32,000+",
            note: "Large container truck or two vehicles",
          },
          {
            label: "Office / commercial relocation",
            price: "₹12,000 – ₹38,000",
            note: "By workstation count, IT gear and files",
          },
          {
            label: "Car transport",
            price: "₹5,000 – ₹10,000",
            note: "Door-to-door carrier or insured driver",
          },
          {
            label: "Bike / scooter transport",
            price: "₹2,200 – ₹4,800",
            note: "Foam-wrapped inside household or carrier truck",
          },
        ],
        footnote:
          "Indicative 2026 rates from Chandigarh, Mohali or Panchkula to Una, Mehatpur, Tahliwal, Haroli and Gagret. Final price is fixed in writing after a free survey. Compare with shorter ~65–69 km Chandigarh to Patiala rates where applicable.",
      },
      {
        kind: "table",
        caption: "What decides your Chandigarh to Una moving quote",
        head: ["Factor", "Impact on final cost"],
        rows: [
          ["Distance & HP entry toll", "The ~110 km run plus Himachal's per-entry goods vehicle toll (₹170–₹570 by truck GVW) make Una slightly higher than nearby Punjab routes like Patiala."],
          ["Load volume & batch size", "Number of cartons, beds and appliances—or how many staff rooms share a single truck—decides the truck class."],
          ["Floor & lift availability", "Carrying heavy items down narrow Chandigarh sector stairs without a lift adds crew time compared to service-lift buildings."],
          ["Packing grade", "Fragile glass, large LED TVs, marble tops and industrial lab/IT equipment need extra bubble wrap, foam and crating."],
          ["Season & timing", "May–June heat, July–August monsoon rain and industrial hiring cycles affect truck availability."],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            For shorter Punjab transfers around ~65–69 km, see our{" "}
            <A href="/packers-and-movers-chandigarh-to-patiala">Chandigarh to Patiala shifting charges</A>, or read{" "}
            <A href={blogHref("what-does-it-actually-cost")}>our full Chandigarh moving cost breakdown</A> before booking.
          </>,
        ],
      },
    ],
  },
  {
    id: "route",
    nav: "Route & border",
    title: "Route Information: Chandigarh to Una & Himachal Border Rules",
    intro:
      "The standard truck corridor leaves Chandigarh via Kharar and Kurali, follows NH-205 past Ropar and Kiratpur, turns via Anandpur Sahib and Nangal, and crosses the Himachal Pradesh border at Mehatpur into Una.",
    blocks: [
      {
        kind: "route",
        caption: "Chandigarh to Una highway corridor (~110 km)",
        stops: [
          { name: "Chandigarh", km: 0, note: "Sectors, Manimajra, Mohali, Panchkula" },
          { name: "Ropar (Rupnagar)", km: 45, note: "Via Kharar & Kurali" },
          { name: "Kiratpur Sahib", km: 75, note: "Turn toward Anandpur Sahib & Nangal" },
          { name: "Nangal", km: 95, note: "Last Punjab town before HP" },
          { name: "Mehatpur Barrier", km: 100, note: "HP entry toll checkpost" },
          { name: "Una", km: 110, note: "Town, Haroli, Tahliwal & Gagret side" },
        ],
        footnote:
          "Road distance is ~110 km (about 2.5–3 hours by car and 3–4 hours for a loaded closed truck). Some pickups from Mohali/Kharar or drops in Tahliwal/Haroli use the Nangal–Santokhgarh–Tahliwal road.",
      },
      {
        kind: "table",
        caption: "Himachal Pradesh border entry & documentation for Chandigarh to Una moves",
        head: ["Rule / document", "What applies on Chandigarh to Una"],
        rows: [
          [
            "HP State Entry Toll (2026–27)",
            "Paid once at the Mehatpur (or Gagret) barrier: ₹170/day up to 7,500 kg GVW (1 BHK truck), ₹320/day for 7,500–12,000 kg (2 BHK), ₹570/day for 12,000–20,000 kg (3 BHK+). Receipt valid 24h; no exit fee.",
          ],
          [
            "E-way bill (used household goods)",
            "Exempt under CGST Rule 138(14), Annexure item 7. Your truck carries our signed packing list, consignment note (bilty) and your self-declaration.",
          ],
          [
            "Commercial / factory goods",
            "New office equipment, billed stock or industrial machinery moved with a tax invoice requires a standard GST e-way bill.",
          ],
          [
            "Vehicle re-registration",
            "A CH or PB car/bike kept in Himachal for more than 12 months requires HP re-registration with an NOC under Section 47 of the Motor Vehicles Act.",
          ],
        ],
        footnote:
          "HP entry toll rates from Himachal Pradesh Department of State Taxes & Excise Toll Policy 2026-27 (effective 1 April 2026 to 31 March 2027).",
      },
      {
        kind: "text",
        body: [
          <>
            Across Una district, we deliver directly to <strong>Una city</strong>, <strong>Mehatpur</strong>,{" "}
            <strong>Tahliwal and the Haroli industrial area</strong>, <strong>Santokhgarh</strong>,{" "}
            <strong>Gagret</strong>, <strong>Amb</strong>, <strong>Bangana</strong> and the <strong>IIIT Una</strong>{" "}
            campus at Saloh. Continuing further up NH-503 past Una? See our{" "}
            <A href="/packers-and-movers-chandigarh-to-kangra">Chandigarh to Kangra route guide</A>, or explore{" "}
            <A href="/hamirpur">packers and movers in Hamirpur</A>,{" "}
            <A href="/baddi">industrial shifting in Baddi</A> and{" "}
            <A href="/nalagarh">relocation services in Nalagarh</A>. For complete Himachal toll tables across every
            border checkpost, read{" "}
            <A href={blogHref("himachal-entry-tax")}>
              our guide to Himachal entry tax on a house-shifting truck
            </A>{" "}
            and{" "}
            <A href={HP_TOLL_POLICY} target="_blank" rel="noopener">
              the official HP Toll Policy 2026–27
            </A>
            .
          </>,
        ],
      },
    ],
  },
  {
    id: "packing",
    nav: "Packing",
    title: "Packing Materials We Use",
    intro:
      "The Ropar–Nangal–Una highway includes busy industrial traffic, rail crossings and foothill bends—quality multi-layer packing prevents vibration and abrasion damage.",
    blocks: [
      {
        kind: "cards",
        items: [
          {
            title: "Double-layer bubble wrap",
            text: "Cushions LED TVs, laptops, glass crockery, mirrors and decorative pieces against highway jolts and handling stress.",
          },
          {
            title: "5-ply corrugated boxes",
            text: "Heavy-duty multi-wall cartons protect utensils, books, garments and office files, sealed with high-tack tape and room-labelled.",
          },
          {
            title: "Stretch film & EPE foam sheets",
            text: "Moisture-resistant stretch wrap protects mattresses, upholstered sofas and wooden wardrobes from dust and monsoon humidity, while foam prevents friction scratches.",
          },
          {
            title: "Wooden crating & corner guards",
            text: "Edge protectors and custom wooden crating keep marble tops, glass dining tables and sensitive office electronics intact through loading and unloading.",
          },
        ],
      },
    ],
  },
  {
    id: "gps-insurance",
    nav: "GPS & insurance",
    title: "GPS Tracking & Transit Insurance",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            <strong>Live GPS tracking & driver coordination:</strong> Every dedicated container truck operated by our
            packers and movers Chandigarh to Una team is GPS-enabled. Once the crew completes loading in Chandigarh and departs past Ropar toward Nangal
            and Mehatpur, our coordination desk can confirm truck location and expected arrival time at your Una gate or
            factory quarters. Having direct 24/7 phone and WhatsApp contact means HR teams managing{" "}
            <strong>industrial staff shifting Una</strong> batches never have to guess when the vehicle will reach
            Tahliwal or Haroli.
          </>,
          <>
            <strong>How transit insurance & claims work:</strong> Before the doors are sealed, our team prepares an
            itemised packing inventory and consignment note (bilty). When you opt for transit insurance, your household
            or office goods are covered for declared value against accidental transit damage or loss until unloading at
            Una. At delivery, check fragile items before signing the receipt; if anything is damaged, note it on the
            acknowledgement, photograph it the same day and follow{" "}
            <A href={blogHref("how-to-file-a-claim")}>our step-by-step damage claim guide</A> or call{" "}
            <a
              href={`tel:${SITE.phone.tel}`}
              className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
            >
              {SITE.phone.display}
            </a>{" "}
            for prompt resolution.
          </>,
        ],
      },
    ],
  },
  {
    id: "tips",
    nav: "Shifting tips",
    title: "Tips for Smooth Chandigarh to Una Shifting",
    intro:
      "Based on IMD Una weather data (38°C+ May–June heat and 650+ mm July–August monsoon rain) and industrial gate rules.",
    blocks: [
      {
        kind: "checklist",
        items: [
          "Prepare an itemised checklist before the survey and separate items you will not move to keep truck size and HP toll lower.",
          "Carry cash, jewellery, original property/company transfer papers, Aadhaar and medicines in your personal bag.",
          "For Mehatpur, Tahliwal or Haroli company quarters, confirm gate entry passes and security timings a day before unloading.",
          "Book 3 to 7 days in advance—or 10 to 14 days early during May–June summer heat and July–August academic/monsoon months.",
          "In May and June (when Una highs cross 38°C), schedule early-morning loading so electronics are not inside a hot truck at noon.",
          "During July and August rains (over 300 mm/month in Una), request extra waterproof stretch film and keep a half-day weather buffer.",
        ],
      },
    ],
  },
  {
    id: "reviews",
    nav: "Reviews",
    title: "Customer Reviews & Walk-In Accountability",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            When booking <strong>packers and movers Chandigarh to Una</strong>, working with a verified local mover
            makes all the difference. From our Manimajra head office ({HEAD_OFFICE.street}, {HEAD_OFFICE.locality},{" "}
            {HEAD_OFFICE.city} - {HEAD_OFFICE.postalCode}), customers on{" "}
            <A href="/testimonial">our customer reviews page</A> have specifically commended our team—Amit Verma noted
            careful packing and punctual handover, Sunita Kapoor praised our polite long-distance crew from packing to
            unpacking, and Neha Gupta highlighted scratch-free car transport.
          </>,
        ],
      },
      {
        kind: "note",
        title: "Verify our head office & get a free Chandigarh to Una quote",
        body: (
          <>
            Inspect our{" "}
            <a
              href={mapsLink(HEAD_OFFICE)}
              target="_blank"
              rel="noopener"
              className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
            >
              Chandigarh Head Office on Google Maps
            </a>{" "}
            or visit <A href="/contact">our contact page</A>. Ready to schedule your household, office or industrial
            staff move? Call{" "}
            <a
              href={`tel:${SITE.phone.tel}`}
              className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
            >
              {SITE.phone.display}
            </a>{" "}
            or{" "}
            <a
              href={whatsappLink("Hi Trans Cargo, please share a quote for Chandigarh to Una shifting.")}
              target="_blank"
              rel="noopener"
              className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
            >
              chat on WhatsApp
            </a>{" "}
            24/7.
          </>
        ),
      },
    ],
  },
];

export const FAQ_TITLE = "Packers and Movers Chandigarh to Una: Frequently Asked Questions";

export const FAQS: FaqItem[] = [
  {
    q: "How long does Chandigarh to Una shifting take?",
    a: "The highway drive from Chandigarh to Una via Ropar, Kiratpur and Nangal is about 110 km and takes roughly 3 to 4 hours for a loaded closed truck. Most 1 BHK and 2 BHK moves packed early in the morning are delivered and unloaded the same evening.",
  },
  {
    q: "How much do packers and movers charge from Chandigarh to Una?",
    a: "Indicative 2026 Chandigarh to Una charges are ₹8,000–₹13,000 for a 1 BHK, ₹12,000–₹18,500 for a 2 BHK, ₹16,000–₹24,000 for a 3 BHK, ₹12,000–₹38,000 for offices, and ₹3,500–₹6,500 per room for industrial staff batches. Because Una is 110 km away with HP toll, rates are higher than Patiala.",
  },
  {
    q: "Do you offer bulk or batch shifting for industrial staff in Una?",
    a: "Yes. We regularly handle industrial staff shifting to Mehatpur, Tahliwal, Haroli, Gagret and Santokhgarh. Two to five employee room loads can be grouped onto one dedicated GPS-tracked truck with room-wise labelling, reducing per-person cost while maintaining fast delivery and proper billing.",
  },
  {
    q: "Do customers receive GPS tracking updates during the Chandigarh to Una move?",
    a: "Yes. Our closed container trucks on the Chandigarh to Una route are GPS-enabled. You can call or WhatsApp our 24/7 coordination desk anytime after dispatch to get live transit status and updated arrival timing at your Una address or factory quarters.",
  },
  {
    q: "Are any special permits or papers needed at the Himachal border?",
    a: "Used personal household goods are exempt from an e-way bill under CGST Rule 138(14); the truck carries our packing list, consignment note and your self-declaration. Our driver pays the one-time Himachal state entry toll (₹170–₹570 by truck weight) at the Mehatpur barrier.",
  },
  {
    q: "Are my goods insured during Chandigarh to Una shifting?",
    a: "Yes. Trans Cargo offers optional transit insurance on household, office and industrial staff moves from Chandigarh to Una. Every item is listed on a signed inventory before sealing the truck, protecting your belongings against accidental transit damage or loss until unloading.",
  },
];
