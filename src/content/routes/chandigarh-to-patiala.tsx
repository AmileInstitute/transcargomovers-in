import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { BRANCHES } from "@/lib/branches";
import { SITE, whatsappLink } from "@/lib/site";
import { HERO, TOWN } from "../cities/images";
import type { RouteContent } from "./types";

/*
 * Primary keyword: "packers and movers Chandigarh to Patiala" (title, H1, lead, H2s, body, FAQ).
 * Secondary keywords: Chandigarh to Patiala shifting, household shifting Chandigarh to Patiala,
 * office relocation Patiala, car transport Chandigarh to Patiala, movers and packers Patiala charges.
 *
 * Sources (all checked in repo / cities/patiala.tsx & branches.ts):
 * - Distance & route: Sector 17 Chandigarh to central Patiala ~68.8 km (~65 to 70 km across the tricity
 *   and Patiala colonies) via Zirakpur (13 km), Banur (27 km, Azizpur toll plaza), Rajpura bypass (42 km),
 *   NH-7 and Dharheri Jattan toll plaza (as cited on /patiala).
 * - Heavy-vehicle rule in Patiala: recurring district order under BNSS s.163 barring heavy vehicles 8 am to
 *   8 pm on Rajpura Chungi – old bus stand – Fountain Chowk (The Mall) – Lower Mall – Mohindra College –
 *   Sanauri Adda (current order 13-11-2026 to 12-01-2027, cited on /patiala).
 * - Prices: aligned 100% with PATIALA_PRICES in src/content/cities/pricing.ts ("Household, to another city:
 *   ₹8,000 – ₹20,000 Within Punjab, e.g. Patiala to Chandigarh"; Office ₹10,000 – ₹35,000; Car ₹4,000 – ₹15,000;
 *   Bike ₹1,500 – ₹5,000) and site.ts PRICING (local 1 BHK ₹4,000–₹8,000, intercity from ₹8,000).
 * - E-way bill: used household effects exempt under CGST Rule 138(14), Annexure item 7.
 * - Vehicle re-registration: Motor Vehicles Act, 1988, Section 47 (12 months in another state).
 * - Local offices: Head Office in Manimajra, Chandigarh (+91 98129 14134); Patiala branch in Bank Colony
 *   (+91 70095 56047, GBP https://maps.app.goo.gl/D4V31fYuvKFzhVkz7); Zirakpur branch in Dhakoli.
 */

const patialaBranch = BRANCHES.find((b) => b.id === "patiala")!;

