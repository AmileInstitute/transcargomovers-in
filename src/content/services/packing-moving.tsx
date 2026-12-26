import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { ServiceContent } from "./types";

export const packingMoving: ServiceContent = {
  slug: "/packing-moving-services",
  metaTitle: "Packing and Moving Services in Chandigarh | Trans Cargo",
  metaDescription:
    "Packing and moving in Chandigarh with bubble wrap, foam and strong cartons for fragile items, furniture and appliances. Full service or packing only.",
  h1: "Packing and moving services in Chandigarh",
  lead: "Trained Trans Cargo packers wrap, box and label everything in your home or office with bubble wrap, foam sheets, corrugated rolls and heavy-duty cartons, then move it and unpack it at the other end. You can book the full service or packing only.",
  points: ["Material matched to each item", "Every carton labelled", "Packing-only option"],

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Professional packers for homes and offices in Chandigarh",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Goods are rarely damaged by the truck itself. They are damaged by what happens inside the carton: two
              glasses touching, a heavy box stacked on a light one, a table edge rubbing against a wall for forty
              kilometres. Packing is the part of a move that decides whether everything arrives the way it left.
            </>,
            <>
              Our packers bring all the material, pack room by room, and label each carton so it is unloaded into the
              right room. The service works for a full <A href="/household-shifting-services">home move</A>, an{" "}
              <A href="/office-shifting-services">office relocation</A>, or just a few fragile and high-value items
              that you do not want to pack yourself.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What the service includes",
          items: [
            "All packing material, brought to your door",
            "Individual wrapping of fragile and delicate items",
            "Protective wrapping for furniture and appliances",
            "Labelling of every carton by room and contents",
            "Careful loading and unloading by trained staff",
            "Transport within Chandigarh and across India",
            "Unpacking and arranging at the new address",
            "Removal of used packing material after unpacking",
          ],
        },
      ],
    },
    {
      id: "materials",
      nav: "Materials",
      title: "Packing materials we use, and what each one is for",
      intro: "No single material protects everything. Each item gets the combination that suits its shape, weight and finish.",
      blocks: [
        {
          kind: "table",
          caption: "Packing materials and their use",
          head: ["Material", "Used for", "Why"],
          rows: [
            [
              "Heavy-duty corrugated cartons",
              "Kitchenware, books, clothes, small appliances",
              "Keep their shape when stacked, so the weight sits on the box and not on what is inside.",
            ],
            [
              "Bubble wrap",
              "Glass, crockery, screens, décor",
              "Cushions against knocks and stops pieces touching each other.",
            ],
            [
              "Foam sheets",
              "TV and monitor screens, polished furniture, appliance bodies",
              "A soft first layer that prevents scratches and scuffs.",
            ],
            [
              "Corrugated rolls and sheets",
              "Furniture edges, fridges, washing machines, mirrors",
              "A rigid outer layer that takes the impact instead of the item.",
            ],
            [
              "Stretch film",
              "Sofas, mattresses, drawers and cabinet doors",
              "Keeps out dust and moisture and holds doors and drawers shut.",
            ],
            [
              "Anti-static wrap",
              "Computers and other electronics",
              "Protects circuits from static discharge during handling.",
            ],
            [
              "Strong packing tape",
              "Sealing and reinforcing every carton",
              "Stops the base of a loaded carton from giving way.",
            ],
          ],
        },
      ],
    },
    {
      id: "items",
      nav: "Fragile items",
      title: "How we pack the items people worry about most",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Glass and crockery",
              text: (
                <>
                  Wrapped piece by piece, with plates on edge and glasses upright, and every gap in the carton filled.
                  See how to <A href={blogHref("how-to-pack-and-move-a-full-kitchen")}>pack and move a full kitchen</A>.
                </>
              ),
            },
            {
              title: "TVs and electronics",
              text: (
                <>
                  Foam on the screen, bubble wrap around the body, then a rigid layer. Cables are bagged and kept with
                  the device. More in our guide to{" "}
                  <A href={blogHref("how-to-safely-pack-and-transport-your-tv")}>packing a TV and home theatre</A>.
                </>
              ),
            },
            {
              title: "Fridges and washing machines",
              text: "Emptied, defrosted and dried in advance. Doors and drums are secured, the body is wrapped in foam and corrugated sheet, and the appliance is moved upright.",
            },
            {
              title: "Wooden and polished furniture",
              text: "Dismantled where that makes it safer to carry. Surfaces are covered with foam, and corners and legs get an extra corrugated layer.",
            },
            {
              title: "Mirrors, frames and glass tops",
              text: "Corners capped, both faces covered, marked as glass and always carried and loaded on edge, never laid flat under other goods.",
            },
            {
              title: "Clothes, books and files",
              text: (
                <>
                  Books go in small cartons so they stay liftable, and clothes in larger ones. Guides:{" "}
                  <A href={blogHref("how-to-pack-clothes")}>packing clothes for a house move</A> and{" "}
                  <A href={blogHref("how-to-pack-books")}>packing books and documents</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "order",
      nav: "Packing order",
      title: "The order in which a home is packed",
      intro: "Things you use least are packed first, and things you need last are packed last. The same order works if you pack on your own.",
      blocks: [
        {
          kind: "table",
          caption: "Room-by-room packing order",
          head: ["Stage", "What is packed", "What to watch for"],
          rows: [
            ["1. Store room and lofts", "Suitcases, seasonal clothes, spare bedding", "Throw out or give away what you will not use, so you do not pay to move it."],
            ["2. Books, files and decor", "Books, documents, frames, showpieces", "Small cartons for books. Original documents stay with you."],
            ["3. Kitchen", "Glass, crockery, utensils, small appliances", "The slowest room. Keep out one set of plates and the kettle."],
            ["4. Living room", "TV, sofa, tables, lamps", "Photograph the cables behind the TV before they are removed."],
            ["5. Bedrooms", "Wardrobes, beds, mattresses", "Empty drawers. Fittings are bagged and tied to the furniture."],
            ["6. Last carton", "Bedding, chargers, medicines, basic utensils", "Loaded last and opened first."],
          ],
        },
      ],
    },
    {
      id: "distance",
      nav: "Local or long distance",
      title: "Packing for a local move, a long-distance move and the hills",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Within the tricity",
              text: "The drive is short, so most knocks happen on stairs and at doors. Furniture edges and lift corners get the most attention, and hanging clothes can stay on their hangers.",
            },
            {
              title: "To another city",
              text: "Goods sit under each other for a day or more. Cartons are filled to the top so they cannot collapse, and heavy ones stay at the bottom of the stack.",
            },
            {
              title: "To Himachal",
              text: "Bends push a load sideways. Tall furniture is tied to the sides of the vehicle and gaps are filled, so nothing leans into the turns.",
            },
            {
              title: "In the monsoon",
              text: "Cartons and mattresses are covered with stretch film, and soft furniture gets a waterproof layer before it leaves the house.",
            },
          ],
        },
      ],
    },
    {
      id: "options",
      nav: "Options",
      title: "Choose how much of the packing we do",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Full packing and moving",
              text: "We pack everything, load it, transport it, unload it and unpack. The most common choice, and the one with the least work for you.",
            },
            {
              title: "Packing only",
              text: "Our team packs and labels your goods, and you arrange the transport yourself. Useful when you already have a vehicle.",
            },
            {
              title: "Unpacking and arranging",
              text: "At the new address we open the cartons, place items where you want them and take the used material away.",
            },
            {
              title: "Packing for storage",
              text: (
                <>
                  Goods going into <A href="/warehousing-services">storage</A> are packed for a longer stay, so they
                  are protected from dust and moisture until you need them.
                </>
              ),
            },
          ],
        },
        {
          kind: "note",
          title: "Packing some things yourself?",
          body: "That is fine. Clothes, books and bedding are easy to pack on your own. Leave glass, electronics and furniture to the team, and tell us in advance which cartons are yours so the quote is accurate.",
        },
      ],
    },
    {
      id: "labelling",
      nav: "Labelling",
      title: "Labelling that makes unpacking easy",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A move is only finished when you can find your things. Each carton is marked with the room it belongs to
              and what is inside, so at the new address it goes straight to the right room instead of a pile in the
              hall. Moving to a township or narrow-lane town? See our{" "}
              <A href={blogHref("pinjore-kalka-townships")}>
                Pinjore, Kalka and township house shifting checklist
              </A>
              .
            </>,
          ],
        },
        {
          kind: "checklist",
          items: [
            "Room name on every carton: kitchen, bedroom 1, study",
            "A short list of contents on the side, not just the top",
            "Fragile and this-side-up marks where they apply",
            "Fittings from dismantled furniture bagged and tagged to that furniture",
            "Cartons counted with you at loading and again at delivery",
            "A separate, clearly marked carton for first-night essentials",
          ],
        },
      ],
    },
    {
      id: "cost",
      nav: "Cost",
      title: "Packing and moving charges in Chandigarh",
      intro: (
        <>
          For a full home move, packing is already included in our{" "}
          <A href="/household-shifting-services#charges">household shifting charges</A>, which run from ₹4,000 to
          ₹22,000 within the tricity. For other jobs, these are the things that set the price.
        </>
      ),
      blocks: [
        {
          kind: "table",
          caption: "Cost factors for packing and moving",
          head: ["Factor", "How it affects the price"],
          rows: [
            ["Volume of goods", "More goods need more cartons, more material and more packing time."],
            ["Share of fragile items", "Glass, crockery and electronics take extra layers and are packed one by one."],
            ["Large furniture and appliances", "Dismantling, wrapping and carrying heavy pieces adds labour."],
            ["Service option", "Packing only costs less than packing, transport and unpacking together."],
            ["Distance", "Long-distance moves get sturdier packing because goods spend longer on the road."],
            ["Floor and lift access", "Carrying packed goods down stairs takes more people and more time."],
          ],
          footnote: "Material and labour are both included in your written quote. There are no separate material charges later.",
        },
        {
          kind: "text",
          body: [
            <>
              Tell us what needs packing and you will get a fixed price:{" "}
              <A href="/request-quote">request a packing and moving quote</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "restricted",
      nav: "Not packed",
      title: "What we do not pack",
      intro: "A few things should not travel in a goods vehicle, for safety or because they are better kept with you.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Cash, jewellery and other valuables",
            "Passports, property papers and original documents",
            "Filled LPG cylinders, fuel, paint and other flammable items",
            "Fireworks, acids and strong chemicals",
            "Perishable and open food",
            "Medicines you need during the move",
          ],
        },
      ],
    },
  ],

  cities: {
    title: "Packing and moving across the Chandigarh tricity",
    intro: "Our packers work in every sector of Chandigarh and in the towns around it, for homes, offices and shops.",
    slugs: [
      "/mohali",
      "/panchkula",
      "/zirakpur",
      "/kharar-mohali",
      "/new-chandigarh",
      "/dhakoli",
      "/dera-bassi",
      "/pinjore",
      "/solan",
    ],
  },

  faqTitle: "Questions about packing and moving in Chandigarh",
  faqs: [
    {
      q: "Do I need to buy cartons and packing material myself?",
      a: "No. Trans Cargo brings all the material, including heavy-duty cartons, bubble wrap, foam sheets, corrugated rolls, stretch film and tape. The cost of material is part of your written quote.",
    },
    {
      q: "Can I book packing only, without transport?",
      a: "Yes. With the packing-only option, our team packs and labels your goods and you arrange the vehicle yourself. You can also book unpacking and arranging separately at the new address.",
    },
    {
      q: "What packing materials do you use?",
      a: "We use heavy-duty corrugated cartons, bubble wrap, foam sheets, corrugated rolls, stretch film, anti-static wrap for electronics and strong packing tape. Each item gets the combination suited to its shape, weight and finish, and fragile items get extra layers.",
    },
    {
      q: "How long does packing take?",
      a: "For a local move, packing, moving and unloading are normally all finished on the same day. A small flat is usually packed in a few hours, and a larger home takes most of the day. The time depends on the volume of goods and how much of it is fragile.",
    },
    {
      q: "Can I pack some items myself?",
      a: "Yes. Clothes, books and bedding are easy to pack yourself. Glass, electronics, appliances and furniture are best left to trained packers. Tell us in advance which items you are packing so the quote reflects it.",
    },
    {
      q: "Will you unpack at my new home?",
      a: "Yes. Our team unpacks, places furniture and belongings where you want them, and takes away the used packing material, so your new home or office is ready to use quickly.",
    },
    {
      q: "Which items can you not pack?",
      a: "Cash, jewellery and original documents should stay with you. Flammable or hazardous items such as filled LPG cylinders, fuel, paint, fireworks and strong chemicals cannot be carried, and perishable food should be used up before the move.",
    },
  ],
};
