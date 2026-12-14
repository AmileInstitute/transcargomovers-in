import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "@/content/types";
import { blogHref } from "@/lib/blog";
import { TRICITY_PRICES } from "../cities/pricing";

export const PATH = "/room-shifting-in-chandigarh";

export const TITLE = "Room Shifting in Chandigarh | PG & 1 RK ₹1,500+ | Trans Cargo";
export const DESCRIPTION =
  "Room shifting in Chandigarh from ₹1,500: PG, hostel, 1 RK and studio moves across Sectors 14–47, Mohali, Kharar, Zirakpur & Panchkula. Written quote.";

export const H1 = "Room shifting in Chandigarh";
export const LEAD =
  "Trans Cargo handles single-room, PG, hostel and 1 RK shifting across every sector of Chandigarh and nearby tricity towns. Local room shifting in Chandigarh starts at ₹1,500 to ₹4,000 for basic luggage and furniture, and ₹3,500 to ₹8,000 for a furnished 1 RK with fridge and washing machine. Most moves finish in two to four hours on the same day, with no minimum load.";

export const POINTS = [
  "PG, hostel & 1 RK moves from ₹1,500",
  "Same-day shifting across Chandigarh",
  "No minimum load · Written quote",
  "Optional bike transport & storage",
];

export const IMAGE = {
  src: "/images/doorstep.webp",
  alt: "Trans Cargo mover handing a sealed carton at the doorstep during a room shift in Chandigarh",
};

export const PRICE_RANGE = { low: 1500, high: 14000 };

const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";

export const NEARER_CITIES = [
  "/mohali",
  "/kharar-mohali",
  "/zirakpur",
  "/panchkula",
  "/dhakoli",
  "/new-chandigarh",
  "/dera-bassi",
  "/pinjore",
  "/baddi",
  "/solan",
  "/patiala",
  "/ambala-cantt",
];

