import { A } from "@/components/page/Blocks";
import type { ServiceContent } from "./types";

export const carTransportation: ServiceContent = {
  slug: "/car-transportation-services",
  metaTitle: "Car Transportation Services in Chandigarh | Trans Cargo",
  metaDescription:
    "Door-to-door car transport from Chandigarh in open or enclosed carriers, with a condition check at both ends, transit insurance and updates. Free quote.",
  h1: "Car transportation services in Chandigarh",
  lead: "Trans Cargo moves your car from Chandigarh to any major city in India on a car carrier, open or enclosed. The car is inspected and its condition recorded at pickup, strapped down for the journey, covered by transit insurance and checked again with you at delivery.",
  points: ["Open and enclosed carriers", "Condition recorded at pickup", "Door-to-door delivery"],

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Car transport in Chandigarh on a carrier truck",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              When you relocate, the car is the one thing you cannot put in a carton. Driving it a thousand kilometres
              yourself costs fuel, tolls, a couple of days and wear on the car. With car transportation, it travels on
              a carrier truck instead. No kilometres are added beyond the short distance needed to load and unload it.
            </>,
            <>
              People use the service for job transfers, defence postings, students taking a car to another city, and
              cars bought or sold between cities. We move hatchbacks, sedans, SUVs and luxury cars, on their own or
              along with a <A href="/household-shifting-services">household move</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What the service includes",
          items: [
            "Pickup from your address in Chandigarh or the tricity",
            "Inspection and a record of the car's condition before loading",
            "A choice of open or enclosed carrier",
            "Car secured with straps and protective padding",
            "Regular updates while the car is in transit",
            "Transit insurance for the journey",
            "Delivery to your address in the destination city",
            "A final inspection with you before handover",
          ],
        },
        {
          kind: "note",
          title: "If your lane is narrow",
          body: "A car carrier is a large vehicle. If it cannot reach your door, the car is picked up or handed over at the nearest point the carrier can reach safely. Tell us about access when you book.",
        },
      ],
    },
    {
      id: "process",
      nav: "Process",
      title: "How we transport your car, in five steps",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Vehicle inspection",
              text: "Before loading, our team inspects the car with you and documents its condition: existing scratches, dents, the odometer reading and accessories. This record is what the car is checked against at delivery.",
            },
            {
              title: "Safe loading",
              text: "The car is driven onto the carrier over ramps, slowly and under guidance, so the body and underside stay clear of the deck.",
            },
            {
              title: "Securing for the road",
              text: "The car is strapped down firmly, with protective padding where anything touches the body, so it cannot move during the journey, whether that is across the city or across the country.",
            },
            {
              title: "Updates in transit",
              text: "Our support team keeps you informed of where the car is. You can call or WhatsApp us at any time for a status update.",
            },
            {
              title: "Delivery and final check",
              text: "At the destination the car is unloaded and handed over after a final inspection with you, compared against the condition recorded at pickup.",
            },
          ],
        },
      ],
    },
    {
      id: "carriers",
      nav: "Open vs enclosed",
      title: "Open or enclosed carrier: which one to choose",
      intro: "We offer both. The right one depends on the car and on how much protection you want for it.",
      blocks: [
        {
          kind: "table",
          caption: "Open carrier compared with enclosed carrier",
          head: ["", "Open carrier", "Enclosed carrier"],
          rows: [
            [
              "How the car travels",
              "On an open car-carrier trailer, usually with other cars.",
              "Inside a closed container, fully covered.",
            ],
            [
              "Protection",
              "Strapped and secured, but exposed to weather and road dust.",
              "Shielded from rain, sun, dust and road debris.",
            ],
            ["Cost", "Lower.", "Higher."],
            [
              "Best for",
              "Everyday hatchbacks, sedans and SUVs.",
              "New, luxury, vintage or freshly painted cars.",
            ],
          ],
          footnote: "Not sure which to pick? Tell us the car model and the route, and we will quote both options.",
        },
      ],
    },
    {
      id: "drive-or-send",
      nav: "Drive or send",
      title: "Should you drive the car yourself or send it on a carrier?",
      intro: "For a short trip, driving is often the simpler choice. The longer the route, the more a carrier makes sense.",
      blocks: [
        {
          kind: "table",
          caption: "Driving compared with a car carrier",
          head: ["", "Drive it yourself", "Send it on a carrier"],
          rows: [
            ["Cost", "Fuel, tolls, food and a night or two in a hotel on a long route.", "One quoted price, with fuel and tolls included."],
            ["Your time", "You are on the road for the whole trip.", "You can travel with the family by train or flight."],
            ["Wear on the car", "Full distance added to the odometer.", "Only the few kilometres needed to load and unload."],
            ["Timing", "The car arrives with you.", "The carrier follows its route, so plan a few days without the car."],
            ["Best for", "Delhi, Ludhiana, Shimla and other one-day drives.", "Mumbai, Pune, Bengaluru, Hyderabad and similar distances."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you are staying in the new state for good, ask your registering authority for a no-objection certificate
              before the car leaves. A car kept in another state for more than 12 months has to be registered there, and
              the certificate is easier to get while you still live here.
            </>,
          ],
        },
      ],
    },
    {
      id: "prepare",
      nav: "Documents",
      title: "Documents and preparation before pickup",
      intro: "Ten minutes of preparation makes the inspection accurate and the handover quick.",
      blocks: [
        {
          kind: "checklist",
          title: "Documents to keep ready",
          items: [
            "Copy of the registration certificate (RC)",
            "Valid insurance policy",
            "Pollution (PUC) certificate",
            "Owner's photo ID",
          ],
        },
        {
          kind: "checklist",
          title: "Getting the car ready",
          items: [
            "Wash the car, so every existing scratch shows up in the inspection.",
            "Photograph all four sides, the roof, the interior and the odometer.",
            "Remove personal belongings and loose accessories from the cabin and boot.",
            "Remove or cover the FASTag, so it is not charged at tolls while the car is on the carrier.",
            "Leave about a quarter tank of fuel: enough to load and unload, without extra weight.",
            "Check the battery, tyre pressure and handbrake, and fix any fluid leak.",
            "Switch off the alarm, hand over one key and keep the spare with you.",
          ],
        },
      ],
    },
    {
      id: "cost",
      nav: "Cost",
      title: "Car transport charges from Chandigarh",
      intro: "The price is fixed in writing before pickup. These are the things it is built from.",
      blocks: [
        {
          kind: "price",
          caption: "Car transport charges from Chandigarh",
          labelHeading: "Route",
          rows: [
            { label: "Within the tricity", price: "₹2,500 – ₹4,500", note: "Local transfer" },
            { label: "Mohali to Delhi", price: "₹5,000 – ₹13,000", note: "By type of car" },
            { label: "To other cities in India", price: "₹4,500 – ₹16,000", note: "By distance, car and carrier type" },
          ],
          footnote: "Indicative 2026 prices. Long routes, luxury cars and enclosed carriers are quoted individually.",
        },
        {
          kind: "table",
          caption: "Cost factors for car transportation",
          head: ["Factor", "How it affects the price"],
          rows: [
            ["Distance and route", "The main factor. Busy routes between big cities usually cost less per kilometre than remote ones."],
            ["Size of the car", "An SUV takes more space and weight on the carrier than a hatchback."],
            ["Carrier type", "An enclosed carrier costs more than an open one."],
            ["Pickup and delivery access", "Door-to-door service in areas a carrier cannot enter may need a local transfer."],
            ["How soon you need it", "Flexible dates are easier to fit onto a carrier that is already on your route."],
            ["Declared value", "The insured value of the car affects the insurance part of the quote."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Send us the pickup city, the destination and the car model and we will reply with a fixed price:{" "}
              <A href="/request-quote">get a car transport quote</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "insurance",
      nav: "Insurance",
      title: "Insurance and checking your car at delivery",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Your car is covered by transit insurance while it is on the carrier. The condition record made at pickup
              is what makes that cover usable, so take a few minutes over it and keep your own photos as well.
            </>,
            <>
              At delivery, walk around the car with our team before you sign. Compare it with the pickup record and
              your photos, check the odometer, and start the engine. If you see anything new, write it on the delivery
              receipt and tell us straight away.
            </>,
          ],
        },
      ],
    },
    {
      id: "routes",
      nav: "Routes",
      title: "Local, interstate and fleet car transport",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Within the tricity",
              text: "Local transfers between Chandigarh, Mohali, Panchkula and Zirakpur, for cars that cannot be driven or should not be.",
            },
            {
              title: "Interstate and long distance",
              text: "From Chandigarh to Delhi NCR, Mumbai, Bengaluru, Pune, Hyderabad and other major cities across India.",
            },
            {
              title: "Luxury and high-end cars",
              text: "Moved in enclosed carriers, with extra care over loading clearance and securing points.",
            },
            {
              title: "Dealers and businesses",
              text: (
                <>
                  Multi-car transport for dealerships and company fleets. Two-wheelers travel through our{" "}
                  <A href="/bike-transportation-services">bike transportation service</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
  ],

  cities: {
    title: "Car transport from Chandigarh and nearby towns",
    intro: "We pick up cars across the tricity and from the towns below, and deliver to cities across India.",
    slugs: [
      "/mohali",
      "/panchkula",
      "/zirakpur",
      "/kharar-mohali",
      "/new-chandigarh",
      "/patiala",
      "/ambala-cantt",
      "/baddi",
      "/shimla",
    ],
  },

  faqTitle: "Questions about car transportation from Chandigarh",
  faqs: [
    {
      q: "How much does car transport from Chandigarh cost?",
      a: "Car transport from Chandigarh to other cities costs about ₹4,500 to ₹16,000, and a transfer within the tricity ₹2,500 to ₹4,500. The distance, the size of the car and the type of carrier decide the price. Share the pickup city, the destination and the car model on call or WhatsApp, and Trans Cargo sends a fixed written quote with no hidden charges.",
    },
    {
      q: "How long does it take to deliver a car?",
      a: "Delivery time depends on the distance and the route. The expected delivery date is given in your quote before you book, and our support team shares regular updates while the car is in transit.",
    },
    {
      q: "Will my car be driven to the destination?",
      a: "No. The car travels on a car-carrier truck, in an open or enclosed carrier. It is driven only for the short distance needed to load and unload it, so no real mileage is added.",
    },
    {
      q: "Should I choose an open or an enclosed carrier?",
      a: "An open carrier costs less and suits everyday hatchbacks, sedans and SUVs. An enclosed carrier costs more but shields the car from rain, dust and road debris, so it is the better choice for new, luxury, vintage or freshly painted cars.",
    },
    {
      q: "Which documents are needed for car transportation?",
      a: "Keep a copy of the registration certificate (RC), a valid insurance policy, the pollution (PUC) certificate and the owner's photo ID ready at pickup.",
    },
    {
      q: "Can I keep luggage or household goods inside the car?",
      a: "No. Please empty the cabin and boot before pickup. Loose items can move and damage the interior, they add weight, and personal belongings left in the car are not part of the vehicle's transit cover. Household goods travel separately in a goods vehicle.",
    },
    {
      q: "Is my car insured during transport?",
      a: "Yes. The car is covered by transit insurance while it is on the carrier. Its condition is recorded at pickup and checked against that record at delivery, so inspect the car with our team before you sign the delivery receipt.",
    },
  ],
};
