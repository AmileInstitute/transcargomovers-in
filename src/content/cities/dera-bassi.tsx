import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const deraBassi: CityContent = {
  slug: "/dera-bassi",
  metaTitle: "Packers and Movers Dera Bassi | 1 BHK ₹3,500+ | Trans Cargo",
  metaDescription:
    "Packers and movers in Dera Bassi for homes on Barwala Road and the highway, factories and offices. Rooms from ₹1,500, 1 BHK from ₹3,500. Free quote.",
  h1: "Packers and movers in Dera Bassi",
  lead: "Trans Cargo moves households, offices and commercial goods in Dera Bassi, on the Chandigarh–Ambala highway. Room shifting starts at about ₹1,500, a 1 BHK flat costs ₹3,500 to ₹8,000 and office shifting ₹12,000 to ₹42,000, each with a written, itemised quote.",
  points: ["Homes, offices and industrial units", "Barwala Road, Mubarakpur and the highway", "About 22 km from our Chandigarh base"],
  image: HERO.cartons,
  priceRange: { low: 1500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Moving in Dera Bassi: a highway town of societies and factories",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Dera Bassi was once a halt on the road from Ambala to Chandigarh. Today it is a town in its own right,
              with housing societies and colonies on one side and factories, godowns and offices along its main roads
              on the other. People who work in those units live here, and so do families who commute to Zirakpur and
              Chandigarh.
            </>,
            <>
              That mix means we get two very different calls from Dera Bassi. One is a family moving a flat. The other
              is a business moving an office, a store room or a staff quarter. The packing differs, but both come
              with the same things: a written quote, GPS-enabled vehicles and transit insurance. Business moves are
              covered in detail on our <A href="/office-shifting-services">office and commercial shifting page</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we do most often in Dera Bassi",
          items: [
            "Flat and house shifting within Dera Bassi",
            "Dera Bassi to Zirakpur, Chandigarh and Mohali",
            "Staff and employee relocation for local units",
            "Office and shop shifting",
            "Household moves towards Ambala, Patiala and Delhi",
            "Bike and car transport for transferred staff",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Areas of Dera Bassi we cover",
      intro: "The whole of Dera Bassi and the industrial belt around it are covered.",
      blocks: [
        {
          kind: "table",
          caption: "Dera Bassi localities and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "Barwala Road",
              "Housing societies and industrial units on the same road. Wide access, with society gate rules for the residential blocks.",
            ],
            [
              "Highway-side colonies",
              "Houses and flats close to the Chandigarh–Ambala highway. Loading is timed around heavy highway traffic.",
            ],
            [
              "Mubarakpur and the industrial area",
              "Factories, godowns and offices, with staff housing nearby. Commercial goods and employee relocation.",
            ],
            [
              "Old town and bazaar",
              "Independent houses on narrower lanes. Goods may be carried to a truck parked on the nearest wide road.",
            ],
            [
              "Lalru and Banur side",
              "Smaller towns and units further along the highway and the Banur road, covered from Dera Bassi.",
            ],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Dera Bassi",
      intro:
        "Typical prices for moves that start or end in Dera Bassi, including packing, loading, transport and unloading.",
      blocks: [
        priceBlock("Dera Bassi"),
        {
          kind: "text",
          body: [
            <>
              For a home, the quote depends on volume, floor and distance. For a business, it depends on what is
              being moved: files and furniture are simple, while machines, stock and IT equipment need their own
              packing. Share a list or a few photos and we quote each part separately, so you can see what you are
              paying for. Moving down from the city? See the{" "}
              <A href="/packers-and-movers-chandigarh-to-dera-bassi">Chandigarh to Dera Bassi packers and movers charges</A>{" "}
              by home size, or explore{" "}
              <A href="/packers-and-movers-chandigarh-to-banur">Chandigarh to Banur shifting rates</A>{" "}
              for moves heading across to the Banur–Rajpura road, or{" "}
              <A href="/packers-and-movers-chandigarh-to-ambala-city">house shifting from Chandigarh to Ambala City</A>{" "}
              for moves further down the highway into Haryana. <A href="/request-quote">Request a quote for Dera Bassi</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Dera Bassi",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Company transfers",
              text: "If your employer is paying for the move, tell us at the start. The quote and the bill are made out the way your company needs them for reimbursement.",
            },
            {
              title: "Highway timing",
              text: (
                <>
                  The Chandigarh–Ambala highway carries heavy truck traffic through the day. An early start gets your
                  goods loaded and moving before it builds up; here is{" "}
                  <A href="/packers-and-movers-chandigarh-to-dera-bassi">how a same-day shift from Chandigarh to Dera Bassi runs</A>.
                </>
              ),
            },
            {
              title: "On the way to Ambala and Delhi",
              text: "Dera Bassi lies on the road south, so long-distance moves towards Ambala, Delhi NCR and beyond are picked up without a detour.",
            },
            {
              title: "Two-wheelers",
              text: (
                <>
                  Even a short bike move needs proper packing and loading. See{" "}
                  <A href={blogHref("why-bike-transportation-in-dera-bassi")}>
                    our note on bike transportation in Dera Bassi
                  </A>
                  .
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
      title: "Planning your move in Dera Bassi",
      blocks: [
        {
          kind: "checklist",
          items: [
            "For a company-paid move, ask your HR what paperwork they need and tell us before the quote.",
            "In a gated society, arrange truck entry and lift permission one or two days ahead.",
            "For an office or unit, list furniture, files, equipment and stock separately.",
            "Tell us if the truck cannot reach the door, as in the old town lanes.",
            "Defrost the fridge and drain the washing machine a day before.",
            "Carry valuables, documents and a day-one bag with you, not in the truck.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a local move. March to May and October to November are the busiest months, so 10 to 14 days ahead is safer then. For urgent moves, call us to check availability.",
        },
      ],
    },
  ],

  servicesIntro: "All seven services are available at any address in Dera Bassi, on their own or combined in one booking.",

  faqTitle: "Questions about packers and movers in Dera Bassi",
  faqs: [
    {
      q: "How much do packers and movers charge in Dera Bassi?",
      a: "In Dera Bassi, local room shifting costs about ₹1,500 to ₹4,000, a 1 BHK flat ₹3,500 to ₹8,000 and a 2 or 3 BHK flat ₹6,500 to ₹15,000. Household moves to another city in the region cost about ₹9,000 to ₹24,000, and office shifting ₹12,000 to ₹42,000 depending on size.",
    },
    {
      q: "Do you shift offices and commercial goods in Dera Bassi?",
      a: "Yes. Trans Cargo shifts offices, shops and commercial goods for units in and around Dera Bassi, including furniture, files and IT equipment, and relocates the households of their staff. Each part is listed separately in the quote.",
    },
    {
      q: "Which areas around Dera Bassi do you cover?",
      a: "We cover Barwala Road, the highway-side colonies, Mubarakpur and the industrial area, the old town, Lalru and Banur, along with nearby Zirakpur, Dhakoli, Ambala and Patiala.",
    },
    {
      q: "Can you give a bill for a company-paid relocation?",
      a: "Yes. Tell us at the quote stage that your employer is paying, and the quote and the final bill are prepared with the details your company needs for reimbursement.",
    },
    {
      q: "How long does a move from Dera Bassi to Chandigarh take?",
      a: "Dera Bassi is about 22 km from Chandigarh, so it is a local move. A home is normally packed, moved and unloaded on the same day.",
    },
    {
      q: "Do you transport bikes and cars from Dera Bassi?",
      a: "Yes. Bike transport costs about ₹1,500 to ₹5,500 and car transport about ₹4,500 to ₹16,000 to other cities in India, depending on distance and vehicle. Vehicles are inspected at pickup and covered by transit insurance.",
    },
  ],
};
