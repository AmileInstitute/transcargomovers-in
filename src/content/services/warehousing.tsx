import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { ServiceContent } from "./types";

export const warehousing: ServiceContent = {
  slug: "/warehousing-services",
  metaTitle: "Warehousing & Storage Services in Chandigarh | Trans Cargo",
  metaDescription:
    "Secure household and business storage in Chandigarh: 24/7 CCTV, climate-controlled space, pest control, plus pickup and delivery. Store for days or months.",
  h1: "Warehousing and storage services in Chandigarh",
  lead: "Trans Cargo stores household goods, office furniture and business stock in a secure warehouse in Chandigarh, for a few days or many months. Your goods are packed, picked up, labelled and listed, kept under 24/7 CCTV surveillance, and delivered back when you ask for them.",
  points: ["24/7 CCTV surveillance", "Short and long-term storage", "Pickup and delivery"],

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Household and business storage in Chandigarh",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Moves do not always line up. The old house has to be handed over on the 30th and the new one is ready on
              the 15th. The office is being renovated. A posting takes you out of the city for a year. In each case
              your goods need somewhere safe to wait.
            </>,
            <>
              Our warehousing service covers the whole job: packing, pickup, storage and delivery. It works on its own
              or as part of a <A href="/household-shifting-services">house shifting booking</A> or an{" "}
              <A href="/office-shifting-services">office move</A>.
            </>,
          ],
        },
        {
          kind: "cards",
          items: [
            {
              title: "A gap between two homes",
              text: "Possession delayed, lease ended early, or a house under construction. Store everything and take delivery when the new home is ready.",
            },
            {
              title: "Renovation or repairs",
              text: "Clear the rooms so work can go faster, and keep furniture away from dust and paint.",
            },
            {
              title: "A transfer or posting away",
              text: "Leaving the city for some months? Keep your household safe instead of paying rent on an empty flat.",
            },
            {
              title: "Office changes",
              text: "Surplus furniture, archived files and equipment that you do not need on the floor right now.",
            },
            {
              title: "Business stock",
              text: "Inventory, seasonal goods and display material that need organised, secure space.",
            },
            {
              title: "Downsizing",
              text: "Moving to a smaller home and not ready to sell what does not fit.",
            },
          ],
        },
      ],
    },
    {
      id: "facility",
      nav: "Facility",
      title: "How your goods are kept safe in storage",
      blocks: [
        {
          kind: "table",
          caption: "Storage facility features",
          head: ["Feature", "What it means for your goods"],
          rows: [
            ["24/7 CCTV and security", "The warehouse is under camera surveillance round the clock, with alarm systems and security staff."],
            [
              "Climate-controlled storage",
              "Space with controlled temperature and humidity for electronics, wooden furniture, artwork and documents that heat or damp can damage.",
            ],
            ["Fire safety", "Fire detection, smoke alarms and safety systems are installed across the facility."],
            ["Pest control and cleaning", "Regular pest control and cleaning keep the storage area hygienic for the whole stay."],
            ["Weatherproof building", "A covered, sealed structure keeps out rain and dust."],
            ["Labelled and listed inventory", "Every item is labelled and recorded, so it can be found and retrieved quickly."],
            ["Regular inspection", "Stored goods are checked from time to time during the storage period."],
          ],
        },
        {
          kind: "note",
          title: "Ask for climate control where it matters",
          body: "Not everything needs it. Tell us about electronics, polished wood, paintings, musical instruments and important papers, so those items go into climate-controlled space.",
        },
      ],
    },
    {
      id: "process",
      nav: "Process",
      title: "How storage with Trans Cargo works",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Tell us what and for how long",
              text: "Share the type and quantity of goods, the expected storage period and anything that needs special handling. We recommend a storage plan and give you a written quote.",
            },
            {
              title: "Packing for storage",
              text: "Our team wraps and packs every item with material suited to a longer stay, so it is protected from dust and moisture, not only from knocks.",
            },
            {
              title: "Pickup and transport",
              text: "Goods are loaded and brought to the warehouse in a GPS-enabled vehicle.",
            },
            {
              title: "Listing and placement",
              text: "Each item is labelled, added to an inventory list and placed in its storage space. Ask for a copy of the list for your records.",
            },
            {
              title: "Storage",
              text: "Your goods stay in the secured facility for as long as you need, short term or long term, and you can extend the period.",
            },
            {
              title: "Delivery when you are ready",
              text: "Call us with the date and address. We bring your goods, unload them and, if you wish, unpack and place them.",
            },
          ],
        },
      ],
    },
    {
      id: "what-to-store",
      nav: "What to store",
      title: "What you can and cannot store",
      blocks: [
        {
          kind: "checklist",
          title: "Suitable for storage",
          items: [
            "Furniture: beds, sofas, wardrobes, dining sets",
            "Appliances: fridge, washing machine, TV, AC units",
            "Cartons of household goods, clothes and books",
            "Office furniture, equipment and files",
            "Business inventory and display material",
            "Electronics and artwork, in climate-controlled space",
          ],
        },
        {
          kind: "checklist",
          title: "Not accepted",
          items: [
            "Perishable or open food",
            "Fuel, LPG cylinders, paint and other flammable items",
            "Chemicals, fireworks and hazardous material",
            "Cash, jewellery and original documents",
            "Plants and animals",
            "Anything illegal to possess or transport",
          ],
        },
      ],
    },
    {
      id: "prepare",
      nav: "Preparation",
      title: "How to prepare your goods for storage",
      intro: "Goods come out of storage in the condition they went in, so a little care at the start pays off.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Defrost, clean and fully dry the fridge and washing machine. Trapped moisture causes smell and mould.",
            "Wash and dry clothes, curtains and bedding before they are packed.",
            "Empty drawers and cupboards, and remove batteries from remotes and gadgets.",
            "List what you are storing and photograph valuable pieces.",
            "Set aside anything you may need soon, and tell us, so it is stored where it is easy to reach.",
            "Keep documents, jewellery and other valuables with you.",
          ],
        },
      ],
    },
    {
      id: "duration",
      nav: "Short or long stay",
      title: "Short-term and long-term storage: what changes",
      blocks: [
        {
          kind: "table",
          caption: "Short stay compared with long stay",
          head: ["", "A few days to a month", "Several months or more"],
          rows: [
            ["Usual reason", "Two moving dates that do not match, or a delayed possession.", "A posting, work abroad, or a house being built."],
            ["Packing", "The same packing as for the move.", "Extra covering against dust and damp. Mattresses and sofas are sealed."],
            ["Appliances", "Emptied and dried.", "Emptied, dried and left slightly open so air can move."],
            ["Wooden furniture", "Foam and corrugated sheet.", "Climate-controlled space is worth considering."],
            ["Paperwork", "Item list and quote.", "Item list, quote, and the name of someone who can collect the goods for you."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Waiting for the keys to a new flat? Read{" "}
              <A href={blogHref("flat-possession-delayed")}>where to keep household goods when possession is delayed</A>{" "}
              before you extend the lease on the old one. For some families a short stay in storage costs less than another
              month of rent.
            </>,
          ],
        },
      ],
    },
    {
      id: "questions",
      nav: "What to ask",
      title: "Questions to ask before you store goods with anyone",
      intro: "Ask these of every storage company you speak to, including us.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Will I get a signed list of every item, with its condition?",
            "Is a part month charged by the day or as a full month?",
            "Does insurance cover the goods while they are stored, or only on the road?",
            "How much notice do you need to deliver, or to let me take one item out?",
            "What happens if I need to extend the period?",
            "Can I see the place where my goods will be kept?",
          ],
        },
      ],
    },
    {
      id: "cost",
      nav: "Cost",
      title: "Storage charges in Chandigarh: what decides the price",
      intro: "Storage is priced for your goods and your period, and confirmed in writing before pickup.",
      blocks: [
        {
          kind: "table",
          caption: "Cost factors for warehousing and storage",
          head: ["Factor", "How it affects the price"],
          rows: [
            ["Volume of goods", "The space your goods occupy is the main factor."],
            ["Storage period", "Charged for the time you use, whether that is a few days or many months."],
            ["Climate control", "Climate-controlled space costs more than standard storage."],
            ["Packing", "Material and labour for packing goods before they go into storage."],
            ["Pickup and delivery", "Depends on the distance to the warehouse and on floor and lift access at your address."],
            ["Part deliveries", "Taking out some items midway needs an extra visit."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Tell us roughly what you want to store and for how long:{" "}
              <A href="/request-quote">get a storage quote</A>. If the goods also need packing, see our{" "}
              <A href="/packing-moving-services">packing service</A>.
            </>,
          ],
        },
      ],
    },
  ],

  cities: {
    title: "Storage for customers across the tricity and beyond",
    intro:
      "The warehouse is in Chandigarh. We pick up from and deliver to every sector of the city and the towns below.",
    slugs: [
      "/mohali",
      "/panchkula",
      "/zirakpur",
      "/kharar-mohali",
      "/new-chandigarh",
      "/dera-bassi",
      "/baddi",
      "/shimla",
      "/patiala",
    ],
  },

  faqTitle: "Questions about storage and warehousing in Chandigarh",
  faqs: [
    {
      q: "How much does storage cost in Chandigarh?",
      a: "Storage charges depend on the volume of goods, the storage period, whether you need climate-controlled space, and packing, pickup and delivery. Tell Trans Cargo what you want to store and for how long, and you get a written quote before pickup.",
    },
    {
      q: "Is there a minimum storage period?",
      a: "Storage plans are flexible. We offer both short-term storage, such as a few days or weeks between two homes, and long-term storage for many months, and you can extend the period if your plans change.",
    },
    {
      q: "How secure is the warehouse?",
      a: "The facility has 24/7 CCTV surveillance, alarm systems and security staff, along with fire detection and safety systems. It is weatherproof, and pest control and cleaning are done regularly.",
    },
    {
      q: "Do you offer climate-controlled storage?",
      a: "Yes. Climate-controlled space with regulated temperature and humidity is available for sensitive items such as electronics, wooden furniture, artwork and important documents.",
    },
    {
      q: "Can I access my goods while they are in storage?",
      a: "Yes. Contact us in advance with what you need, and we arrange access or deliver the items to you. Every item is labelled and listed, so it can be located quickly.",
    },
    {
      q: "Do you pick up and deliver stored goods?",
      a: "Yes. Our team packs your goods, brings them to the warehouse and delivers them to your address when the storage period ends. Transit insurance is available for both journeys.",
    },
    {
      q: "What can I not keep in storage?",
      a: "Perishable food, flammable items such as fuel, LPG cylinders and paint, chemicals and fireworks, cash, jewellery, original documents, plants and animals are not accepted for storage.",
    },
  ],
};
