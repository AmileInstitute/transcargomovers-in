import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { ServiceContent } from "./types";

export const bikeTransportation: ServiceContent = {
  slug: "/bike-transportation-services",
  metaTitle: "Bike Transportation Services in Chandigarh | Trans Cargo",
  metaDescription:
    "Bike transport from Chandigarh: protective packing, door-to-door pickup and delivery, transit insurance and updates. Scooters to superbikes. Free quote.",
  h1: "Bike transportation services in Chandigarh",
  lead: "Trans Cargo packs and transports motorcycles and scooters from Chandigarh to cities across India. Your bike is photographed, wrapped in bubble wrap, foam and corrugated sheet, strapped upright in the carrier, covered by transit insurance and delivered to your door.",
  points: ["Full protective packing", "Photos taken before pickup", "Door-to-door delivery"],

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Bike transport from Chandigarh to another city",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A long highway ride to a new city is hard on the rider and the machine, and often it is simply not
              possible when you are flying out for a new job or a college term. Bike transportation gets your
              two-wheeler there for you, packed and carried instead of ridden.
            </>,
            <>
              You can book it on its own. There is no need to be shifting a household: many customers send one bike to
              a new posting, to a student in another city, or to a family member. If you are moving home as well, the
              bike can go on the same booking as your{" "}
              <A href="/household-shifting-services">household goods</A>, or travel alongside{" "}
              <A href="/car-transportation-services">your car on a carrier</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What the service includes",
          items: [
            "Pickup from your address in Chandigarh or the tricity",
            "Inspection of the bike, with photographs of its condition",
            "Full protective packing before loading",
            "Bike secured upright with straps and tie-downs",
            "Regular updates while the bike is in transit",
            "Transit insurance for the journey",
            "Delivery to your address in the destination city",
            "A final inspection with you before handover",
          ],
        },
      ],
    },
    {
      id: "process",
      nav: "Process",
      title: "How we transport your bike, in six steps",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Pre-transport inspection",
              text: "Our team inspects the bike with you and photographs it from every side, noting existing scratches, dents and the odometer reading. The photos are the reference for the check at delivery.",
            },
            {
              title: "Professional packing",
              text: "The bike is wiped down and wrapped in bubble wrap, foam padding and protective sheets, with extra layers on the mirrors, handles, body panels and exhaust.",
            },
            {
              title: "Loading and securing",
              text: "It is rolled up a ramp into the carrier and fixed upright with straps and tie-downs, so it cannot tip or rub against anything on the road.",
            },
            {
              title: "Monitored transit",
              text: "Each shipment is tracked through the journey, whether the bike is moving across the tricity or across the country.",
            },
            {
              title: "Updates on the way",
              text: "Our support team keeps you informed and is reachable on call and WhatsApp for any question about where your bike is.",
            },
            {
              title: "Unloading and delivery",
              text: "At the destination the bike is unloaded, unwrapped and inspected with you before handover, compared against the photos taken at pickup.",
            },
          ],
        },
      ],
    },
    {
      id: "packing",
      nav: "Packing",
      title: "How your bike is packed for transport",
      intro: "Scratches on a bike happen at the parts that stick out. Those are the parts that get the most protection.",
      blocks: [
        {
          kind: "table",
          caption: "How each part of the bike is protected",
          head: ["Part", "How it is protected"],
          rows: [
            ["Fuel tank and body panels", "A foam sheet against the paint, then bubble wrap, so nothing hard touches the finish."],
            ["Headlight, indicators and mirrors", "Wrapped individually with extra bubble wrap, as these are the first things to take a knock."],
            ["Handlebar and levers", "Padded and covered with corrugated sheet, so the levers cannot bend under pressure."],
            ["Exhaust and engine guards", "Wrapped in foam and a rigid corrugated layer against dents."],
            ["Seat and tail section", "Covered with protective sheet and stretch film to keep out dust and moisture."],
            ["Whole bike", "A final outer layer of corrugated sheet and film, then strapped upright in the carrier."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For a closer look at how a short-distance bike move is planned, read{" "}
              <A href={blogHref("why-bike-transportation-in-dera-bassi")}>
                why bike transportation in Dera Bassi needs its own plan
              </A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "types",
      nav: "Bike types",
      title: "Two-wheelers we transport, and how you can book",
      blocks: [
        {
          kind: "checklist",
          title: "Types of two-wheelers",
          items: [
            "Commuter bikes and mopeds",
            "Scooters and gearless two-wheelers",
            "Premium and luxury motorcycles",
            "Sports bikes and superbikes",
            "Cruisers and adventure motorcycles",
            "Vintage and classic motorcycles",
            "Electric scooters and e-bikes",
          ],
        },
        {
          kind: "cards",
          items: [
            {
              title: "Local bike transport",
              text: "Within Chandigarh and the tricity, for bikes that are not running, newly bought or being moved with a household.",
            },
            {
              title: "Interstate bike transport",
              text: "From Chandigarh to cities across India, door to door.",
            },
            {
              title: "Express delivery",
              text: "A faster option for urgent relocations. Ask for it when you take the quote.",
            },
            {
              title: "Bulk transport",
              text: "Several two-wheelers moved together for dealerships and businesses.",
            },
          ],
        },
      ],
    },
    {
      id: "prepare",
      nav: "Documents",
      title: "Documents and preparation before pickup",
      blocks: [
        {
          kind: "checklist",
          title: "Documents to keep ready",
          items: [
            "Copy of the registration certificate (RC)",
            "Valid insurance policy",
            "Owner's photo ID",
          ],
        },
        {
          kind: "checklist",
          title: "Getting the bike ready",
          items: [
            "Wash the bike, so existing marks are easy to see and record.",
            "Take your own photos from all sides, including the odometer.",
            "Run the fuel down to the minimum. Bikes travel with almost no fuel for safety.",
            "Remove helmets, saddlebags, phone mounts and other loose accessories.",
            "Check for oil or fuel leaks and get them fixed before pickup.",
            "Hand over one key and keep the spare with you.",
            "For an electric scooter, tell us whether the battery is removable and keep the charger separate.",
          ],
        },
        {
          kind: "note",
          title: "Plan for the first ride",
          body: "Because the tank is nearly empty on arrival, note the nearest fuel station to your delivery address, and check tyre pressure before you set off.",
        },
      ],
    },
    {
      id: "options",
      nav: "Movers or train",
      title: "Movers, train parcel or riding: how to send a bike",
      intro: "There are three common ways to get a two-wheeler to another city. This is what each one asks of you.",
      blocks: [
        {
          kind: "table",
          caption: "Three ways to send a bike from Chandigarh",
          head: ["", "Packers and movers", "Train parcel", "Ride it"],
          rows: [
            ["Pickup", "From your door.", "You take it to the parcel office.", "Not needed."],
            ["Packing", "Done by the crew.", "You arrange it before booking.", "Only your luggage."],
            ["Delivery", "To your new address.", "You collect it from the station.", "You arrive with it."],
            ["Papers", "RC, insurance and photo ID.", "RC and photo ID copies, and the parcel form.", "RC, insurance, PUC and licence."],
            ["Suits", "A house move, or anyone who cannot collect it.", "A tight budget and stations near both homes.", "Short distances and good weather."],
          ],
          footnote: "Railway rules and charges are set by the parcel office. Ask there before you decide.",
        },
      ],
    },
    {
      id: "delivery",
      nav: "At delivery",
      title: "What to check when your bike is delivered",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Remove the packing with our team present, and compare the bike with the pickup photos.",
            "Look at the tank, mirrors, levers, indicators and exhaust first.",
            "Check the odometer reading against the one written at pickup.",
            "Write any new mark on the delivery receipt before you sign it.",
            "Check tyre pressure and brakes, and look under the bike for leaks.",
            "Refuel before the first long ride, because the tank arrives almost empty.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If something is damaged, send us the photos the same day. Our guide explains{" "}
              <A href={blogHref("how-to-file-a-claim")}>how to file a damage claim after a move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "cost",
      nav: "Cost",
      title: "Bike transport charges from Chandigarh",
      intro: "You get a fixed price in writing before pickup. It is made up of these factors.",
      blocks: [
        {
          kind: "price",
          caption: "Bike transport charges from Chandigarh",
          labelHeading: "Route",
          rows: [
            { label: "Within the tricity", price: "₹1,200 – ₹2,500", note: "Local pickup and drop" },
            { label: "To other cities in India", price: "₹1,500 – ₹5,500", note: "Packed, by distance and type of bike" },
          ],
          footnote: "Indicative 2026 prices. Superbikes and express delivery are quoted individually.",
        },
        {
          kind: "table",
          caption: "Cost factors for bike transportation",
          head: ["Factor", "How it affects the price"],
          rows: [
            ["Distance and route", "The main factor. A move within the tricity costs far less than one to another state."],
            ["Type of bike", "A heavy cruiser or superbike takes more space and more packing than a scooter."],
            ["Standard or express", "Express delivery for urgent moves costs more than the standard service."],
            ["Pickup and delivery access", "Door-to-door service in hard-to-reach areas may need a local transfer."],
            ["Declared value", "The insured value of the bike affects the insurance part of the quote."],
            ["Number of vehicles", "Sending more than one two-wheeler together lowers the cost per bike."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Send us the pickup and delivery cities and the bike model for a fixed price:{" "}
              <A href="/request-quote">get a bike transport quote</A>.
            </>,
          ],
        },
      ],
    },
  ],

  cities: {
    title: "Bike transport from Chandigarh and nearby towns",
    intro: "We pick up two-wheelers across the tricity and from the towns below, and deliver to cities across India.",
    slugs: [
      "/mohali",
      "/panchkula",
      "/zirakpur",
      "/kharar-mohali",
      "/dera-bassi",
      "/patiala",
      "/solan",
      "/shimla",
      "/baddi",
    ],
  },

  faqTitle: "Questions about bike transportation from Chandigarh",
  faqs: [
    {
      q: "How much does bike transport from Chandigarh cost?",
      a: "Bike transport from Chandigarh to other cities costs about ₹1,500 to ₹5,500, and a transfer within the tricity ₹1,200 to ₹2,500. The distance, the type of bike and express delivery change the price. Share the pickup and delivery cities and the bike model on call or WhatsApp, and Trans Cargo sends a fixed written quote with no hidden charges.",
    },
    {
      q: "Can I send only my bike, without shifting a household?",
      a: "Yes. Bike transportation can be booked on its own. Many customers send a single bike or scooter to a new job posting, to a student in another city or to a family member.",
    },
    {
      q: "How is the bike packed?",
      a: "The bike is wrapped in bubble wrap, foam padding and protective sheets, with extra layers on the mirrors, handles, body panels and exhaust, and a rigid corrugated layer outside. It is then strapped upright in the carrier so it cannot move in transit.",
    },
    {
      q: "Do I need to empty the fuel tank?",
      a: "Run the fuel down to the minimum before pickup. Two-wheelers are transported with almost no fuel for safety, so plan to refuel near your delivery address before the first ride.",
    },
    {
      q: "Which documents are needed for bike transportation?",
      a: "Keep a copy of the registration certificate (RC), a valid insurance policy and the owner's photo ID ready at pickup.",
    },
    {
      q: "Is my bike insured during transport?",
      a: "Yes. The bike is covered by transit insurance during the journey. It is photographed at pickup and checked against those photos at delivery, so inspect it with our team before you accept the handover.",
    },
    {
      q: "Do you transport electric scooters and superbikes?",
      a: "Yes. We transport commuter bikes, scooters, electric scooters, cruisers, adventure bikes, sports bikes, superbikes and vintage motorcycles. Tell us the model when you book so the packing and loading are planned for its size and weight.",
    },
    {
      q: "How long does bike delivery take?",
      a: "Delivery time depends on the distance and route. The expected delivery date is given in your quote, an express option is available for urgent moves, and you receive regular updates while the bike is in transit.",
    },
  ],
};
