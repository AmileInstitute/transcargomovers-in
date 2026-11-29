import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const newChandigarh: CityContent = {
  slug: "/new-chandigarh",
  metaTitle: "Packers and Movers New Chandigarh (Mullanpur) | Trans Cargo",
  metaDescription:
    "Packers and movers in New Chandigarh (Mullanpur) for Omaxe, Eco City, DLF Hyde Park and Medicity. 1 BHK from ₹3,500, villa moves and storage. Free quote.",
  h1: "Packers and movers in New Chandigarh",
  lead: "Trans Cargo moves families into and around New Chandigarh (Mullanpur), including Omaxe, Eco City, DLF Hyde Park and Medicity. A 1 BHK move costs about ₹3,500 to ₹8,000 and a 2 or 3 BHK ₹6,500 to ₹15,000, with storage available if your new home is not ready on time.",
  points: ["Omaxe, Eco City, Hyde Park, Medicity", "Move-ins to newly built homes", "About 15 km from our Chandigarh base"],
  image: HERO.loading,
  priceRange: { low: 1500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Moving to New Chandigarh: a new township of first-time residents",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              New Chandigarh, still called Mullanpur by most people, is a planned township being built on the edge of
              Chandigarh. Homes here are new: villas, independent floors and towers in large developer townships, and
              plotted houses that owners have just finished building. Very few moves are out of New Chandigarh. Most
              are into it, from Chandigarh, Mohali or another city.
            </>,
            <>
              Moving into a brand-new home has its own problems. Possession dates slip, the lift may not be
              commissioned, and fresh floors and paint are easy to mark. We plan for all three: the move date can be
              shifted or split with <A href="/warehousing-services">storage in between</A>, access is checked before
              the day, and floors and door frames are protected during unloading. Families coming back from a
              posting often land here too; if yours is a hill station, see{" "}
              <A href={blogHref("moving-household-goods-to-leh")}>the road windows for moving to and from Leh</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we do most often in New Chandigarh",
          items: [
            "Chandigarh or Mohali to a new home in New Chandigarh",
            "Villa and independent-floor shifting",
            "Tower flats in the developer townships",
            "Moves in from Delhi NCR and other cities",
            "Relocation for hospital and office staff near Medicity",
            "Storage while a house is being finished",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Areas of New Chandigarh we cover",
      intro: "All sectors and townships of New Chandigarh are covered.",
      blocks: [
        {
          kind: "table",
          caption: "New Chandigarh localities and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "Omaxe township",
              "Villas, independent floors and high-rise towers inside a gated township, with entry and timing rules set by the maintenance office.",
            ],
            [
              "Eco City 1 and 2",
              "Plotted sectors where owners build their own houses. Often a multi-floor home with a full set of furniture.",
            ],
            [
              "DLF Hyde Park",
              "Plots and independent floors in a gated estate. Upper floors may be reached by stairs.",
            ],
            [
              "Medicity",
              "Hospital campuses and the housing around them, with staff relocating from other cities.",
            ],
            [
              "Mullanpur village side",
              "Older houses and newer colonies near the original village, on narrower roads.",
            ],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in New Chandigarh",
      intro:
        "Typical prices for moves that start or end in New Chandigarh, including packing, loading, transport and unloading.",
      blocks: [
        priceBlock("New Chandigarh"),
        {
          kind: "text",
          body: [
            <>
              Homes here tend to be larger than the tricity average, and a villa or a three-floor house holds more
              than a flat of the same number of bedrooms. That is why we price on the actual volume of goods, not on
              a BHK label. If you are moving in stages as rooms get finished, tell us: two smaller trips can cost less
              than holding a full truck. <A href="/request-quote">Get a quote for your New Chandigarh move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting to New Chandigarh",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Possession that runs late",
              text: "If the old home must be vacated before the new one is handed over, goods can go into storage and be delivered later. Decide this early, as it changes how things are packed.",
            },
            {
              title: "Move-in permission",
              text: "Developer townships usually ask for a move-in form or clearance from the maintenance office before a truck is allowed in. Get it a few days ahead.",
            },
            {
              title: "New floors and fresh paint",
              text: "Heavy furniture is carried, not dragged, and floors, door frames and lift walls are covered where goods pass. Tell us if tiles or polish were finished in the last few days.",
            },
            {
              title: "Access still being built",
              text: "Some pockets still have unfinished internal roads or lifts not yet in use. We confirm how the truck reaches your door, and whether the lift is working, before moving day.",
            },
          ],
        },
      ],
    },
    {
      id: "plan",
      nav: "Planning",
      title: "Planning your move to New Chandigarh",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Confirm the possession or completion date in writing before you fix the move.",
            "Check that electricity, water and the lift are working at the new home.",
            "Submit the move-in form to the maintenance office and ask for permitted hours.",
            "Measure staircases and door openings for large sofas, beds and fridges.",
            "Stock up on basics for the first day. Shops are still few in some sectors.",
            "Carry valuables, documents and a day-one bag with you, not in the truck.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a local move. March to May and October to November are the busiest months, so 10 to 15 days ahead is safer then.",
        },
      ],
    },
  ],

  servicesIntro:
    "All seven services are available at any address in New Chandigarh, on their own or combined in one booking.",

  faqTitle: "Questions about packers and movers in New Chandigarh",
  faqs: [
    {
      q: "How much do packers and movers charge in New Chandigarh?",
      a: "For a local move in or around New Chandigarh (Mullanpur), room shifting costs about ₹1,500 to ₹4,000, a 1 BHK flat ₹3,500 to ₹8,000 and a 2 or 3 BHK home ₹6,500 to ₹15,000. A household move from another city in the region costs about ₹9,000 to ₹24,000. Villas and multi-floor houses are priced on their actual volume.",
    },
    {
      q: "Is New Chandigarh the same as Mullanpur?",
      a: "Yes. New Chandigarh is the planned township developed at Mullanpur, in Mohali district, next to Chandigarh. Trans Cargo covers all its sectors and townships, including Omaxe, Eco City 1 and 2, DLF Hyde Park and Medicity.",
    },
    {
      q: "My new house is not ready yet. Can you store my goods?",
      a: "Yes. Your goods can be collected from your current home, kept in our storage facility with 24/7 CCTV surveillance, and delivered to New Chandigarh when you get possession or the house is finished.",
    },
    {
      q: "Do I need permission from the township to move in?",
      a: "Most developer townships ask for a move-in form or clearance from the maintenance office and allow trucks only in set hours. Submit the form a few days ahead, and share the permitted hours with us so the move is planned inside them.",
    },
    {
      q: "How do you protect new flooring and walls during unloading?",
      a: "Heavy furniture is carried, not dragged, and the floors, door frames and lift walls on the route are covered. Tell us if tiling or polishing was finished recently, so extra care is planned.",
    },
    {
      q: "How long does a move from Chandigarh to New Chandigarh take?",
      a: "New Chandigarh is about 15 km from Chandigarh, so it is a local move. A home is normally packed, moved and unloaded on the same day.",
    },
  ],
};
