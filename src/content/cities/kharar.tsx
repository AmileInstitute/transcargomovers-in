import { A } from "@/components/page/Blocks";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const kharar: CityContent = {
  slug: "/kharar-mohali",
  metaTitle: "Packers and Movers in Kharar, Mohali | Trans Cargo",
  metaDescription:
    "Packers and movers in Kharar for Sunny Enclave, Landran Road, Kurali Road and the old town. Student room shifting from ₹1,500, flats from ₹3,500. Free quote.",
  eyebrow: "Kharar, Mohali district",
  h1: "Packers and movers in Kharar",
  lead: "Trans Cargo moves families, students and offices in Kharar, from Sunny Enclave and the societies on Landran Road and Kurali Road to the old town. Room shifting starts at about ₹1,500 and a 1 BHK flat costs ₹3,500 to ₹8,000, with a written quote before the move.",
  points: ["Sunny Enclave, Landran Road, Kurali Road", "Student and PG room shifting", "About 20 km from our Chandigarh base"],
  image: HERO.wrapping,
  priceRange: { low: 1500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      eyebrow: "Moving in Kharar",
      title: "An old market town with new societies around it",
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
      id: "areas",
      nav: "Areas",
      eyebrow: "Localities",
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
      eyebrow: "Transparent pricing",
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
      id: "local",
      nav: "Local know-how",
      eyebrow: "What is different here",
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
      id: "plan",
      nav: "Planning",
      eyebrow: "Before moving day",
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
  ],
};