export const chandigarhToPatiala: RouteContent = {
  slug: "/packers-and-movers-chandigarh-to-patiala",
  from: "Chandigarh",
  to: "/patiala",
  km: 69,
  updated: "2026-12-17",
  metaTitle: "Packers and Movers Chandigarh to Patiala | Trans Cargo",
  metaDescription:
    "Chandigarh to Patiala (~65 km) household and office shifting with careful packing, insured transit and on-time delivery. Free quote.",
  h1: "Packers and Movers Chandigarh to Patiala – Safe & Affordable Shifting",
  lead: "Hire experienced packers and movers Chandigarh to Patiala with Trans Cargo for safe, same-day household shifting, office relocation, and car or bike transport across the ~65–69 km NH-7 corridor. Our trained crews handle multi-layer packing, careful loading, GPS-tracked closed trucks, insured transit, and full unpacking at your Patiala address—backed by our Chandigarh head office in Manimajra and our local Patiala branch in Bank Colony. Prices start around ₹7,000 for a 1 BHK and ₹10,000 for a 2 BHK, confirmed in writing after a free survey.",
  points: [
    "~65–69 km · Same-day delivery",
    "Offices in Chandigarh & Patiala",
    "Insured transit & GPS trucks",
    "Written quote · No hidden charges",
  ],
  image: HERO.loading,
  priceRange: { low: 3000, high: 35000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Trusted Chandigarh to Patiala Shifting for Homes, Offices and Vehicles",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Moving between Chandigarh and Patiala is one of the busiest intercity corridors in the region. Families
              relocating to Urban Estate or Model Town, state government and PSPCL officers on transfer, students and
              faculty shifting near Punjabi University or Thapar Institute, and businesses setting up branches in Patiala
              all need reliable packers and movers Chandigarh to Patiala backed by{" "}
              <A href="/">our Chandigarh head office</A>{" "}
              who know both cities well.
            </>,
            <>
              Even though the road distance is roughly 65 to 69 km, an unorganised tempo move often runs into trouble:
              scratched furniture on narrow Chandigarh sector staircases, rain exposure on open trucks, or daytime
              heavy-vehicle restrictions in central Patiala. With Trans Cargo, one dedicated crew handles your entire{" "}
              <strong>Chandigarh to Patiala shifting</strong> from door to door—packing in the morning, travelling via
              Zirakpur and Rajpura, and unloading the same day. Call{" "}
              <a href={`tel:${SITE.phone.tel}`} className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent">
                {SITE.phone.display}
              </a>{" "}
              or{" "}
              <A href="/request-quote">get a free quote</A>{" "}
              with zero obligation.
            </>,
          ],
        },
      ],
    },
    {
      id: "why-choose",
      nav: "Why us",
      title: "Why Choose Trans Cargo for Chandigarh to Patiala Shifting?",
      intro:
        "Since 2018, Trans Cargo has completed 2,500+ relocations across Chandigarh, Punjab, Haryana and Himachal with our own 50+ member crew.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Experienced in-house packing team",
              text: "Our trained packers handle everything from glass crockery and LED TVs to heavy wardrobes and modular beds without outsourcing to casual daily-wage labour.",
            },
            {
              title: "Offices at both ends of the route",
              text: (
                <>
                  We operate from our head office in Manimajra, Chandigarh, our Zirakpur hub in Dhakoli, and{" "}
                  <A href="/patiala">our Patiala branch in Bank Colony</A>, giving you local accountability at pickup and
                  delivery.
                </>
              ),
            },
            {
              title: "Insured transit with written inventory",
              text: "Every carton and appliance is listed on your consignment note before departure, and optional transit insurance protects your goods against accidental damage or loss.",
            },
            {
              title: "On-time, same-day delivery",
              text: "Because we plan around Zirakpur peak hours and Patiala's 8 am to 8 pm heavy-vehicle restrictions, 1 BHK to 3 BHK moves are delivered and set up on schedule.",
            },
            {
              title: "GPS-enabled closed container trucks",
              text: "Your household goods travel in weather-sealed, GPS-tracked vehicles rather than open tempos, keeping furniture dry and letting our 24/7 desk share live updates.",
            },
            {
              title: "Transparent pricing, no hidden charges",
              text: "We inspect your items via a free home or WhatsApp video survey and give an itemised written quote covering packing, labour, tolls and unloading—no surprise add-ons.",
            },
          ],
        },
      ],
    },
    {
      id: "services",
      nav: "Services",
      title: "Our Services on Chandigarh–Patiala Route",
      intro:
        "Book a complete door-to-door relocation or combine vehicle transport and short-term storage on a single booking.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Household Shifting",
              text: (
                <>
                  Our{" "}
                  <A href="/household-shifting-services">household shifting Chandigarh to Patiala</A>{" "}
                  service covers 1 RK/PG rooms, 1 BHK, 2 BHK, 3 BHK flats and independent kothis. Crews pack kitchen
                  crockery, wardrobes, appliances, sofas and mattresses room by room, dismantle and refit beds, and
                  place every item in your new Patiala home on the same day.
                </>
              ),
            },
            {
              title: "Office / Commercial Relocation",
              text: (
                <>
                  For businesses, clinics and coaching centres planning an{" "}
                  <A href="/office-shifting-services">office relocation to Patiala</A>, we label workstations, files,
                  printers, server racks and IT hardware by department. Weekend and early-morning moves reduce downtime
                  so your staff can resume work quickly at the new office without misplaced documents or tangled cables.
                </>
              ),
            },
            {
              title: "Car and Bike Transportation",
              text: (
                <>
                  Need{" "}
                  <A href="/car-transportation-services">car transport Chandigarh to Patiala</A>{" "}
                  or{" "}
                  <A href="/bike-transportation-services">two-wheeler shifting on the same route</A>? Bikes and scooters
                  are wrapped in foam and bubble wrap and secured upright inside the closed truck, while cars move on
                  dedicated carriers or with an insured driver after a joint scratch and odometer inspection.
                </>
              ),
            },
            {
              title: "Local + Intercity Packing & Unpacking",
              text: (
                <>
                  Whether you want full-home service or packing-only assistance, our{" "}
                  <A href="/packing-moving-services">packing and moving team</A>{" "}
                  brings 5-ply cartons, bubble wrap, corrugated rolls and stretch film. At delivery in Patiala, we
                  unpack major boxes, reassemble furniture, position appliances and clear out used wrapping cartons at your
                  request.
                </>
              ),
            },
            {
              title: "Warehousing / Storage",
              text: (
                <>
                  If your Patiala flat possession is delayed or renovation work is still running, keep your goods safe
                  in our{" "}
                  <A href="/warehousing-services">warehousing and storage facility</A>{" "}
                  near Chandigarh. With 24/7 CCTV surveillance, pest-controlled bays and clean inventory tagging, you can
                  store furniture for days or months and schedule Patiala delivery whenever ready.
                </>
              ),
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Moving with a dog or cat? We also arrange separate AC-car{" "}
              <A href="/pet-moving-services">pet relocation from Chandigarh to Patiala</A>{" "}
              so pets never travel in the goods truck. Call{" "}
              <a href={`tel:${SITE.phone.tel}`} className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent">
                {SITE.phone.display}
              </a>{" "}
              or{" "}
              <a
                href={whatsappLink("Hi Trans Cargo, I need a quote for Chandigarh to Patiala shifting.")}
                target="_blank"
                rel="noopener"
                className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
              >
                message us on WhatsApp
              </a>{" "}
              to bundle services in one quote.
            </>,
          ],
        },
      ],
    },
    {
      id: "process",
      nav: "Process",
      title: "Our Moving Process (Step-by-Step)",
      intro: (
        <>
          A clear six-step workflow—aligned with our{" "}
          <A href="/working-process">standard moving process</A>—keeps every Chandigarh to Patiala move predictable.
        </>
      ),
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Free survey and enquiry",
              text: "Call, WhatsApp or submit the quote form with your Chandigarh sector, Patiala locality, floor details and move date. For larger homes, we arrange a quick home visit or WhatsApp video survey at zero cost.",
            },
            {
              title: "Written quotation",
              text: "You receive an itemised quote stating the truck size, packing materials, crew count, toll charges and total cost in writing before you confirm the booking.",
            },
            {
              title: "Room-by-room packing",
              text: "On moving morning, our crew arrives with cartons, bubble wrap, foam and stretch film. Fragile glassware, electronics and furniture are wrapped, labelled by room and packed neatly.",
            },
            {
              title: "Careful loading",
              text: "Heavy appliances and dismantled bed frames go into the closed truck first and are strapped down so nothing shifts during braking or highway speed breakers.",
            },
            {
              title: "GPS-tracked transit",
              text: "The truck departs via Zirakpur, Banur and Rajpura along NH-7 directly toward Patiala without unloading at intermediate depots, while our support desk stays reachable 24/7.",
            },
            {
              title: "Unloading, refitting and unpacking",
              text: "At your Patiala address, we carry goods into each room by lift or stairs, reassemble beds and tables, unpack major cartons and verify the delivery checklist with you.",
            },
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Chandigarh to Patiala Packers and Movers Charges",
      intro:
        "Indicative 2026 movers and packers Patiala charges for the ~65–69 km route, including packing, loading, highway transport and unloading.",
      blocks: [
        {
          kind: "price",
          caption: "Approximate packers and movers Chandigarh to Patiala charges",
          labelHeading: "Shifting type",
          rows: [
            { label: "Room / PG / few items", price: "Starting from ₹3,000", note: "Part-load or small pickup, student/PG moves" },
            { label: "1 BHK household shifting", price: "₹7,000 – ₹11,000", note: "Small closed truck, 2–3 trained packers" },
            { label: "2 BHK household shifting", price: "₹10,000 – ₹16,000", note: "Most common home size on this route" },
            { label: "3 BHK household shifting", price: "₹14,000 – ₹20,000", note: "Full home with appliances and furniture" },
            { label: "4 BHK / kothi", price: "₹18,000 – ₹28,000+", note: "Large container truck and extra crew" },
            { label: "Office / commercial relocation", price: "₹10,000 – ₹35,000", note: "Based on desks, IT gear and files" },
            { label: "Car transport", price: "₹4,500 – ₹8,500", note: "Door-to-door carrier or insured driver" },
            { label: "Bike / scooter transport", price: "₹2,000 – ₹4,500", note: "Foam-wrapped inside household or carrier truck" },
          ],
          footnote:
            "Indicative 2026 ranges aligned with our published Punjab intercity rates. Your final written quote is confirmed after a free home or video survey and includes toll charges.",
        },
        {
          kind: "table",
          caption: "Key factors that decide Chandigarh to Patiala shifting cost",
          head: ["Cost factor", "How it affects your quote"],
          rows: [
            ["Volume of goods", "The total number of cartons, beds, wardrobes and appliances decides the manpower and packing material needed."],
            ["Floor & lift access", "Ground-floor or service-lift moves take less time and labour than third-floor sector flats without a lift."],
            ["Packing material & fragile items", "LED TVs, glass dining tables, marble tops and delicate crockery require extra bubble wrap, foam or wooden crating."],
            ["Vehicle size & access", "Dedicated 14 ft or 17 ft closed trucks cost more than part-load pickups; narrow walled-city lanes in Patiala may require a shuttle."],
            ["Moving date & season", "Month-end weekends, summer peak (May–June) and Punjab transfer months see higher demand than mid-week dates."],
          ],
        },
        {
          kind: "note",
          title: "Final quote confirmed after free survey",
          body: (
            <>
              Online ranges are estimates so you can budget early. Share photos or a quick walkthrough video on{" "}
              <a href={whatsappLink("Hi Trans Cargo, sharing details for a Chandigarh to Patiala survey.")} target="_blank" rel="noopener" className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent">
                WhatsApp
              </a>{" "}
              or book a free inspection via <A href="/request-quote">our quote form</A>, and we lock your final price in
              writing—also see{" "}
              <A href={blogHref("what-does-it-actually-cost")}>our Chandigarh shifting cost guide</A>.
            </>
          ),
        },
      ],
    },
    {
      id: "route",
      nav: "Route & areas",
      title: "Route Information: Chandigarh to Patiala",
      intro:
        "Most pickups travel south out of Chandigarh through Zirakpur and Banur, take the Rajpura bypass onto NH-7, and enter Patiala from the Rajpura Chungi side.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Patiala highway route (~65–69 km)",
          stops: [
            { name: "Chandigarh", km: 0, note: "Sectors, Manimajra, Mohali, Panchkula" },
            { name: "Zirakpur", km: 13, note: "Ambala–Patiala highway junction" },
            { name: "Banur", km: 27, note: "Azizpur toll plaza" },
            { name: "Rajpura", km: 42, note: "Bypass onto NH-7" },
            { name: "Patiala", km: 69, note: "Dharheri Jattan toll plaza" },
          ],
          footnote:
            "Distance from Sector 17 Chandigarh to central Patiala is ~69 km (~65 km from southern Chandigarh/Mohali/Zirakpur). Travel takes 1 to 1.5 hours by car and 1.5 to 2 hours for a loaded truck depending on Zirakpur and Rajpura traffic.",
        },
        {
          kind: "text",
          body: [
            <>
              We pick up from every Chandigarh sector, Manimajra, Industrial Area Phases 1 and 2, Mohali, Panchkula,
              Zirakpur and Kharar, and deliver across all Patiala neighbourhoods—including Urban Estate Phases 1 to 3,
              Model Town, SST Nagar, Tripuri, Bhadson Road, Sirhind Road (including PDA-Omaxe City), Punjabi University
              campus, Leela Bhawan, Bank Colony and the walled city around Qila Mubarak.
            </>,
            <>
              Whether you book packers and movers Chandigarh to Patiala for an Urban Estate flat or a Model Town kothi,
              one local detail saves hours on delivery day: Patiala enforces a recurring daytime heavy-vehicle restriction
              (8 am to 8 pm) along Rajpura Chungi, the old bus stand, The Mall, Lower Mall and Sanauri Adda. For homes
              inside that zone or in narrow bazaar streets, we schedule morning/evening entry or shuttle goods in a
              smaller vehicle. Read our dedicated{" "}
              <A href="/patiala">packers and movers in Patiala</A>{" "}
              page for locality notes and climate charts, or see{" "}
              <A href="/packers-and-movers-chandigarh-to-banur">Chandigarh to Banur shifting rates</A>{" "}
              for moves stopping midway on NH-7.
            </>,
          ],
        },
        { kind: "figure", ...TOWN.patiala },
      ],
    },
    {
      id: "packing",
      nav: "Packing",
      title: "Packing Materials We Use",
      intro:
        "Even a ~65 km highway run crosses flyover joints, speed breakers and toll approaches—proper cushioning keeps every item scratch-free.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Double-layer bubble wrap",
              text: "Used for LED TVs, microwaves, mirrors, glassware, photo frames and delicate showpieces to absorb road vibration and accidental bumps.",
            },
            {
              title: "5-ply heavy-duty corrugated boxes",
              text: "Strong multi-wall cartons keep books, kitchen utensils, clothes and office files dry, stacked neatly and labelled by room for fast unpacking.",
            },
            {
              title: "Stretch film & EPE foam sheets",
              text: "Water-resistant stretch wrap seals mattresses, fabric sofas and wooden tables against dust and monsoon drizzle, while foam sheets prevent friction scuffs.",
            },
            {
              title: "Wooden crating & corner guards",
              text: "Custom wooden crates and corrugated edge protectors safeguard marble table tops, large glass panels, chandeliers and heavy electronics.",
            },
          ],
        },
      ],
    },
    {
      id: "insurance",
      nav: "Insurance & safety",
      title: "Insurance, Safety & Paperwork",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              <strong>How transit insurance works:</strong> Before loading begins in Chandigarh, our supervisor prepares a
              signed packing inventory and consignment note (bilty) covering your household or office goods. When you opt
              for transit insurance, your shipment is covered against accidental damage or transit loss from pickup to
              unloading. You declare the value of the goods at booking, and the premium is shown clearly on your quote.
            </>,
            <>
              <strong>Claim process and border rules:</strong> At delivery in Patiala, inspect fragile items before
              signing the delivery slip. If any item is damaged, note it on the acknowledgement, take clear photos the
              same day and call{" "}
              <a href={`tel:${SITE.phone.tel}`} className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent">
                {SITE.phone.display}
              </a>{" "}
              so we can process the settlement—see{" "}
              <A href={blogHref("how-to-file-a-claim")}>how to file a damage claim step by step</A>. For paperwork, used
              personal household goods do not require an e-way bill between Chandigarh UT and Punjab under{" "}
              <A href={blogHref("e-way-bill-household")}>CGST Rule 138(14)</A>, while a Chandigarh-registered car or bike
              kept in Punjab for over 12 months requires state re-registration under Section 47 of the Motor Vehicles Act.
            </>,
          ],
        },
      ],
    },
    {
      id: "tips",
      nav: "Shifting tips",
      title: "Tips for Smooth Chandigarh to Patiala Shifting",
      intro: "A short pre-move checklist keeps your Chandigarh to Patiala shifting day calm and on schedule.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Make a room-by-room item list and declutter old furniture or appliances before the survey so you only pay for what you keep.",
            "Keep jewellery, cash, original property/vehicle papers, laptops and daily medicines with you rather than inside the moving truck.",
            "Book 3 to 7 days in advance—or 10 to 14 days ahead during May–June summer peak or Punjab government transfer months.",
            "Reserve the service lift and truck parking in your Chandigarh sector or Patiala society a day before moving.",
            "Share exact Patiala street details at the survey so we can plan around the 8 am–8 pm heavy-vehicle restriction or narrow old-city lanes.",
            "Allow a morning buffer in December–January highway fog, and ask for waterproof stretch-film wrapping during July–September rains.",
          ],
        },
      ],
    },
    {
      id: "reviews",
      nav: "Reviews",
      title: "Customer Reviews & Local Accountability",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Customers booking packers and movers Chandigarh to Patiala choose Trans Cargo because we operate real
              walk-in offices you can visit in{" "}
              <strong>Manimajra, Chandigarh</strong> and <strong>Bank Colony, Patiala</strong> ({patialaBranch.phone.display}
              )—never an anonymous broker call centre. On our{" "}
              <A href="/testimonial">customer reviews page</A>, Amit Verma highlighted our careful packing and on-time
              handover without hassle, Vikram Singh noted our fast and pocket-friendly team, and Neha Gupta praised her
              scratch-free car delivery.
            </>,
          ],
        },
        {
          kind: "note",
          title: "Read live Google reviews for Chandigarh & Patiala",
          body: (
            <>
              You can inspect verified customer feedback directly on Google Maps for our{" "}
              <a
                href={patialaBranch.mapsUrl}
                target="_blank"
                rel="noopener"
                className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent"
              >
                Patiala Bank Colony branch
              </a>{" "}
              or read all office profiles on{" "}
              <A href="/testimonial">our testimonials page</A>. Ready to plan your move? Call{" "}
              <a href={`tel:${SITE.phone.tel}`} className="font-medium text-ink underline decoration-accent/50 underline-offset-[3px] hover:text-accent">
                {SITE.phone.display}
              </a>{" "}
              or <A href="/contact">contact our team</A>.
            </>
          ),
        },
      ],
    },
  ],

  servicesIntro:
    "Every moving service—household shifting, office relocation, car and bike transport, packing and storage—is available on the Chandigarh to Patiala route.",

  faqTitle: "Packers and Movers Chandigarh to Patiala: Frequently Asked Questions",
  faqs: [
    {
      q: "How long does Chandigarh to Patiala shifting take?",
      a: "The road drive from Chandigarh to Patiala is roughly 65 to 69 km via Zirakpur, Banur and Rajpura, taking 1.5 to 2 hours for a loaded truck. Most 1 BHK and 2 BHK homes finish packing, transit and unloading within 6 to 9 hours on the same day.",
    },
    {
      q: "How much do packers and movers charge from Chandigarh to Patiala?",
      a: "Indicative 2026 Chandigarh to Patiala charges are around ₹7,000–₹11,000 for a 1 BHK, ₹10,000–₹16,000 for a 2 BHK, ₹14,000–₹20,000 for a 3 BHK, and ₹10,000–₹35,000 for offices. Final pricing depends on volume, floor access and packing needs, and is confirmed after a free survey.",
    },
    {
      q: "Are my goods insured during Chandigarh to Patiala shifting?",
      a: "Yes. Trans Cargo offers optional transit insurance for household and office moves from Chandigarh to Patiala. Every item is recorded on an inventory list and consignment note before loading, covering your belongings against accidental damage or transit loss until unloading is completed.",
    },
    {
      q: "Can Chandigarh to Patiala household shifting be done in one day?",
      a: "Yes. Homes up to 3 BHK are normally packed in Chandigarh in the morning, driven down NH-7 around midday, and unloaded and set up in Patiala the same afternoon or evening. For 4 BHK kothis or large offices, packing may start the day before.",
    },
    {
      q: "Can I transport my car or bike from Chandigarh to Patiala?",
      a: "Yes. Motorcycles and scooters (₹2,000–₹4,500) are foam-wrapped and secured inside your household truck or a dedicated carrier. Cars (₹4,500–₹8,500) travel door to door on a carrier or with an insured driver after a joint odometer and condition check.",
    },
    {
      q: "How many days in advance should I book packers and movers Chandigarh to Patiala?",
      a: "Book 3 to 7 days in advance for regular dates so we can reserve the right closed truck and crew. During month-end weekends, May–June summer rush or Punjab transfer season, booking 10 to 14 days early helps lock your preferred morning slot.",
    },
  ],
};
