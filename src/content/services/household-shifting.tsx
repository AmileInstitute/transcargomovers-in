import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICE_FACTORS, PRICING } from "@/lib/site";
import type { ServiceContent } from "./types";

export const householdShifting: ServiceContent = {
  slug: "/household-shifting-services",
  metaTitle: "Household Shifting Services in Chandigarh | Trans Cargo",
  metaDescription:
    "Household shifting in Chandigarh from ₹4,000: room-by-room packing, insured transport and same-day local delivery. Charges by home size, free quote.",
  h1: "Household shifting services in Chandigarh",
  lead: "Trans Cargo packs, loads, moves and unpacks your whole home, from a 1 BHK flat to a villa. Local shifting within the Chandigarh tricity costs ₹4,000 to ₹22,000 and is normally finished in one day, with transit insurance and a written quote before any work starts.",
  points: ["Transit insurance", "Written quote, no hidden charges", "Same-day local moves"],
  priceRange: { low: 4000, high: 22000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Chandigarh, door to door by one team",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Shifting a home is dozens of small jobs done in the right order: packing the kitchen without breaking a
              plate, getting a double bed down a narrow staircase, keeping the fridge upright, and making sure the
              carton marked &ldquo;bedroom&rdquo; actually lands in the bedroom. Our household shifting service covers
              all of it, so you deal with one team and one bill.
            </>,
            <>
              We move families, students and working professionals between sectors of Chandigarh, across the tricity,
              and out to <A href="/location">every town we serve in Himachal, Punjab and Haryana</A>. The service is
              the same whether you need{" "}
              <A href="/room-shifting-in-chandigarh">single-room and PG shifting in Chandigarh</A> or a full
              three-storey house move.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What the service includes",
          items: [
            "An itemised quote in writing before you book",
            "Packing material: cartons, bubble wrap, foam sheets and stretch film",
            "Room-by-room packing, with every carton labelled",
            "Dismantling and reassembly of beds and other large furniture",
            "Loading by trained staff and transport in a GPS-enabled vehicle",
            "Unloading, unpacking and placing furniture where you want it",
            "Transit insurance for the journey",
            "Storage in Chandigarh if your new home is not ready yet",
          ],
        },
      ],
    },
    {
      id: "process",
      nav: "Process",
      title: "How a household move works, step by step",
      intro: "A local move is usually packed, moved and set up within a single day. This is the order things happen in.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Tell us what is moving",
              text: "Call, WhatsApp or fill the quote form with both addresses, your home size, the floor and lift details, and a rough list of large items. Photos or a short video of each room help us quote accurately.",
            },
            {
              title: "Get a written quote",
              text: "You receive an itemised quote covering packing material, labour, vehicle and transport. Nothing is added later unless the list of goods changes.",
            },
            {
              title: "Fix the date and the plan",
              text: "We book your slot and agree the start time, the vehicle size and anything that needs special handling, such as an aquarium or a large glass-top table. If your society needs notice to reserve the lift, this is the time to tell them.",
            },
            {
              title: "Packing",
              text: "The team arrives with all material and packs room by room. Fragile items are wrapped one by one, furniture is dismantled where needed, and each carton is labelled with its room and contents.",
            },
            {
              title: "Loading and transport",
              text: "Heavy items go in first and are secured so nothing shifts on the road. Your goods travel in a GPS-enabled vehicle, and you can call us for a status update at any point.",
            },
            {
              title: "Unloading and settling in",
              text: "At the new address we carry everything to the right room, put furniture back together, unpack if you want us to, and take the used packing material away.",
            },
          ],
        },
      ],
    },
    {
      id: "packing",
      nav: "Packing",
      title: "How we pack each part of your home",
      intro: (
        <>
          Most damage in a move comes from poor packing, not from the road. Each kind of item gets the material that
          suits it. For materials and packing-only bookings, see our{" "}
          <A href="/packing-moving-services">packing and moving service</A>.
        </>
      ),
      blocks: [
        {
          kind: "table",
          caption: "How household items are packed",
          head: ["Room or item", "How it is packed"],
          rows: [
            [
              "Crockery and glassware",
              "Each piece is wrapped separately, plates are stood on edge, and the carton is filled so nothing rattles. Marked fragile on every side.",
            ],
            [
              "TV and electronics",
              "The screen is covered with a foam sheet and bubble wrap, then a rigid corrugated layer. Cables and remotes are bagged and kept with the same carton.",
            ],
            [
              "Fridge and washing machine",
              "Emptied and dried beforehand, doors secured, body wrapped in foam and corrugated sheet, and moved upright.",
            ],
            [
              "Beds, wardrobes, dining table",
              "Dismantled where needed. Screws and fittings are bagged and labelled, and panels and corners are wrapped against scratches.",
            ],
            [
              "Sofas and mattresses",
              "Covered in stretch film and protective sheets to keep out dust and moisture.",
            ],
            [
              "Clothes and bedding",
              "Packed in cartons or left in your suitcases. Everyday clothes go in last so they come out first.",
            ],
            [
              "Books and files",
              "Small, strong cartons so each one stays easy to lift. Original documents should travel with you.",
            ],
            [
              "Mirrors, frames and décor",
              "Corners protected, the face covered with foam and corrugated sheet, and carried and loaded on edge.",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Packing a few things yourself? Our guides cover{" "}
              <A href={blogHref("how-to-pack-and-move-a-full-kitchen")}>packing a full kitchen without breakage</A>,{" "}
              <A href={blogHref("how-to-safely-pack-and-transport-your-tv")}>moving a TV and home theatre safely</A>{" "}
              and <A href={blogHref("how-to-move-plants")}>what to do with plants during a move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Household shifting charges in Chandigarh",
      intro:
        "Typical 2026 prices for a local move within Chandigarh, Mohali and Panchkula, including packing, loading, transport and unloading.",
      blocks: [
        {
          kind: "price",
          caption: "Household shifting cost by home size",
          labelHeading: "Home size",
          rows: PRICING.map((p) => ({ label: p.size, price: p.local, note: p.note })),
          footnote:
            "Indicative prices. Your final cost is confirmed in writing before the move and depends on the factors below.",
        },
        {
          kind: "table",
          caption: "Usual vehicle, crew and time for a local house shift",
          head: ["Home size", "Closed vehicle", "Packing crew", "Local duration"],
          rows: [
            ["Room or 1 RK", "Tata Ace or pickup", "2 packers", "2 to 3 hours"],
            ["1 BHK flat", "14 ft truck", "2 to 3 packers", "3 to 5 hours"],
            ["2 BHK flat or floor", "17 ft truck", "3 to 4 packers", "5 to 7 hours"],
            ["3 BHK, 4 BHK or villa", "19 to 24 ft truck", "4 to 6 packers", "Full day"],
          ],
          footnote: "Where a larger truck is not allowed in the day, the same load goes in two pickup trips.",
        },
        { kind: "checklist", title: "What changes the price", items: PRICE_FACTORS },
        {
          kind: "text",
          body: [
            <>
              Two homes of the same size can cost different amounts. A second-floor flat without a lift takes more
              labour than a ground-floor house, and a home with a lot of glass and crockery needs more material. For a
              full breakdown, read{" "}
              <A href={blogHref("what-does-it-actually-cost")}>what packers and movers actually charge in Chandigarh</A>
              , compare{" "}
              <A href={blogHref("packers-and-movers-chandigarh-vs-diy")}>
                hiring Chandigarh movers against DIY self-shifting
              </A>
              , or <A href="/request-quote">ask for a quote for your exact move</A>.
            </>,
          ],
        },
        {
          kind: "note",
          title: "Two easy ways to pay less",
          body: "Pick a mid-week, mid-month date: weekends and month-ends are the busiest, so there is less room on price and timing. And sell or give away what you will not use before you ask for the quote, because volume is the biggest part of the bill.",
        },
      ],
    },
    {
      id: "move-types",
      nav: "Local & intercity",
      title: "Local, intercity and interstate home shifting",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Within the tricity",
              text: (
                <>
                  Sector to sector in Chandigarh, or across to <A href="/mohali">Mohali</A>,{" "}
                  <A href="/panchkula">Panchkula</A> and <A href="/zirakpur">Zirakpur</A>. Usually packed and delivered
                  on the same day, timed around{" "}
                  <A href={blogHref("truck-no-entry-timings")}>
                    Chandigarh sector and tricity truck no-entry timings
                  </A>
                  .
                </>
              ),
            },
            {
              title: "To Himachal, Punjab and Haryana",
              text: (
                <>
                  Regular routes to Shimla, Solan, Baddi, Manali, Patiala and Ambala. Hill moves are planned around the
                  road and the approach to your house, and a posting further up needs its own calendar: here is{" "}
                  <A href={blogHref("moving-household-goods-to-leh")}>when a household truck can reach Leh</A>.
                </>
              ),
            },
            {
              title: "Anywhere in India",
              text: "Interstate moves from Chandigarh to Delhi NCR, Mumbai, Bengaluru, Pune, Hyderabad and 100+ other cities, with packing built for long distances.",
            },
            {
              title: "Vehicles and storage",
              text: (
                <>
                  Send your <A href="/car-transportation-services">car</A> or{" "}
                  <A href="/bike-transportation-services">bike</A> on the same booking, or keep your goods in{" "}
                  <A href="/warehousing-services">secure storage</A> until the new home is ready.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "insurance",
      nav: "Insurance",
      title: "Transit insurance and damage claims",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Careful packing prevents most damage, but roads are roads. We offer transit insurance on local, intercity
              and interstate moves. It covers loss or damage to your goods while they are being transported.
            </>,
            <>
              To make the cover work for you, do three things. Declare the real value of expensive items when you take
              the quote. Point out anything already scratched or cracked before packing starts. And check your goods at
              delivery while the team is still there. If something is damaged, tell us straight away, with photos.
            </>,
            <>
              Our guide explains{" "}
              <A href={blogHref("how-to-file-a-claim")}>how to file a claim if goods are damaged during shifting</A>.
            </>,
          ],
        },
        {
          kind: "note",
          title: "Keep these with you",
          body: "Cash, jewellery, passports, property papers and other original documents should travel with you, not in the truck.",
        },
      ],
    },
    {
      id: "checklist",
      nav: "Checklist",
      title: "How to get ready for moving day",
      intro: "A little preparation makes the day shorter and the bill smaller.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "A week ahead, sort out what you are not taking. Fewer goods means a lower bill.",
            "Defrost and dry the fridge a day before, and drain the washing machine.",
            "Tell the society office or landlord at both addresses, and book the lift if needed.",
            "Back up your computer and photograph how the TV and Wi-Fi cables are connected.",
            "Pack one bag of essentials: medicines, chargers, a change of clothes and toiletries.",
            "Use up or give away LPG, fuel, paint and other flammable items. They cannot go in the truck.",
            "Keep valuables and original documents in your own bag or car.",
            <>
              Arrange for someone to look after young children while the truck is being loaded.
            </>,
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Still choosing a mover? Read{" "}
              <A href={blogHref("top-10-things-to-do-before-hiring")}>
                10 things to do before hiring packers in Chandigarh
              </A>
              .
            </>,
          ],
        },
      ],
    },
  ],

  cities: {
    title: "Household shifting across the tricity and beyond",
    intro:
      "The same home shifting service is available in every sector of Chandigarh and in the towns below, in either direction.",
    slugs: [
      "/mohali",
      "/panchkula",
      "/zirakpur",
      "/kharar-mohali",
      "/new-chandigarh",
      "/dhakoli",
      "/dera-bassi",
      "/pinjore",
      "/shimla",
      "/solan",
      "/baddi",
      "/patiala",
    ],
  },

  faqTitle: "Questions about household shifting in Chandigarh",
  faqs: [
    {
      q: "How much does household shifting cost in Chandigarh?",
      a: "A local household move within the Chandigarh tricity typically costs ₹4,000 to ₹8,000 for a 1 BHK, ₹7,000 to ₹12,000 for a 2 BHK, ₹10,000 to ₹16,000 for a 3 BHK and ₹15,000 to ₹22,000 for a 4 BHK or villa. Intercity moves start from about ₹8,000. The exact price depends on volume, floor, lift access and packing needs.",
    },
    {
      q: "How long does it take to shift a house?",
      a: "Most local moves in the tricity are packed, moved and unloaded within one day. A 1 BHK is often finished in a few hours, while a 3 BHK or larger home takes most of the day. For long-distance moves, the delivery date depends on the route and is confirmed in your quote.",
    },
    {
      q: "Do you dismantle and reassemble furniture?",
      a: "Yes. Beds, wardrobes, dining tables and similar furniture are dismantled before loading and put back together at the new home. Tell us at the quote stage about ACs, geysers, water purifiers or wall-mounted TVs, so their removal and refitting can be planned and priced.",
    },
    {
      q: "Which items will you not move?",
      a: "Cash, jewellery and original documents should stay with you. Flammable or hazardous items such as filled LPG cylinders, fuel, paint and fireworks cannot be carried in the truck. Perishable food is best used up or given away before the move.",
    },
    {
      q: "Can you shift my home on the same day I call?",
      a: "Same-day shifting is available, subject to crew and vehicle availability, so call early in the morning to check. To be sure of your slot, book 3 to 7 days ahead for a local move and about 2 weeks ahead for a long-distance one.",
    },
    {
      q: "Is there a minimum amount of goods?",
      a: "No. We move anything from a few pieces of furniture or a single PG room to a full villa, and the price is based on the actual volume of goods.",
    },
    {
      q: "Are my goods insured during the move?",
      a: "Yes. Transit insurance is available on local, intercity and interstate moves and covers loss or damage during transportation. Declare high-value items when you take the quote and check your goods at delivery.",
    },
    {
      q: "Can you store my goods if my new home is not ready?",
      a: "Yes. Your goods can be kept in our storage facility in Chandigarh, which has 24/7 surveillance, for a few days or several months, and delivered when you are ready.",
    },
  ],
};