export const SECTIONS: Section[] = [
  {
    id: "overview",
    nav: "Overview",
    title: "Door-to-door room shifting for students, PG residents and working tenants",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            Not every move in Chandigarh needs a 17-foot truck and a five-person crew. Thousands of students, interns,
            competitive-exam aspirants and salaried professionals live in single rooms, paying-guest (PG)
            accommodations, college hostels and 1 RK studio floors across the city. When a semester ends, a job
            location changes or a lease expires, you only have one room&apos;s belongings to move—yet hiring random
            roadside pickups still brings hidden costs, late arrivals and damaged screens.
          </>,
          <>
            Our dedicated <strong>room shifting in Chandigarh</strong> service is built specifically for compact loads.
            Whether you are moving six cartons and a suitcase out of a Sector 15 PG or shifting a full 1 RK with a
            single bed, study desk, mini-fridge, cooler and wardrobe across to Mohali, Kharar, Zirakpur or Panchkula,
            you get trained packers, properly sized vehicles, clear pricing and a written quote before loading begins. If
            you are relocating a full family home rather than one room, see our{" "}
            <A href="/household-shifting-services">complete household shifting services in Chandigarh</A>.
          </>,
        ],
      },
      {
        kind: "checklist",
        title: "What our Chandigarh room shifting service includes",
        items: [
          "Free quote from a quick WhatsApp photo or video list of your room",
          "Small pickup or mini truck matched to your load so you never pay for wasted space",
          "Quality cartons, bubble wrap, stretch film and heavy tape for fragile items",
          "Safe packing for monitors, laptops, study lamps, books and kitchenware",
          "Dismantling and reassembly of single beds, study tables and folding racks",
          "Staircase carrying from upper-floor PGs and independent kothi portions",
          "Same-day door-to-door pickup and drop across Chandigarh and tricity areas",
          "Optional two-wheeler transport or short-term box storage between leases",
        ],
      },
      {
        kind: "note",
        title: "Zero minimum load — pay only for what you move",
        body: "Even if you only have four cartons, two suitcases, a mattress and an office chair, we take the job. You do not have to pay 1 BHK rates for a single-room move.",
      },
    ],
  },
  {
    id: "pricing",
    nav: "Prices",
    title: "Room shifting charges in Chandigarh and nearby towns",
    intro:
      "Room shifting rates depend on how many items you have, whether your floor has a lift, and how far the new room is. Below are indicative 2026 prices covering packing, loading, transport and unloading.",
    blocks: [
      {
        kind: "price",
        caption: "Room, PG and 1 RK shifting prices in Chandigarh (2026)",
        labelHeading: "Room / Load Type",
        rows: [
          {
            label: "Hostel / PG luggage only",
            price: "₹1,500 – ₹2,500",
            note: "4–8 cartons, suitcases, bucket, cooler (no heavy furniture)",
          },
          {
            label: "Standard single room / PG",
            price: tri("Room or PG shifting"),
            note: "Single bed or mattress, study desk, chair, cooler, 6–10 cartons",
          },
          {
            label: "Furnished 1 RK / Studio",
            price: tri("1 BHK flat"),
            note: "Bed, almirah, fridge, washing machine, gas stove & kitchenware",
          },
          {
            label: "Room shift to Mohali / Kharar",
            price: "₹1,800 – ₹5,000",
            note: "10–20 km tricity move; depends on load & stairs",
          },
          {
            label: "Room shift to Zirakpur / Panchkula",
            price: "₹1,500 – ₹4,500",
            note: "12–15 km tricity move; includes society gate coordination",
          },
          {
            label: "Room + Bike / Scooter combined",
            price: "₹2,500 – ₹6,500",
            note: "Same-vehicle tricity or nearby-city transport",
          },
          {
            label: "Outstation room move (Delhi / Shimla / Patiala)",
            price: "₹5,000 – ₹14,000",
            note: "Part-load or dedicated small pickup based on route",
          },
        ],
        footnote:
          "Indicative 2026 rates. Final price is confirmed in writing after reviewing your item list, floors and addresses—no surprise charges on moving day.",
      },
      {
        kind: "table",
        caption: "What changes the price of a room shift in Chandigarh",
        head: ["Price factor", "How it affects your quote", "How to keep the bill low"],
        rows: [
          [
            "Load volume & appliances",
            "A bed, fridge and washing machine need a mini truck and two helpers; luggage alone fits a small pickup.",
            "Sell bulky old coolers or worn foam mattresses before the move.",
          ],
          [
            "Stairs without a lift",
            "Many Sector 15, 22 and 34 PGs sit on second or third floors with tight staircases, needing extra carrying time.",
            "Share the exact floor and stair width upfront so the right crew comes.",
          ],
          [
            "Packing scope",
            "Full packing for books, monitors, crockery and clothes takes extra cartons and bubble wrap.",
            "Pack clothes and shoes in your own suitcases and duffels beforehand.",
          ],
          [
            "Truck parking distance",
            "Narrow PG lanes where a truck parks 50 to 80 metres away add manual carrying effort.",
            "Choose an 8 am start before parked cars block sector residential lanes.",
          ],
          [
            "Date & season",
            "Month-ends (28th–3rd) and May–July hostel vacating weeks see higher vehicle demand.",
            "Book 3 to 5 days ahead, or pick a mid-month Tuesday to Thursday slot.",
          ],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Wondering if renting a pickup yourself would save money on a tiny move? Our breakdown of{" "}
            <A href={blogHref("packers-and-movers-chandigarh-vs-diy")}>
              packers and movers Chandigarh vs DIY shifting costs
            </A>{" "}
            compares tempo hire, cartons and helper wages line by line. You can also check practical tactics in our{" "}
            <A href={blogHref("moving-on-a-budget")}>guide to budget shifting in Chandigarh under ₹10,000</A> or{" "}
            <A href="/request-quote">request a fixed written quote for your room move</A>.
          </>,
        ],
      },
    ],
  },
  {
    id: "sectors",
    nav: "Chandigarh sectors",
    title: "Chandigarh sectors we cover for PG, hostel and 1 RK moves",
    intro:
      "Every sector in Chandigarh—from the university belt in the north to southern Housing Board blocks and Manimajra—has different lane widths, stair layouts and loading hours.",
    blocks: [
      {
        kind: "table",
        caption: "Sector-by-sector room shifting guide in Chandigarh",
        head: ["Chandigarh Sectors", "Key landmarks & tenants", "What moving here involves"],
        rows: [
          [
            "Sectors 14, 15 & 25",
            "Panjab University main campus, Sector 25 campus, PU hostels & Sector 15 PG market",
            "Dense PGs on 2nd/3rd floors with narrow stairs. Early morning loading avoids parked student two-wheelers.",
          ],
          [
            "Sectors 11 & 12",
            "PGIMER, Punjab Engineering College (PEC) & Post Graduate Govt College",
            "Medical residents, nursing staff and engineering students moving with study setups and cycles/bikes.",
          ],
          [
            "Sectors 17, 21 & 22",
            "ISBT-17, Shastri Market, Sector 22 PGs & SCO office staff",
            "Busy market surroundings. Loading before 10 am keeps the pickup clear of daytime shopping traffic.",
          ],
          [
            "Sectors 32, 34, 35 & 36",
            "GMCH-32, Sector 34 coaching hub & southern PG clusters",
            "Mix of independent floor PGs and 1 RK units; high turnover at month-end and after exam cycles.",
          ],
          [
            "Sectors 37 to 47 & ISBT-43",
            "Chandigarh Housing Board (CHB) flats & southern residential sectors",
            "Staircase flats and quick exit routes toward Mohali, Kharar and highway buses.",
          ],
          [
            "Manimajra & Chandigarh IT Park",
            "Rajiv Gandhi Chandigarh Technology Park & eastern Chandigarh",
            "Salaried IT staff shifting 1 RK rooms or moving across to Panchkula, Dhakoli and Zirakpur.",
          ],
        ],
      },
      {
        kind: "cards",
        items: [
          {
            title: "Hostel & campus moves",
            text: "For Panjab University, PEC or GMCH students vacating hostels, our pickup enters up to the permitted gate/hostel lane and helps carry trunks, mattresses and coolers down cleanly.",
          },
          {
            title: "Sector PG & kothi upper floors",
            text: "Most rented rooms in Sectors 15, 21, 22 and 34 are upper kothi portions without lifts. Two trained loaders handle tight staircase turns without scuffing landlord walls.",
          },
          {
            title: "Working-professional 1 RK studios",
            text: "If you work weekdays, we schedule evening or Sunday room moves so you do not miss office hours. Most 1 RK moves finish inside three to four hours.",
          },
          {
            title: "Sector market & SCO rooms",
            text: "Rooms above shops in Sectors 17, 22 and 34 require loading ahead of peak market rush. We plan early-morning arrival so the vehicle parks right by the rear stair entry.",
          },
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Still deciding which Chandigarh neighbourhood fits your daily commute or college routine? Read our comparison
            of the <A href={blogHref("best-sectors")}>best sectors in Chandigarh for families and students</A> before
            locking your next room.
          </>,
        ],
      },
    ],
  },
  {
    id: "nearer-areas",
    nav: "Nearer areas",
    title: "Room shifting to nearer areas around Chandigarh",
    intro:
      "A huge share of room shifting in Chandigarh crosses into neighbouring tricity towns within 10 to 25 km—where rents are lower, societies have lifts and IT or university campuses sit close by.",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            Whether you are upgrading from a Sector 15 PG to a shared flat in Mohali, moving near Chandigarh University
            in Kharar, or shifting closer to offices in Panchkula and Zirakpur, all neighbouring tricity towns count as
            same-day local moves. We run small pickups and mini trucks across every nearby corridor daily, planning
            society gate passes, lift timings and highway rush hours in advance.
          </>,
        ],
      },
      {
        kind: "table",
        caption: "Nearer areas served for room shifting from Chandigarh",
        head: ["Nearer area", "Distance from Chandigarh", "Popular pockets for rooms & 1 RK", "Local moving note"],
        rows: [
          [
            "Mohali (SAS Nagar)",
            "~10 km",
            "Phases 1–11, Sectors 66–71, Industrial Area Phases 7–8B, Airport Road, IT City",
            "Phase kothis involve stairs; gated sectors require society gate entry and lift slots.",
          ],
          [
            "Kharar",
            "~20 km",
            "Sunny Enclave, Landran Road, Kurali Road, Gharuan campus belt",
            "High student demand; watch evening traffic on Kharar highway and narrow old-town lanes.",
          ],
          [
            "Zirakpur",
            "~12 km",
            "VIP Road, Patiala Road, Baltana, Lohgarh, Peer Muchalla",
            "High-rise societies ask for NOC, cleared dues and daytime service-lift bookings.",
          ],
          [
            "Panchkula",
            "~12 km",
            "Sectors 2–17, Sector 20 societies, Sector 22 IT Park, MDC, Chandimandir",
            "Smooth sector roads; core sectors have kothi stairs while Sector 20 runs on lift hours.",
          ],
          [
            "Dhakoli",
            "~14 km",
            "Old Ambala Road apartments & builder floors bordering Panchkula",
            "Tight internal society lanes favour compact pickups over large trucks.",
          ],
          [
            "New Chandigarh",
            "~15 km",
            "Mullanpur, Medicity staff housing, Omaxe & Eco City",
            "New towers may have newly commissioned lifts; confirm building entry a day prior.",
          ],
          [
            "Dera Bassi",
            "~22 km",
            "Chandigarh–Ambala highway colonies & Barwala Road",
            "Quick highway run for industrial staff and college students; early loading beats highway rush.",
          ],
          [
            "Pinjore",
            "~22 km",
            "Pinjore–Kalka foothills belt & nearby residential colonies",
            "Ideal for Panchkula, Baddi or Kalka commuters seeking quieter, lower-rent rooms.",
          ],
        ],
      },
      {
        kind: "cards",
        items: [
          {
            title: "Chandigarh to Mohali & Kharar",
            text: (
              <>
                Our busiest student and IT corridor. Book{" "}
                <A href="/mohali">room and flat shifting in Mohali</A> across Phases 1–11 and Airport Road, or{" "}
                <A href="/kharar-mohali">affordable student PG moves in Kharar</A> near Sunny Enclave and Gharuan
                campuses.
              </>
            ),
          },
          {
            title: "Chandigarh to Zirakpur & Dhakoli",
            text: (
              <>
                Popular with young professionals looking for modern 1 RK or shared society apartments. Explore{" "}
                <A href="/zirakpur">society room and flat shifting in Zirakpur</A> along VIP Road and Patiala Road, or{" "}
                <A href="/dhakoli">compact apartment moves in Dhakoli</A>.
              </>
            ),
          },
          {
            title: "Chandigarh to Panchkula & Pinjore",
            text: (
              <>
                Favoured by IT Park staff, hospital trainees and calm-sector renters. See{" "}
                <A href="/panchkula">room shifting across Panchkula sectors</A> and Sector 20, or{" "}
                <A href="/pinjore">local moves to Pinjore</A> on the foothills corridor.
              </>
            ),
          },
          {
            title: "New Chandigarh & Dera Bassi corridors",
            text: (
              <>
                Moving for a medical role near Medicity or a job along the Ambala highway? We run dedicated trips for{" "}
                <A href="/new-chandigarh">New Chandigarh (Mullanpur) shifting</A>,{" "}
                <A href="/dera-bassi">Dera Bassi room and staff moves</A> and{" "}
                <A href="/packers-and-movers-chandigarh-to-banur">Chandigarh to Banur and Chitkara student shifting</A>.
              </>
            ),
          },
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Unsure whether to rent your next room in Mohali, Zirakpur or Panchkula? Check our detailed comparison of{" "}
            <A href={blogHref("where-to-shift-mohali-zirakpur-or-panchkula")}>
              monthly rents, sectors and moving tips for Mohali, Zirakpur and Panchkula
            </A>
            .
          </>,
        ],
      },
    ],
  },
  {
    id: "packing-process",
    nav: "Packing & steps",
    title: "How we pack and move a room or 1 RK in a few hours",
    intro:
      "Because a single room has smaller volume, proper sorting and protection keep everything intact without stretching the job all day.",
    blocks: [
      {
        kind: "steps",
        items: [
          {
            title: "Send room photos or item list on WhatsApp",
            text: "Share a 30-second video of your room, plus old and new sectors, floor numbers and lift availability.",
          },
          {
            title: "Receive a fixed written quote",
            text: "We confirm the vehicle size, packing materials, crew count and exact charge upfront—typically within 15 minutes.",
          },
          {
            title: "Pack fragile electronics, books and kitchen items",
            text: "The crew brings cartons, bubble wrap, foam sheets and tape. Monitors, mirrors and crockery get multi-layer wrapping; books go into small easy-to-lift boxes.",
          },
          {
            title: "Dismantle single beds and study tables",
            text: "Folding cots are strapped, while bolted single beds and study desks are dismantled cleanly with screws bagged and taped to the frame.",
          },
          {
            title: "Load safely and travel across Chandigarh",
            text: "Mattresses and appliances are covered with stretch film to block dust. Mini-fridges and washing machines stay upright inside the vehicle.",
          },
          {
            title: "Unload, place and reassemble in your new room",
            text: "Everything is carried upstairs or via the service lift, placed where you want it, and beds/tables are bolted back together before we leave.",
          },
        ],
      },
      {
        kind: "table",
        caption: "How each common room-shifting item is protected",
        head: ["Room item", "Packing method", "Why it matters"],
        rows: [
          [
            "Laptop, monitor & LED TV",
            "Foam sheet + double bubble wrap + rigid corrugated sleeve",
            "Protects screens from pressure bumps on sector speed breakers.",
          ],
          [
            "Books, notes & files",
            "Small heavy-duty cartons taped along seams",
            "Prevents bottoms bursting and keeps weight manageable on PG stairs.",
          ],
          [
            "Single bed & study desk",
            "Dismantled where bolted; corners wrapped in corrugated sheet",
            "Lets large frames clear narrow sector kothi staircase turns.",
          ],
          [
            "Mattress & pillows",
            "Sealed in thick stretch film or polythene cover",
            "Keeps bed linen clean from dust, stairs and vehicle floors.",
          ],
          [
            "Mini-fridge & washing machine",
            "Emptied, taped shut, wrapped in foam & strapped upright",
            "Protects compressor lines and prevents door dents.",
          ],
          [
            "Induction stove, mixer & crockery",
            "Individually wrapped in bubble/paper inside cushioned cartons",
            "Avoids cracked glass tops and chipped plates during loading.",
          ],
          [
            "Desert cooler & fan",
            "Drained dry, blades secured, wrapped against water leaks",
            "Stops leftover water wetting books or mattresses in transit.",
          ],
          [
            "Clothes & shoes",
            "Your suitcases/duffels or clean wardrobe cartons",
            "Saves box cost and makes unpacking on day one effortless.",
          ],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Need extra protective wrapping for expensive monitors, musical instruments or glass items? See our dedicated{" "}
            <A href="/packing-moving-services">packing and moving services in Chandigarh</A>, or read{" "}
            <A href={blogHref("how-to-pack-books")}>how to pack books, study notes and files without tearing boxes</A>{" "}
            and <A href={blogHref("how-to-pack-clothes")}>how to pack clothes efficiently in suitcases and bags</A>.
          </>,
        ],
      },
    ],
  },
  {
    id: "vehicles-extras",
    nav: "Vehicles & add-ons",
    title: "Right-sized vehicles, two-wheeler shifting and summer storage",
    blocks: [
      {
        kind: "table",
        caption: "Vehicles used for room shifting in Chandigarh",
        head: ["Vehicle", "Ideal load size", "Best suited for"],
        rows: [
          [
            "Compact goods pickup / 3-wheeler",
            "4–10 cartons, suitcases, mattress, study chair, cooler",
            "Hostel rooms, tight PG lanes in Sectors 15, 22 and Kharar",
          ],
          [
            "Tata Ace / Mini truck (closed or covered)",
            "Single bed, study table, mini-fridge, washing machine + 10–15 cartons",
            "Full PG rooms, 1 RK studios and room + scooter combined moves",
          ],
          [
            "Shared / part-load intercity truck",
            "10–20 cartons + small appliances going out of station",
            "Students or job movers relocating from Chandigarh to Delhi, Shimla or Patiala",
          ],
        ],
      },
      {
        kind: "cards",
        items: [
          {
            title: "Move your bike or scooty together",
            text: (
              <>
                Shifting out of Chandigarh after college or an internship? Combine your room cartons with{" "}
                <A href="/bike-transportation-services">insured bike and scooter transport from Chandigarh</A> on one
                booking instead of dealing with two vendors.
              </>
            ),
          },
          {
            title: "Summer-break & lease-gap storage",
            text: (
              <>
                Vacating a PG in May before your new flat opens in July? Keep trunks, books and appliances in{" "}
                <A href="/warehousing-services">CCTV-monitored warehousing and storage in Chandigarh</A> until you return.
              </>
            ),
          },
          {
            title: "No e-way bill needed for personal goods",
            text: (
              <>
                Moving room luggage across the Punjab or Haryana border to Mohali, Zirakpur or Panchkula? Read why{" "}
                <A href={blogHref("e-way-bill-household")}>used personal goods are exempt from GST e-way bills</A> and
                what ID papers to keep handy.
              </>
            ),
          },
          {
            title: "Items that travel with you, not in the truck",
            text: "Always carry laptops, cash, gold, Aadhaar/passport originals, college certificates and half-used LPG gas cylinders or fuel yourself—flammables cannot ride inside moving trucks.",
          },
        ],
      },
    ],
  },
  {
    id: "checklist",
    nav: "Checklist",
    title: "Room shifting checklist before the pickup arrives",
    intro:
      "Ten minutes of preparation the evening before turns a four-hour room shift into a smooth two-hour move.",
    blocks: [
      {
        kind: "checklist",
        items: [
          "Defrost your mini-fridge, drain the cooler and empty the washing machine hose the night before.",
          "Inform your PG warden, landlord or society security 24 hours ahead so gate entry stays smooth.",
          "Clear pending rent, electricity sub-meter dues or society charges and take meter photos.",
          "Pack clothes, bedding and shoes into suitcases, travel bags and big zip bags.",
          "Back up your laptop and label power adapters, Wi-Fi router cables and extension boards.",
          "Check under the bed, wardrobe loft and bathroom shelves so nothing stays behind.",
          "Photograph the empty room after loading so getting your security deposit back is straightforward.",
          "Keep phone chargers, medicines, keys, rent agreement and drinking water in your backpack.",
        ],
      },
      {
        kind: "note",
        title: "Splitting a pickup with roommates or friends",
        body: "If two or three students from the same hostel or PG block are shifting to the same sector in Mohali, Kharar or Zirakpur on the same day, you can combine your luggage into one mini truck and split the transport cost evenly.",
      },
    ],
  },
];

