import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const mohali: CityContent = {
  slug: "/mohali",
  metaTitle: "Packers and Movers Mohali | 1 BHK ₹4,000+ | Trans Cargo",
  metaDescription:
    "Packers and movers in Mohali for Phases 1–11, Sectors 66–91, Aerocity and IT City. Flats from ₹4,000, office moves, car and bike transport. Free quote.",
  h1: "Packers and movers in Mohali",
  lead: "Trans Cargo shifts homes, offices and vehicles across Mohali, from the older phases to the high-rise societies on Airport Road, Aerocity and IT City. A local 1 BHK move costs about ₹4,000 to ₹10,000 and is normally finished in one day, with transit insurance and a written quote.",
  points: ["All phases and sectors covered", "Society and lift permissions coordinated", "About 10 km from our Chandigarh base"],
  updated: "2026-12-26",
  image: HERO.sofa,
  priceRange: { low: 1800, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Mohali: old phases, new towers and the IT corridor",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Mohali is not one kind of city. Phases 1 to 11 are low-rise, planned housing: kothis and independent
              floors, where most of the carrying is done by staircase. The newer sectors along Airport Road, Aerocity
              and IT City are gated high-rise societies, where a move runs on society permissions and lift slots. And
              the Industrial Area phases hold IT and corporate offices that have to move without losing working days.
            </>,
            <>
              Each of these needs a different plan, and we do all three every week. Mohali is also next door to our
              Chandigarh base, about 10 km away, which keeps travel time and cost low for local moves. For the details
              of each service, see <A href="/household-shifting-services">how a home move works</A> and{" "}
              <A href="/office-shifting-services">how we plan an office move</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we do most often in Mohali",
          items: [
            "Flat to flat within Mohali",
            "Mohali to Chandigarh, Zirakpur, Kharar and back",
            "Single-room and PG shifting for students and professionals",
            "Office shifting in the Industrial Area and IT City",
            "Car and bike transport from Mohali to Delhi and other cities",
            "Long-distance household moves from Mohali to anywhere in India",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Areas of Mohali we cover",
      intro: "Every phase and sector of Mohali is covered. This is what a move in each part usually involves.",
      blocks: [
        {
          kind: "table",
          caption: "Mohali localities and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "Phases 1 to 11",
              "Kothis and independent floors. Mostly staircase carrying, so beds and wardrobes are dismantled before they come down.",
            ],
            [
              "Sectors 66 to 71",
              "A mix of plotted houses and group-housing societies. Societies ask for a gate pass and a lift booking.",
            ],
            [
              "Sectors 76 to 91 and Airport Road",
              "Newer high-rise societies. The move follows the society's permitted hours and service-lift slots.",
            ],
            [
              "Aerocity and IT City",
              "New plots, floors and apartments near the airport, with many first-time move-ins into newly finished homes.",
            ],
            [
              "Industrial Area, Phases 7 to 8B",
              "IT and commercial offices. Moves are planned for evenings and weekends so work is not interrupted.",
            ],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Mohali",
      intro: "Typical prices for moves that start or end in Mohali, including packing, loading, transport and unloading.",
      blocks: [
        priceBlock("Mohali", [
          { label: "Room or PG shifting", price: "₹1,800 – ₹5,000", note: "Local, by volume and floor" },
          { label: "1 BHK flat", price: "₹4,000 – ₹10,000", note: "Local, within Mohali or the tricity" },
          { label: "2 BHK home", price: "₹7,000 – ₹16,000", note: "Local" },
          { label: "3 BHK home", price: "₹11,000 – ₹24,000", note: "Local" },
          { label: "Office shifting", price: "From ₹8,000", note: "Local, by office size and equipment" },
          { label: "Car transport, Mohali to Delhi", price: "₹5,000 – ₹13,000", note: "By type of car" },
          { label: "Bike transport", price: "₹2,500 – ₹6,500", note: "To major cities" },
          { label: "Long-distance household move", price: "₹14,000 – ₹60,000", note: "By home size and destination" },
        ]),
        {
          kind: "text",
          body: [
            <>
              In Mohali the two things that move a quote most are stairs and society rules. A third-floor independent
              floor in the phases with no lift needs more hands than a tower flat with a service lift. And a society
              that allows goods movement only in a fixed window can mean a second trip. Tell us both at the start and
              the price will not change later. You can{" "}
              <A href="/request-quote">get a written quote for your Mohali move</A> in a few minutes.
            </>,
          ],
        },
      ],
    },
    {
      id: "routes",
      nav: "Routes",
      title: "Local shifting from Mohali to Chandigarh, Kharar, Zirakpur and Panchkula",
      intro:
        "All of these are local moves at the rates above. What changes from one route to the next is the time of day a truck can travel.",
      blocks: [
        {
          kind: "table",
          caption: "Common routes from Mohali and what to plan for",
          head: ["Route", "What to plan for"],
          rows: [
            [
              "Within Mohali",
              "Phase to phase, the stairs take the time. Sector to sector, the two societies have to allow goods movement on the same day.",
            ],
            [
              "Mohali to Chandigarh",
              "About 10 km. Heavy trucks are barred from Chandigarh sector roads from 6 am to 11 pm, so a small home goes in a light pickup and a larger one in two trips or at a permitted hour.",
            ],
            [
              "Mohali to Kharar",
              "Airport Road (PR-7) is closed to heavy vehicles from 8 to 11 am and 5 to 8 pm. The clear window for a truck is 11 am to 5 pm.",
            ],
            [
              "Mohali to Zirakpur",
              "The same Airport Road hours apply up to the Chhat lights. Unloading should finish before the evening, when service lanes in Zirakpur fill up.",
            ],
            [
              "Mohali to Panchkula",
              "The longest run in the tricity, across Chandigarh and into Haryana. Panchkula restricts heavy trucks from 8 am to 8 pm, so the vehicle size is decided first.",
            ],
            [
              "Mohali to Delhi NCR",
              "About 250 km. A 1 BHK costs about ₹8,000 to ₹18,000 and a 2 BHK ₹14,000 to ₹30,000. The home is packed and loaded one day and usually delivered the next.",
            ],
          ],
          footnote: "Truck timings last checked in December 2026. Orders can change, so we confirm them when your date is fixed.",
        },
        {
          kind: "text",
          body: [
            <>
              For the full table of ban hours and the vehicles they apply to, see{" "}
              <A href={blogHref("truck-no-entry-timings")}>truck no-entry timings across the tricity</A>. Still choosing
              between the two cities? Our comparison of{" "}
              <A href={blogHref("local-shifting-packers-and-movers-in-mohali")}>local shifting in Mohali and Chandigarh</A>{" "}
              covers rents, housing and moving costs.
            </>,
          ],
        },
      ],
    },
    {
      id: "office",
      nav: "Office shifting",
      title: "Office shifting in Mohali: Industrial Area, IT City and Airport Road",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              An office in the Industrial Area phases usually has its own gate, so loading can start as soon as the team
              has logged off. A floor in a shared IT building is different. The building management sets the hours for
              goods movement, the freight lift is shared with other tenants, and the truck may only stand in the loading
              bay for a short time. We visit both buildings before quoting, because these rules decide the crew size.
            </>,
            <>
              Desks and cabins are dismantled and labelled to the floor plan of the new office. Computers and servers go
              in anti-static wrap and are loaded last, so they come off first. Local office shifting in Mohali starts
              from about ₹8,000 for a small team. If the office is coming from Chandigarh, the business also needs a new
              GST registration in Punjab, so speak to your accountant before you fix the date.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What we need for an office quote",
          items: [
            "Number of workstations, cabins and meeting tables",
            "Servers, UPS units, printers and copiers, with their sizes",
            "Freight lift size and the hours each building allows",
            "Which team has to be working first on the new site",
            "Files that must stay in order, and anything to be stored",
            "The last working day at the old office",
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Mohali",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Society permissions",
              text: "Gated societies want notice before a truck comes in. We coordinate truck entry, lift use and floor protection with the management, so moving day does not start with a discussion at the gate.",
            },
            {
              title: "Staircase-only floors",
              text: "Many homes in the older phases are upper floors without a lift. Large furniture is dismantled inside the house and carried down in parts, then reassembled at the new address.",
            },
            {
              title: "Student and PG moves",
              text: "A bed, a fridge, a study table and a few cartons do not need a big truck. Room shifting is priced separately, starting from about ₹1,800.",
            },
            {
              title: "Office moves after hours",
              text: (
                <>
                  For IT and corporate offices we plan the move from Friday evening, so desks and systems are in place
                  at the new address by Monday morning. Here is{" "}
                  <A href={blogHref("weekend-office-move")}>the Friday-to-Monday plan for a move from Chandigarh IT Park</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "moving-day",
      nav: "Moving day",
      title: "How a house shifting day in Mohali runs",
      intro: "The order below suits a 2 BHK flat in a Mohali society moving to another local address.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Survey, a few days before",
              text: "We see the goods at home or on a video call, check the lift and the parking, and send a written quote that lists every item.",
            },
            {
              title: "Early morning: kitchen and fragile items",
              text: "Packing starts with crockery, glass and the TV, because these take the most time. Cartons are labelled by room.",
            },
            {
              title: "Before noon: furniture",
              text: "Beds and wardrobes are taken apart inside the flat, and the screws are bagged and tied to the piece they belong to. The fridge and washing machine are wrapped and kept upright.",
            },
            {
              title: "11 am to 5 pm: loading and the drive",
              text: "This is when heavy vehicles are allowed on Airport Road and inside most society gates. Heavy goods are loaded first and fragile cartons last.",
            },
            {
              title: "Afternoon: unloading and setting up",
              text: "Cartons go to the room written on them, beds are put together first, and you check the item list with our supervisor before signing.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              A single room is much quicker, usually a few hours. If that is all you have, look at{" "}
              <A href="/room-shifting-in-chandigarh">room and PG shifting</A> instead of booking a full truck.
            </>,
          ],
        },
      ],
    },
    {
      id: "plan",
      nav: "Planning",
      title: "Planning your move in Mohali",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Ask your society for its permitted moving hours and whether Sunday moves are allowed.",
            "Reserve the service lift at both addresses for the day.",
            "Check where a truck can park near your gate, especially in the inner lanes of the phases.",
            "Tell us the floor and lift details at both ends when you ask for the quote.",
            "Keep an ID ready for gate entry at the new society.",
            "Carry valuables, documents and a day-one bag with you, not in the truck.",
            <>
              Moving along PR-7 Airport Road or into Chandigarh? Check{" "}
              <A href={blogHref("truck-no-entry-timings")}>
                heavy vehicle ban timings on Mohali Airport Road and tricity borders
              </A>{" "}
              when fixing your truck slot.
            </>,
            <>
              Moving in from Chandigarh? No e-way bill is needed; here are{" "}
              <A href={blogHref("e-way-bill-household")}>the papers a household truck carries from Chandigarh</A>.
            </>,
            <>
              Moving your office from Chandigarh? Read{" "}
              <A href={blogHref("shifting-office-chandigarh")}>why the business needs a Punjab GST registration</A>{" "}
              before you book the move.
            </>,
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a local move. April, May, June and October are the busiest months for relocation in Mohali, so in those months 10 to 14 days ahead is safer.",
        },
      ],
    },
  ],

  servicesIntro:
    "All six services are available at any address in Mohali, on their own or combined in one booking.",

  faqTitle: "Questions about packers and movers in Mohali",
  faqs: [
    {
      q: "How much do packers and movers charge in Mohali?",
      a: "For a local move in Mohali, room or PG shifting costs about ₹1,800 to ₹5,000, a 1 BHK flat ₹4,000 to ₹10,000, a 2 BHK ₹7,000 to ₹16,000 and a 3 BHK ₹11,000 to ₹24,000. The exact price depends on volume, floor, lift access and distance, and Trans Cargo confirms it in a written quote.",
    },
    {
      q: "Which areas of Mohali do you cover?",
      a: "We cover all of Mohali: Phases 1 to 11, Sectors 66 to 91, Airport Road, Aerocity, IT City and the Industrial Area phases, along with nearby Kharar, Zirakpur and New Chandigarh.",
    },
    {
      q: "Do you handle society permissions and lift booking in Mohali?",
      a: "Yes. We coordinate with the society management for truck entry, lift access and floor protection. Societies usually want the request to come from the resident, so inform your society office one or two days before the move.",
    },
    {
      q: "How early should I book packers and movers in Mohali?",
      a: "Book 3 to 7 days ahead for a local move and about 2 weeks ahead for a long-distance one. April, May, June and October are peak months in Mohali, so booking 10 to 14 days ahead is safer then.",
    },
    {
      q: "Can you shift an office in Mohali over a weekend?",
      a: "Yes. Office moves in Mohali are planned after working hours or over a weekend, so the office is set up at the new address by the next working day. Local office shifting starts from about ₹8,000, depending on office size and equipment.",
    },
    {
      q: "Do you offer single-room or PG shifting in Mohali?",
      a: "Yes. Students and working professionals can book room shifting for a few pieces of furniture and cartons. It starts from about ₹1,800 for a local move, depending on volume and floor access.",
    },
    {
      q: "Can you move my car or bike from Mohali to another city?",
      a: "Yes. Car transport from Mohali to Delhi costs about ₹5,000 to ₹13,000 depending on the car, and bike transport to major cities about ₹2,500 to ₹6,500. Vehicles are inspected at pickup and covered by transit insurance.",
    },
    {
      q: "What does house shifting from Mohali to Chandigarh cost?",
      a: "It is charged as a local move: about ₹4,000 to ₹10,000 for a 1 BHK, ₹7,000 to ₹16,000 for a 2 BHK and ₹11,000 to ₹24,000 for a 3 BHK. Floors without a lift and the volume of furniture change the price more than the 10 km drive.",
    },
    {
      q: "What time can a truck use Mohali Airport Road?",
      a: "Heavy vehicles are not allowed on Airport Road (PR-7) from 8 am to 11 am and from 5 pm to 8 pm. Trucks can use it from 11 am to 5 pm and after 8 pm. Light pickups, which carry most room and 1 BHK moves, can usually run through the day.",
    },
    {
      q: "Do movers and packers in Mohali work on Sundays?",
      a: "Trans Cargo works on all seven days. Some Mohali societies do not allow goods movement on Sundays or after a fixed hour, so check with your society office before you choose the date.",
    },
  ],
};
