import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const kharar: CityContent = {
  slug: "/kharar-mohali",
  metaTitle: "Packers and Movers in Kharar, Mohali | Trans Cargo",
  metaDescription:
    "Packers and movers in Kharar for Sunny Enclave, Landran Road, Kurali Road and the old town. Student rooms from ₹1,500, flats from ₹3,500. Free quote.",
  h1: "Packers and movers in Kharar",
  lead: "Trans Cargo moves families, students and offices in Kharar, from Sunny Enclave and the societies on Landran Road and Kurali Road to the old town. Room shifting starts at about ₹1,500 and a 1 BHK flat costs ₹3,500 to ₹8,000, with a written quote before the move.",
  points: ["Sunny Enclave, Landran Road, Kurali Road", "Student and PG room shifting", "Local office in Sunny Enclave, Kharar"],
  updated: "2026-12-26",
  image: HERO.wrapping,
  priceRange: { low: 1500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Kharar: old town lanes, new societies and student rooms",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Kharar sits on the highway from Chandigarh towards Ropar, and in a decade it has changed from a market
              town into one of the busiest residential areas of Mohali district. The old town still has independent
              houses on tight lanes. Around it, Sunny Enclave and the roads to Landran and Kurali are lined with new
              apartment societies. And the colleges and universities nearby bring thousands of students who move
              rooms every year.
            </>,
            <>
              So one town needs three kinds of move: a careful carry out of a narrow lane, a society shift that runs
              on lift timings, and a quick, low-cost room shift for a student. We price and plan each of them
              separately instead of quoting one rate for everything.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we do most often in Kharar",
          items: [
            "Flat shifting within Sunny Enclave and Landran Road",
            "Kharar to Mohali and Chandigarh, and back",
            "Student and PG room shifting near the campuses",
            "First move-ins into newly built societies",
            "Houses in the old town",
            "Bike transport for students going home or joining college",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Areas of Kharar we cover",
      intro: "All of Kharar and the villages and campuses around it are covered.",
      blocks: [
        {
          kind: "table",
          caption: "Kharar localities and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "Sunny Enclave",
              "A large township of plotted houses, builder floors and flats. Upper floors are often stairs only.",
            ],
            [
              "Landran Road",
              "Newer apartment societies with lifts and gated entry. Many residents are moving in for the first time.",
            ],
            [
              "Kurali Road",
              "Societies and colonies along the road towards Kurali, with a mix of flats and independent houses.",
            ],
            [
              "Old Kharar town",
              "Independent houses on narrow market lanes. Goods are often carried to a truck parked on the main road.",
            ],
            [
              "Gharuan and Landran campuses",
              "Hostels, PGs and shared flats around the universities and colleges. Mostly single-room moves.",
            ],
            ["Kurali", "The next town along the highway, covered for both house and room shifting."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Kharar",
      intro: "Typical prices for moves that start or end in Kharar, including packing, loading, transport and unloading.",
      blocks: [
        priceBlock("Kharar"),
        {
          kind: "text",
          body: [
            <>
              A student&rsquo;s room and a family&rsquo;s 3 BHK should never be on the same rate card. Room shifting
              is priced by the handful of items it involves, and it can share a small vehicle. A family home is priced
              on its volume, the floor and the distance. Either way the quote is itemised: packing material, labour,
              transport and any floor charge are listed separately.{" "}
              <A href="/request-quote">Ask for a quote for your Kharar move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "students",
      nav: "Student rooms",
      title: "Room and PG shifting for students in Kharar, Gharuan and Landran",
      intro: "Most room moves here are small enough for one pickup trip. Knowing what to pack yourself keeps the price low.",
      blocks: [
        {
          kind: "table",
          caption: "What a student room move usually involves",
          head: ["Item", "Who packs it", "How it travels"],
          rows: [
            ["Clothes, books and bedding", "You can. Use small cartons for books, so they stay light enough to lift.", "In cartons or bags, stacked on the floor of the pickup."],
            ["Laptop, documents and cash", "Keep these with you.", "In your own bag, never with the goods."],
            ["Bed, mattress and study table", "Our crew. The bed is taken apart and the mattress is covered.", "Upright along the side of the vehicle."],
            ["Mini fridge, cooler or washing machine", "Our crew. Empty and dry it the night before.", "Upright, wrapped in foam and corrugated sheet."],
            ["Bike or scooter", "Our crew, if it is going to another city.", "Wrapped and strapped, or ridden by you for a local move."],
          ],
          footnote: "Room shifting in Kharar costs about ₹1,500 to ₹4,000, depending on the items and the floor.",
        },
        {
          kind: "text",
          body: [
            <>
              Two flatmates moving on the same day can share one vehicle and split the cost. If the hostel or PG has
              closed and the next room is not ready, goods can be kept in{" "}
              <A href="/warehousing-services">short-term storage</A>. Rates and packing for one-room moves are explained on
              our <A href="/room-shifting-in-chandigarh">room shifting page</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "routes",
      nav: "Routes",
      title: "Kharar to Mohali, Chandigarh and Zirakpur: routes and timings",
      blocks: [
        {
          kind: "table",
          caption: "Common routes from Kharar",
          head: ["Route", "What to plan for"],
          rows: [
            ["Within Kharar", "Short drives, but the old town lanes mean a longer carry to the truck."],
            ["Kharar to Mohali", "Heavy vehicles are not allowed on Airport Road from Sunny Enclave towards Mohali between 8 and 11 am and between 5 and 8 pm."],
            ["Kharar to Chandigarh", "About 20 km. Heavy trucks cannot enter at the border from 8:30 to 10:30 am and 5 to 8 pm, or use sector roads from 6 am to 11 pm."],
            ["Kharar to New Chandigarh", "About 12 to 15 km. Many families move this way from a rented flat into their own house."],
            ["Kharar to Zirakpur", "The length of Airport Road. A truck that leaves by 11 am can unload in daylight."],
            ["Kharar to another city", "About ₹9,000 to ₹24,000 for a household within Punjab, Haryana or Himachal."],
          ],
          footnote: "Truck timings last checked in December 2026. Light pickups, used for rooms and small flats, can usually run through the day.",
        },
        {
          kind: "text",
          body: [
            <>
              The hours come from the district order for Airport Road and the Chandigarh traffic rules. The full list is in
              our <A href={blogHref("truck-no-entry-timings")}>tricity truck timings table</A>. To compare rents and
              commutes before you decide where to live, read{" "}
              <A href={blogHref("where-to-shift-mohali-zirakpur")}>Mohali, Zirakpur or Panchkula: where to shift</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Kharar",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Student moves come in waves",
              text: "Rooms change hands at the start and end of each academic session, and movers get busy then. If your dates are fixed by the college calendar, book early.",
            },
            {
              title: "Lanes in the old town",
              text: "Where a truck cannot enter, it waits on the nearest wide road and the team carries goods to it. Tell us about the lane, so enough people are sent.",
            },
            {
              title: "Newly built societies",
              text: "In a building that has just been handed over, lifts and internal roads may not be fully in use yet. We check access before the day instead of finding out at the gate.",
            },
            {
              title: "Taking a bike along",
              text: (
                <>
                  Students often send a two-wheeler home or bring one to college. It can be booked on its own through{" "}
                  <A href="/bike-transportation-services">our bike transport service</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "first-move",
      nav: "New flat",
      title: "Shifting into a new flat on Landran Road or Kurali Road",
      intro: "A first move into a new building needs a visit before the truck comes. These are the things to check.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "See the approach road",
              text: "Internal roads may be unfinished, and rain makes them soft. If a truck cannot reach your block, we send a smaller vehicle or add people for the carry.",
            },
            {
              title: "Ask if the lift is running",
              text: "If it is not, large furniture goes up the stairs. Tell us the floor, because it changes the number of people we send.",
            },
            {
              title: "Finish drilling and woodwork first",
              text: "Curtain rods, fans and wardrobes make dust. Moving in after they are done saves you from cleaning everything twice.",
            },
            {
              title: "Get the papers together",
              text: "Keep the possession letter, a photo ID and the gate pass on your phone and on paper. Guards at a new site may not know you yet.",
            },
            {
              title: "Set up the bedroom and kitchen first",
              text: "Beds are assembled before anything else. Mark one carton for the first night, with bedding, basic utensils and chargers.",
            },
          ],
        },
      ],
    },
    {
      id: "plan",
      nav: "Planning",
      title: "Planning your move in Kharar",
      blocks: [
        {
          kind: "checklist",
          items: [
            "For a room shift, send us a photo of everything that is going. It gives you the most accurate price.",
            "Tell us if the truck cannot reach your door, and how far the nearest wide road is.",
            "Check your PG or landlord's notice period and get your deposit settled before the day.",
            "In a society, ask the office for a gate pass and the lift timings.",
            "Share a vehicle with a flatmate moving the same day to bring the cost down.",
            "Carry laptops, documents and valuables with you, not in the truck.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a local move, and 10 to 15 days ahead in the busy months. Urgent room shifts can often be fitted in at short notice, so call us to check.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available at any address in Kharar, on their own or combined in one booking.",

  faqTitle: "Questions about packers and movers in Kharar",
  faqs: [
    {
      q: "How much do packers and movers charge in Kharar?",
      a: "In Kharar, room shifting starts at about ₹1,500 and goes up to ₹4,000, a 1 BHK flat costs ₹3,500 to ₹8,000 and a 2 or 3 BHK flat ₹6,500 to ₹15,000. A complete household move to another city in the region costs about ₹9,000 to ₹24,000. You get an itemised written quote before the move.",
    },
    {
      q: "Do you offer room shifting for students in Kharar?",
      a: "Yes. Students and working professionals in PGs, hostels and shared flats around Kharar, Gharuan and Landran can book room shifting for a few items. It starts at about ₹1,500, depending on the number of items and the floor.",
    },
    {
      q: "Which areas around Kharar do you cover?",
      a: "We cover Sunny Enclave, Landran Road, Kurali Road, the old town, Gharuan, Landran and Kurali, along with nearby Mohali, New Chandigarh, Zirakpur and Chandigarh.",
    },
    {
      q: "Can a truck reach houses in the old town of Kharar?",
      a: "Where a lane is too narrow for a truck, the vehicle is parked on the nearest wide road and our team carries the goods to it. Tell us about the access when you ask for the quote, so the crew size is planned for it.",
    },
    {
      q: "How long does a move from Kharar to Chandigarh or Mohali take?",
      a: "Kharar is about 20 km from Chandigarh, so a move to Chandigarh or Mohali is a local job. A home is normally packed, moved and unloaded on the same day.",
    },
    {
      q: "How early should I book packers and movers in Kharar?",
      a: "Book 3 to 7 days ahead for a local move and 10 to 15 days ahead in the busy months, including the start and end of the academic session. For urgent or last-minute moves, call Trans Cargo to check availability.",
    },
    {
      q: "What does it cost to shift from Kharar to Chandigarh?",
      a: "It is a local move of about 20 km. A room costs about ₹1,500 to ₹4,000, a 1 BHK ₹3,500 to ₹8,000 and a 2 or 3 BHK ₹6,500 to ₹15,000, including packing, loading, transport and unloading.",
    },
    {
      q: "Can I send my bike home from Kharar when college ends?",
      a: "Yes. The bike is photographed, wrapped, strapped upright in the vehicle and delivered to your address. Bike transport to another city costs about ₹1,500 to ₹5,500. Keep a copy of the RC, the insurance and your photo ID ready.",
    },
  ],
};