export const FAQ_TITLE = "Questions about room shifting in Chandigarh";

export const FAQS: FaqItem[] = [
  {
    q: "How much does room shifting in Chandigarh cost?",
    a: "Local room shifting in Chandigarh typically costs ₹1,500 to ₹4,000 for PG or hostel luggage (bed, table, cooler and cartons), and ₹3,500 to ₹8,000 for a full 1 RK studio with fridge and washing machine. Exact pricing depends on item volume, staircase floors and distance.",
  },
  {
    q: "Is there a minimum load requirement for single-room shifting?",
    a: "No. Whether you have just four cartons, two suitcases and a mattress or a complete 1 RK flat, we handle small loads with right-sized pickups so you do not pay full 1 BHK or 2 BHK charges.",
  },
  {
    q: "How long does a room or PG shift take within Chandigarh?",
    a: "Most local room and PG shifts inside Chandigarh, Mohali, Panchkula, Zirakpur or Kharar finish within two to four hours on the same day—including packing, loading, travel and unloading.",
  },
  {
    q: "Do you handle upper-floor PGs without a lift in Sectors 15, 22 or 34?",
    a: "Yes. Many PGs and kothi portions in Chandigarh sit on second or third floors without elevators. Our crew carries beds, mattresses, coolers and cartons down narrow stairs carefully, dismantling bolted furniture where needed.",
  },
  {
    q: "Can I shift my room from Chandigarh to Mohali, Kharar, Zirakpur or Panchkula?",
    a: "Yes. All nearby tricity towns—including Mohali, Kharar, Zirakpur, Panchkula, Dhakoli, New Chandigarh, Dera Bassi and Pinjore—are covered as same-day local moves, typically costing ₹1,500 to ₹5,000 depending on volume.",
  },
  {
    q: "Are packing cartons and bubble wrap included in room shifting?",
    a: "Yes, when you book full packing with us. We bring cartons, bubble wrap, foam sheets, stretch film and tape for fragile items, monitors, books and kitchenware. Packing your own clothes in suitcases helps reduce material cost further.",
  },
  {
    q: "Can I send my scooter or bike along with my room luggage?",
    a: "Yes. On local tricity moves you can ride your two-wheeler across yourself, or load it in the same mini truck with padded wrapping. For outstation moves, we pack and ship your bike or scooty on the same booking.",
  },
  {
    q: "Can you store my PG luggage during summer break or between leases?",
    a: "Yes. If your hostel or PG lease ends before your next room is ready, we pick up your packed boxes and store them in our 24/7 CCTV-monitored warehouse in Chandigarh, then deliver them when you return.",
  },
  {
    q: "How early should I book room shifting in Chandigarh?",
    a: "Book 3 to 5 days ahead for normal weekdays, and 7 to 10 days ahead around month-ends (28th to 3rd) or May–July hostel vacating season. Same-day pickups are often available if you call early in the morning.",
  },
  {
    q: "Do I need an e-way bill to move personal room luggage into Mohali or Panchkula?",
    a: "No. Under CGST Rule 138(14), used personal and household goods do not require an e-way bill when crossing between Chandigarh, Punjab and Haryana. Carry your photo ID and our consignment note or packing list.",
  },
  {
    q: "Can I book a room shift on Sunday or in the evening after office?",
    a: "Yes. Working professionals and students often prefer Sunday mornings or evening slots after coaching or office hours. For gated societies in Zirakpur, Mohali or Sector 20 Panchkula, check whether Sunday goods movement is permitted before fixing the time.",
  },
  {
    q: "How do I avoid extra charges on moving day for a single room?",
    a: "Share your full item count, exact floor number, staircase width and parking distance during the WhatsApp quote. Having clothes and small belongings packed before the crew arrives also prevents waiting time and keeps the final bill identical to your written quote.",
  },
];
