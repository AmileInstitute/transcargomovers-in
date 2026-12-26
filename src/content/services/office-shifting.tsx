import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { ServiceContent } from "./types";

export const officeShifting: ServiceContent = {
  slug: "/office-shifting-services",
  metaTitle: "Office Shifting Services in Chandigarh | Trans Cargo",
  metaDescription:
    "Office shifting in Chandigarh with low downtime: workstations, IT and files packed, labelled, moved and set up again. Book a free site survey and quote.",
  h1: "Office shifting services in Chandigarh",
  lead: "Trans Cargo relocates offices, shops and showrooms in Chandigarh, Mohali and Panchkula. We survey your premises, pack and label every desk, computer and file, move it all in GPS-enabled vehicles and set the furniture up again, planned so your team loses as little working time as possible.",
  points: ["Site survey before the quote", "Anti-static packing for IT equipment", "Furniture dismantled and reassembled"],

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Office relocation in Chandigarh, planned around your working hours",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              An office move has a cost that a home move does not: every hour your team cannot work. So the job is less
              about lifting and more about planning. What moves first, what must be running on the first morning, and
              which carton belongs on which desk.
            </>,
            <>
              We move small startups, mid-sized corporate offices and large enterprises, as well as shops, showrooms
              and clinics; here is{" "}
              <A href={blogHref("shifting-shop-showroom")}>a night-move plan for a shop in a Chandigarh sector market</A>
              . If you need the move done after office hours or over a weekend, say so when you ask for the
              quote and we plan the crew and vehicles around it. Bigger offices can be shifted in phases, one
              department at a time.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What the service includes",
          items: [
            "A site survey and a written relocation plan",
            "Packing and labelling by department and desk",
            "Dismantling and reassembly of workstations, cabins and shelving",
            "Anti-static and foam packing for computers, servers and printers",
            "Sealed, labelled cartons for files and records",
            "Loading, transport in GPS-enabled vehicles and unloading to marked positions",
            "Transit insurance for the journey",
            "Storage for surplus furniture or old records, if you need it",
          ],
        },
      ],
    },
    {
      id: "process",
      nav: "Process",
      title: "Our office relocation process in seven steps",
      intro: "The same sequence is followed for a ten-desk office and a full corporate floor. Only the scale changes.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Site survey",
              text: "We visit your current office, list everything that is moving and note the access at both buildings: lift size, loading area, parking and the hours the building allows goods movement.",
            },
            {
              title: "Relocation plan",
              text: "You get a written plan with the packing schedule, vehicles, the order in which departments move and the delivery timeline. You name one person on your side as the point of contact, and so do we.",
            },
            {
              title: "Packing and labelling",
              text: "Every item is packed and labelled with its department and desk number, matched to the floor plan of the new office. Nothing is left for someone to identify later.",
            },
            {
              title: "Dismantling furniture",
              text: "Desks, cubicles, shelving and workstations are taken apart with the right tools. Fittings are bagged and labelled with the unit they belong to, so reassembly is quick and exact.",
            },
            {
              title: "IT equipment",
              text: "Computers, monitors, printers, servers and networking devices are packed in anti-static material and foam padding. Cables are bagged with the system they came from. Your IT team shuts the systems down and backs up data before we start.",
            },
            {
              title: "Loading and transport",
              text: "Packed items are loaded in order and secured so nothing moves in transit. The vehicles are GPS-enabled, and your coordinator can ask for a status update at any time.",
            },
            {
              title: "Delivery and setup",
              text: "At the new office each item goes to its marked position. We reassemble furniture, workstations and cubicles, and remove the used packing material, so your team can connect up and start working.",
            },
          ],
        },
      ],
    },
    {
      id: "what-we-move",
      nav: "What we move",
      title: "What we move and how each item is handled",
      blocks: [
        {
          kind: "table",
          caption: "Office items and how they are packed",
          head: ["Item", "How it is handled"],
          rows: [
            [
              "Workstations, desks and cubicles",
              "Dismantled, panels wrapped against scratches, fittings bagged and labelled per unit, then reassembled at the new office.",
            ],
            [
              "Chairs and conference tables",
              "Chairs are wrapped and stacked safely. Glass and polished table tops get foam and a rigid corrugated layer.",
            ],
            [
              "Computers and monitors",
              "Each system is packed in anti-static material with foam padding, and labelled with the desk it returns to. Cables and accessories stay with the system.",
            ],
            [
              "Servers and networking devices",
              "Packed individually with extra padding and loaded last, so they are first off the vehicle. Shut down and backed up by your IT team beforehand.",
            ],
            [
              "Printers and copiers",
              "Cartridges and trays secured, moving parts protected, and the body wrapped in foam and corrugated sheet.",
            ],
            [
              "Files and records",
              "Packed in order in sealed, numbered cartons, labelled by department so they return to the right cabinet.",
            ],
            [
              "Whiteboards, glass and display units",
              "Corners protected, surfaces covered, and carried and loaded on edge.",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Moving a lot of paperwork? Our guide on{" "}
              <A href={blogHref("how-to-pack-books")}>packing books, documents and important files</A> shows how to
              keep records in order through a move.
            </>,
          ],
        },
      ],
    },
    {
      id: "locations",
      nav: "By location",
      title: "Shifting an office in IT Park, a sector market or the Industrial Area",
      intro: "The building decides how the day is planned. These are the differences we check for at the survey.",
      blocks: [
        {
          kind: "table",
          caption: "How the location changes an office move in Chandigarh",
          head: ["Location", "What to arrange", "When we usually work"],
          rows: [
            ["Chandigarh IT Park", "Written permission from the building, a freight lift slot and a list of the crew for the gate.", "Friday evening to Sunday."],
            ["Offices in Sectors 17, 22, 34 and 35", "A place for the vehicle to stand, and stairs or a small lift to the upper floors.", "After business hours."],
            ["Shops and showrooms in sector markets", "The hours the market allows loading, and a carton order that matches your shelves.", "After closing, ready before opening."],
            ["Industrial Area Phase 1 and 2", "Gate access and a list of what is furniture, stock or equipment.", "After the shift, or on the weekly off."],
            ["Mohali and Panchkula offices", "GST registration in the new state, if you are leaving Chandigarh.", "Weekend, so staff start on Monday."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Heavy trucks are not allowed on Chandigarh sector roads from 6 am to 11 pm. Office moves inside the city are
              therefore done in lighter vehicles or at night; see the{" "}
              <A href={blogHref("truck-no-entry-timings")}>truck timings for each part of the tricity</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "downtime",
      nav: "Downtime",
      title: "Four ways we keep office downtime low",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Move outside working hours",
              text: (
                <>
                  An evening or weekend move means your team leaves one office on Friday and walks into the other on
                  Monday. Ask for this at the quote stage, and see{" "}
                  <A href={blogHref("weekend-office-move")}>an hour-by-hour weekend plan for an IT Park office</A>.
                </>
              ),
            },
            {
              title: "Shift in phases",
              text: "Large offices do not have to move in one go. Departments can move one after another, so part of the business is always working.",
            },
            {
              title: "Label down to the desk",
              text: "Because each carton carries a desk number, it is delivered to that desk. Nobody spends the first morning hunting for a keyboard.",
            },
            {
              title: "Decide what must work first",
              text: "Tell us which systems and teams have to be live on day one. Those items are loaded last and set up first.",
            },
          ],
        },
        {
          kind: "note",
          title: "What stays with your IT team",
          body: "We pack, move and place the hardware. Network cabling, server configuration and software setup at the new office are done by your IT team or vendor, so line them up for the delivery day.",
        },
      ],
    },
    {
      id: "cost",
      nav: "Cost",
      title: "Office shifting charges in Chandigarh",
      intro:
        "Office moves are quoted after a survey, because two offices with the same headcount can differ a lot in furniture, equipment and access.",
      blocks: [
        {
          kind: "price",
          caption: "Office shifting charges from Chandigarh",
          labelHeading: "Type of move",
          rows: [
            { label: "Office shifting, local to intercity", price: "₹12,000 – ₹42,000", note: "By number of desks, IT equipment and distance" },
            { label: "Small office within Mohali", price: "From ₹8,000", note: "A few workstations, local" },
          ],
          footnote: "Indicative 2026 prices. Larger offices are quoted after a site visit.",
        },
        {
          kind: "table",
          caption: "Cost factors for office shifting",
          head: ["Factor", "How it affects the price"],
          rows: [
            ["Volume of furniture and equipment", "Sets the number of vehicles, cartons and crew needed. This is the biggest factor."],
            ["IT hardware", "Servers, many monitors and copiers need more packing material and more handling time."],
            ["Dismantling and reassembly", "Modular workstations and cubicles take longer than free-standing desks."],
            ["Access at both buildings", "Upper floors, small lifts or a long carry from the loading area add labour."],
            ["Distance", "A move within the tricity costs less than one to another city."],
            ["Timing", "Night, weekend or phased moves may need extra crew or more than one trip."],
            ["Storage", "Charged separately if furniture or records are kept in our warehouse."],
          ],
          footnote: "You get one written quote covering all of these before you confirm the move.",
        },
        {
          kind: "text",
          body: [
            <>
              To compare quotes fairly, make sure each mover has seen the same list of items. Our guide on{" "}
              <A href={blogHref("how-to-get-the-best-quote")}>getting the best quote from packers and movers</A>{" "}
              explains what to ask. When you are ready, <A href="/request-quote">request a survey and quote</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "checklist",
      nav: "Checklist",
      title: "Office relocation checklist for your team",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Name one move coordinator who can take decisions on the day.",
            "Share the floor plan of the new office with desk numbers marked.",
            "Ask IT to back up data and shut down servers before packing starts.",
            "Inform building management at both addresses and confirm lift, parking and permitted hours.",
            "Ask employees to clear their desks and take laptops and personal items home.",
            "Archive or shred old records instead of paying to move them.",
            "Keep cheque books, stamps, cash and drives with sensitive data with a responsible staff member.",
            <>
              Update your address with the bank, GST, vendors and your Google Business Profile. Leaving Chandigarh for
              Mohali or Panchkula?{" "}
              <A href={blogHref("shifting-office-chandigarh")}>
                Your GST needs a new registration, not an address change
              </A>
              .
            </>,
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If the new office will not be ready on time, furniture and records can wait in our{" "}
              <A href="/warehousing-services">storage facility in Chandigarh</A>. Moving your home along with your
              job? See <A href="/household-shifting-services">household shifting</A>.
            </>,
          ],
        },
      ],
    },
  ],

  cities: {
    title: "Office and commercial shifting across the region",
    intro:
      "We relocate offices within Chandigarh and to the business and industrial hubs around it, including Mohali's IT corridor and the Baddi industrial belt.",
    slugs: [
      "/mohali",
      "/panchkula",
      "/zirakpur",
      "/new-chandigarh",
      "/dera-bassi",
      "/baddi",
      "/solan",
      "/patiala",
      "/ambala-cantt",
    ],
  },

  faqTitle: "Questions about office shifting in Chandigarh",
  faqs: [
    {
      q: "How much does office shifting cost in Chandigarh?",
      a: "Office shifting costs about ₹12,000 to ₹42,000, from a small local office to an intercity move, and larger offices are quoted after a site survey. The price depends on the volume of furniture and equipment, the amount of IT hardware, dismantling and reassembly work, floor and lift access at both buildings, distance and timing. You receive one written quote covering everything before you confirm.",
    },
    {
      q: "How long does an office move take?",
      a: "A small office is usually packed, moved and set up within a day. Larger offices are planned over a weekend or shifted in phases across several days. The timeline is fixed in the relocation plan before the move starts.",
    },
    {
      q: "Can you move our office at night or on a weekend?",
      a: "Yes. Trans Cargo works 24/7, so the move can be scheduled after office hours or over a weekend to avoid losing working days. Tell us when you ask for the quote, so the crew and vehicles are planned for that slot.",
    },
    {
      q: "How do you protect computers and servers?",
      a: "Computers, monitors, servers and networking devices are packed in anti-static material with foam padding, and each one is labelled with the desk or rack it returns to. Cables stay with their system. Your IT team should back up data and shut the systems down before packing.",
    },
    {
      q: "Do you dismantle and reassemble office furniture?",
      a: "Yes. Desks, cubicles, workstations and shelving are dismantled with the right tools, their fittings are bagged and labelled, and they are reassembled at the new office according to your floor plan.",
    },
    {
      q: "Will you set up our network and computers at the new office?",
      a: "We pack, move and place all hardware at the marked desks. Network cabling, server configuration and software setup are handled by your own IT team or vendor, so it is best to have them present on the delivery day.",
    },
    {
      q: "Are office goods insured during the move?",
      a: "Yes. Transit insurance is available for office moves and covers loss or damage during transportation. Give us the value of high-cost equipment at the quote stage so that it is declared correctly.",
    },
    {
      q: "Can you store office furniture or files for some time?",
      a: "Yes. Surplus furniture, equipment and records can be kept in our storage facility in Chandigarh, which has 24/7 surveillance, and delivered to your office when you need them.",
    },
  ],
};
