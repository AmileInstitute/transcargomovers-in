import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { ServiceContent } from "./types";

/*
 * Rules quoted on this page were checked on 2026-11-13 against:
 * - IRCTC, "Pet booking in trains": https://contents.irctc.co.in/en/PetBookingInTrains.pdf
 * - Indian Railways luggage rules: https://indianrail.gov.in/luggage_Rule.html
 * - Akasa Air, "Pets on Akasa": https://www.akasaair.com/information/pets-on-akasa
 * Re-check them before changing the copy; airline pet policies change often.
 */
const IRCTC_PETS = "https://contents.irctc.co.in/en/PetBookingInTrains.pdf";
const RAIL_LUGGAGE = "https://indianrail.gov.in/luggage_Rule.html";
const AKASA_PETS = "https://www.akasaair.com/information/pets-on-akasa";

export const petMoving: ServiceContent = {
  slug: "/pet-moving-services",
  metaTitle: "Pet Relocation & Pet Moving in Chandigarh | Trans Cargo",
  metaDescription:
    "Move your dog or cat from Chandigarh in a separate AC car, not the goods truck. Route timings, train and flight rules, vet papers, crate sizes. Free quote.",
  h1: "Pet relocation services in Chandigarh",
  lead: "Trans Cargo moves dogs and cats from Chandigarh and the tricity by road, in an air-conditioned car that is separate from the goods truck. The journey is planned around your pet: departure time, stops for water and a walk, and a quiet handover at the new home. If your pet will fly or take the train, we help you prepare for that instead.",
  points: ["Separate AC car, never the goods truck", "Stops every 2 to 3 hours", "Road, train or flight planning"],

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "How we move your pet when you shift house",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Most people who ask us about pet relocation are already moving house. The furniture and cartons go in a
              closed truck, and a closed truck is no place for an animal. It has no air conditioning and no windows,
              and nobody rides in the back for the six or ten hours a long move takes. So your pet travels on its own
              schedule, in an air-conditioned car, with you or with a member of our team.
            </>,
            <>
              We move dogs and cats, one pet or several. If you have birds, rabbits or an aquarium, call before you
              book and we will tell you plainly whether we can do it well. The pet&apos;s car can be booked on its
              own, or on the same quote as your{" "}
              <A href="/household-shifting-services">house shifting from Chandigarh</A>, so the truck and the car are
              planned around the same moving day.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What a road pet move includes",
          items: [
            "A call about your pet: breed, weight, age, health and how it copes in a car",
            "A written travel plan with the departure time, stops and feeding times",
            "Advice on the right crate size and the vet papers for your route",
            "Pickup from your home anywhere in Chandigarh, Mohali, Panchkula or Zirakpur",
            "An air-conditioned car for the pet, separate from the goods truck",
            "Stops every two to three hours for water, a short walk and a check",
            "Updates on call or WhatsApp while you are on the road",
            "Handover at the new address, into a room set up before the truck is unloaded",
          ],
        },
        {
          kind: "note",
          title: "Pets never ride in the goods truck",
          body: "Even on a 20-minute shift inside the tricity, a closed truck body heats up quickly and the load can move when the driver brakes. If any mover offers to put your dog or cat in the back with the furniture, say no.",
        },
      ],
    },
    {
      id: "modes",
      nav: "Road, train or air",
      title: "Road, train or flight: what suits your pet from Chandigarh",
      intro:
        "The right choice depends on the distance, the size of your pet and how it reacts to noise and strangers. This is how the three options compare when you start from Chandigarh.",
      blocks: [
        {
          kind: "table",
          caption: "Moving a pet from Chandigarh by road, train or air",
          head: ["", "By road (our car)", "By train", "By air"],
          rows: [
            [
              "Works best for",
              "Trips up to about 1,000 km, hill towns, large dogs, nervous pets and more than one pet.",
              "Owners who can book a whole First AC coupe or cabin for the family.",
              "Long distances such as Bengaluru, Mumbai, Hyderabad or Chennai.",
            ],
            [
              "Where the trip starts",
              "Your door, anywhere in the tricity.",
              "Chandigarh station, or Ambala Cantt, about 47 km away, where more long-distance trains stop.",
              "Chandigarh airport if a pet-friendly airline flies your route that day, otherwise Delhi.",
            ],
            [
              "Who is with the pet",
              "You, or a member of our team, for the whole drive.",
              "You, in a booked coupe or cabin. In the brake-van dog box, nobody.",
              "Airline staff. A small pet in the cabin stays at your feet.",
            ],
            [
              "Size limits",
              "None beyond the space in the car.",
              "Small puppies and kittens in a basket can go in any class. Others go in First AC or the dog box.",
              "On Akasa Air, up to 10 kg in the cabin and 32 kg as checked baggage.",
            ],
            [
              "Main risk",
              "Heat in summer and car sickness on hill roads.",
              "Delays: the pet's freight charge is not refunded if the train is late or cancelled.",
              "Time alone in the hold. Some airlines refuse flat-faced breeds there.",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For moves from Chandigarh to Delhi NCR, Himachal, Punjab, Haryana, Uttarakhand or Jammu, the car is
              usually the easier option. It goes from door to door, your pet has a familiar person beside it, and the
              timing is yours to decide. Past about a thousand kilometres a flight starts to make more sense. You can
              still send your <A href="/car-transportation-services">own car on a carrier from Chandigarh</A>, so it is
              waiting at the other end when you land.
            </>,
          ],
        },
      ],
    },
    {
      id: "process",
      nav: "Process",
      title: "How a road pet move works, step by step",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Tell us about your pet",
              text: "Breed, weight, age, health problems and how it behaves in a car. A Labrador that loves drives and a rescue cat that hides from strangers need different plans, and we would rather know before the day.",
            },
            {
              title: "Vet check and papers",
              text: "About a week before, take your pet for a check-up. Ask for an updated vaccination card and a health certificate dated close to the travel day. If car sickness is a problem, raise it now, while there is time to try what your vet suggests.",
            },
            {
              title: "Crate or seat set-up",
              text: "Cats and small dogs travel in a crate or carrier that is strapped in place. A large dog can ride on a seat cover, with its harness clipped to a seat-belt restraint. Whichever it is, get your pet used to it at home first.",
            },
            {
              title: "Moving day",
              text: "The house is packed and loaded first. Keep your pet in a closed, quiet room or with a neighbour while the packers work, because open doors and strangers are when pets get out. The pet's car leaves once the house is done, at a time chosen for the season.",
            },
            {
              title: "On the road",
              text: "We stop every two to three hours in a shaded spot away from traffic. Water is offered at every stop and walks are on a leash, never off it at a highway dhaba. You get a message at each stop if you are not in the car.",
            },
            {
              title: "Arrival and settling in",
              text: "Before the truck is unloaded, set up one quiet room at the new home with water, the bed and something that smells of the old house. Your pet waits there until the movers have finished and the doors are closed.",
            },
          ],
        },
      ],
    },
    {
      id: "routes",
      nav: "Routes",
      title: "Popular pet moves from Chandigarh, with drive times",
      intro:
        "These times include stops for the pet, so they are longer than a normal drive. Use them to plan the departure and the last meal before the trip.",
      blocks: [
        {
          kind: "table",
          caption: "Driving a pet from Chandigarh: distance, time and what to plan for",
          head: ["Destination", "Distance", "Drive with pet stops", "Plan for"],
          rows: [
            ["Delhi NCR", "About 250 km", "5½ to 6½ hours", "NH-44 has little shade at the stops. In summer, leave before sunrise."],
            ["Shimla", "About 116 km", "3½ to 4½ hours", "Bends start after Parwanoo. Skip the meal before the drive and stop more often."],
            ["Manali", "About 270 km", "7 to 9 hours", "Through the Kiratpur tunnels, Mandi and Kullu. Snow and landslides close the road, so keep a spare day."],
            ["Dharamshala", "About 252 km", "6½ to 7½ hours", "Cold nights from November to February. Bring a blanket for the first few days."],
            ["Dehradun", "About 170 km", "4 to 5 hours", "Most of the route is through quiet towns, which makes stops easy."],
            ["Amritsar", "About 230 km", "5 to 6 hours", "A flat, fast road. Expect fog on winter mornings."],
            ["Jammu", "About 340 km", "7 to 8 hours", "A full day. Start early so you arrive in daylight."],
            ["Jaipur", "About 520 km", "10 to 11 hours", "Very hot in May and June. Drive overnight or split the trip over two days."],
          ],
          footnote:
            "Distances and times are approximate. They change with traffic, weather and how many stops your pet needs.",
        },
        {
          kind: "note",
          title: "Moving within the tricity",
          body: "A shift from Chandigarh to Mohali, Panchkula or Zirakpur is short, but the day is long and noisy. Most pets cope better if they spend the packing hours with a friend and come to the new house in the evening, once the furniture is in.",
        },
      ],
    },
    {
      id: "season",
      nav: "Weather",
      title: "Planning around summer heat, winter fog and hill roads",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Summer, May and June",
              text: "Chandigarh and the plains along NH-44 often go above 40°C. Drive early in the morning or after dark, keep the AC running at stops and park in the shade. Never leave a pet in a parked car, even for five minutes with the windows open. Pugs, Shih Tzus, bulldogs and other flat-faced breeds overheat fastest, so their trips should run in the coolest hours.",
            },
            {
              title: "Winter fog, December and January",
              text: "Dense morning fog on the Punjab and Haryana highways can slow traffic to walking pace. In these months we start later in the morning, so that most of the drive happens in clear daylight.",
            },
            {
              title: "Hill roads to Himachal",
              text: "Plenty of dogs that ride happily on flat roads get car sick on bends. Before a Shimla, Kullu or Manali drive, give no meal for a few hours, keep a window slightly open and stop on straight stretches. A short-coated dog arriving in the hills in winter will need a blanket or a jacket for the first nights.",
            },
            {
              title: "Monsoon, July to September",
              text: "Landslides can close the roads to Shimla, Manali and Dharamshala for hours at a time. On hill moves in the monsoon, keep a spare day in the plan and carry extra food and water for your pet.",
            },
          ],
        },
      ],
    },
    {
      id: "documents",
      nav: "Documents",
      title: "Documents your pet needs, by mode of travel",
      intro:
        "Keep these papers in one folder on the day. Railway and airline rules change, so check them again when you book.",
      blocks: [
        {
          kind: "table",
          caption: "Pet travel documents for road, train and air within India",
          head: ["Document", "By road", "By train", "By air"],
          rows: [
            ["Vaccination card, including rabies", "Carry it.", "Carry it.", "Required by the airline."],
            [
              "Health certificate from a vet",
              "Recommended, dated a few days before travel.",
              "Recommended, dated close to the travel day.",
              "Required. Akasa Air wants it issued within 72 hours of the flight.",
            ],
            [
              "Booking",
              "Our written quote with your pet's details.",
              "A First AC coupe or cabin on one PNR, plus the pet's booking through IRCTC.",
              "The pet booked with the airline in advance: at least 24 hours ahead on Akasa Air.",
            ],
            ["Owner's photo ID", "Yes.", "Yes.", "Yes."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The train rules on this page come from the{" "}
              <A href={IRCTC_PETS} target="_blank" rel="noopener">
                IRCTC guide to booking dogs and cats
              </A>{" "}
              and the{" "}
              <A href={RAIL_LUGGAGE} target="_blank" rel="noopener">
                Indian Railways luggage rules
              </A>
              . The airline figures come from{" "}
              <A href={AKASA_PETS} target="_blank" rel="noopener">
                Akasa Air&apos;s pet policy
              </A>
              . We checked them in November 2026.
            </>,
          ],
        },
      ],
    },
    {
      id: "train-air",
      nav: "Train and flight",
      title: "Taking your dog or cat by train or plane from Chandigarh",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              On Indian Railways, a dog or cat can stay with you only in First AC, and only when the whole two-berth
              coupe or four-berth cabin is booked on one PNR. Otherwise a dog travels in the dog box in the brake van,
              where nobody is with it for the journey. Dogs are not allowed in AC chair car, AC sleeper, sleeper or
              second class. The exception is a puppy or kitten small enough to carry in a basket, which can travel in
              any class.
            </>,
            <>
              You book the pet online through the &quot;Dogs/Cats Booking&quot; option on IRCTC. It opens only after the
              first chart is prepared, a few hours before departure, so the pet&apos;s place is confirmed late. The dog
              needs a collar and chain, you bring its food and water, and the pet&apos;s fare is not refunded if the
              train runs late or is cancelled. Chandigarh station has fewer long-distance trains than Ambala Cantt, so
              check both before you decide.
            </>,
            <>
              By air, IndiGo carries only trained service dogs. Akasa Air takes dogs and cats that are at least three
              months old: up to 10 kg in the cabin and up to 32 kg as checked baggage, in a carrier no bigger than 19
              × 12.6 × 10 inches in the cabin or a crate up to 36 × 28 × 28 inches in the hold. Air India also carries
              pets in the cabin and the hold, with its own limits and fees, so check its website when you book.
            </>,
            <>
              If your pet flies or takes the train, the rest of the house still comes by road with us. Give us your
              travel dates and we will time the delivery so you are home when the truck arrives.
            </>,
          ],
        },
      ],
    },
    {
      id: "prepare",
      nav: "Preparation",
      title: "Getting your dog or cat ready: crate, food and a travel bag",
      intro:
        "A crate is the right size when your pet can stand without its head touching the top, turn around, and lie down stretched out. To check, measure your dog standing up: from the nose to the base of the tail, and from the floor to the top of the head or the tips of the ears. Add a few inches to each. Airlines follow the IATA crate rules and can refuse a crate that is too small.",
      blocks: [
        {
          kind: "checklist",
          title: "In the two weeks before the move",
          items: [
            "Leave the crate open at home with a blanket inside, and feed some meals in it.",
            "Take a few short car rides that end somewhere your pet enjoys, such as a park.",
            "Put your phone number on the collar tag, and update the microchip record if your pet has one.",
            "Ask your vet about car sickness. Most vets advise against sedating a pet for travel, because sedation affects breathing and balance.",
            "Keep walks and meals at the usual times while the house is being packed.",
          ],
        },
        {
          kind: "checklist",
          title: "On the day",
          items: [
            "Give a light meal four to six hours before you leave, and nothing heavy after that.",
            "Go for a long walk just before your pet gets in the car.",
            "Put an unwashed T-shirt of yours or your pet's own blanket in the crate.",
            "Offer water at every stop from a bowl that does not spill.",
            "Keep the leash on whenever a car door opens. A frightened pet in a strange place can bolt.",
          ],
        },
        {
          kind: "checklist",
          title: "Your pet's travel bag",
          items: [
            "Food for three days, in case the kitchen takes time to unpack",
            "Bowls, a leash and a spare collar",
            "Medicines and the vet's prescriptions",
            "Poop bags, wet wipes and two old towels",
            "A favourite toy or chew",
            "For cats, a small litter tray and a bag of litter",
          ],
        },
      ],
    },
    {
      id: "chandigarh-rules",
      nav: "Local rules",
      title: "Moving into Chandigarh with a dog: rules to check first",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Chandigarh notified new pet bye-laws in 2025. As reported at the time, dogs over four months must be
              registered with the Municipal Corporation, the number of dogs allowed depends on the size of the house,
              and some breeds, among them Pit Bulls, Rottweilers and Dogo Argentinos, are restricted. If you are moving
              a dog into the city, confirm the current rules with MC Chandigarh before you sign a lease. Mohali and
              Panchkula follow their own municipal rules.
            </>,
            <>
              A pet-friendly rental can take longer to find than the move itself. If your new house is not ready on
              the day you leave, you can{" "}
              <A href="/warehousing-services">keep your furniture in storage while you house-hunt</A> and move it in
              when you have the keys.
            </>,
          ],
        },
      ],
    },
    {
      id: "cost",
      nav: "Cost",
      title: "What decides the cost of moving a pet",
      intro: "We quote a fixed price in writing once we know your pet and the route. The price is built from these.",
      blocks: [
        {
          kind: "table",
          caption: "Cost factors for pet relocation by road",
          head: ["Factor", "How it affects the price"],
          rows: [
            ["Distance and route", "The main factor. Hill routes take longer per kilometre than the plains."],
            ["Number and size of pets", "Two cats fit easily in one car. Two large dogs may need an SUV."],
            ["Who travels with the pet", "Whether you ride along or a member of our team goes with your pet."],
            ["Timing", "Night or early-morning departures in summer, and an overnight halt on very long routes."],
            ["Crate and supplies", "If you need us to arrange a crate of the right size."],
            ["Booked with a house move", "The pet's car is planned and quoted together with your household shifting."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Share your pet&apos;s breed and weight, the pickup address and the destination, and we will reply with a
              fixed price: <A href="/request-quote">get a quote for moving your pet</A>. Planning the whole move? See{" "}
              <A href={blogHref("what-does-it-actually-cost")}>what a house move costs in Chandigarh</A>.
            </>,
          ],
        },
      ],
    },
  ],

  cities: {
    title: "Pet relocation from the tricity and nearby towns",
    intro:
      "We pick up pets from any address in the tricity and from the towns below, and drive them to cities across North India.",
    slugs: [
      "/mohali",
      "/panchkula",
      "/zirakpur",
      "/kharar-mohali",
      "/new-chandigarh",
      "/shimla",
      "/manali",
      "/dharamshala",
      "/ambala-cantt",
    ],
  },

  faqTitle: "Questions about pet relocation from Chandigarh",
  faqs: [
    {
      q: "How much does pet relocation from Chandigarh cost?",
      a: "The price depends on the distance, the number and size of your pets, whether you travel in the car with them and the time of departure. Share your pet's breed and weight with the pickup and drop addresses, and Trans Cargo sends a fixed written quote before you book.",
    },
    {
      q: "Can my dog travel in the moving truck with our furniture?",
      a: "No. A closed goods truck has no air conditioning or windows and the load can move when the driver brakes, so it is unsafe for animals even on a short trip. Your dog or cat travels in a separate air-conditioned car, with you or with a member of our team.",
    },
    {
      q: "Can I take my dog on a train from Chandigarh?",
      a: "Yes, with conditions. A dog can stay with you only in First AC when the whole coupe or cabin is booked on one PNR. Otherwise it travels in the brake-van dog box. The pet is booked through IRCTC after the first chart is prepared, and the fare is not refunded if the train is late.",
    },
    {
      q: "Which airlines fly pets within India?",
      a: "Akasa Air carries dogs and cats in the cabin up to 10 kg and as checked baggage up to 32 kg, booked at least 24 hours ahead. Air India also carries pets in the cabin and the hold. IndiGo carries only trained service dogs. Check the airline's current policy when you book, because rules change.",
    },
    {
      q: "What documents does my pet need to move to another state?",
      a: "Carry the vaccination card with the rabies record, a health certificate from a vet dated close to the travel day and your own photo ID. For a flight, the airline's health certificate window applies; Akasa Air asks for one issued within 72 hours of departure.",
    },
    {
      q: "Should I sedate my pet for the journey?",
      a: "Only if your own vet advises it. Most vets recommend against sedation for travel because it can affect breathing, balance and temperature control, and airlines may refuse a sedated pet. For car sickness, ask your vet about medicine, skip the meal before the drive and take short practice rides.",
    },
    {
      q: "Do you move cats as well as dogs?",
      a: "Yes. Cats travel in a closed carrier strapped in place, with a small litter tray for long drives, and the carrier stays shut at every stop. Most cats are calmer when the carrier is covered with a light cloth and they can still smell their own blanket.",
    },
    {
      q: "Which dog breeds are restricted in Chandigarh?",
      a: "Under the pet bye-laws Chandigarh notified in 2025, reported restricted breeds include the Pit Bull, Rottweiler and Dogo Argentino and their crosses, and dogs over four months must be registered with the Municipal Corporation. Confirm the current list with MC Chandigarh before moving a dog into the city.",
    },
  ],
};
