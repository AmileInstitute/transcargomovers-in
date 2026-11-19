import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Booking 3 to 7 days ahead locally and about 2 weeks for long distance, free survey and written quote, items that
 *   cannot go in the truck: src/lib/site.ts FAQS and src/content/services/household-shifting.tsx.
 * - Chandigarh electricity: Chandigarh Power Distribution Ltd (CPDL) took over the UT electricity wing on
 *   1 February 2025 under the Chandigarh Electricity Reforms Transfer Scheme, 2025 (The Tribune, "Chandigarh power
 *   supply goes into private hands", February 2025). Panchkula is supplied by UHBVN (UHBVN Panchkula circle;
 *   The Tribune, "Panchkula Sector 10 gets alternative power grid"). Mohali, Zirakpur and Kharar: PSPCL (Punjab).
 * - LPG transfer: IOCL Citizen's Charter for LPG (iocl.com, 2026). Same distributor area: address update. Different
 *   distributor: surrender the cylinder and regulator, get a Transfer Termination Voucher, register with the new one.
 * - Aadhaar: free online document update on myAadhaar extended to 14 June 2027 (Outlook Money and Business Today,
 *   November 2026, citing a UIDAI office memorandum of 13 May 2026).
 * - Vehicle registration: Motor Vehicles Act 1988, section 49 (report a change of address within 30 days) and
 *   section 47 (a vehicle kept in another state for more than 12 months needs a new registration mark).
 *   Chandigarh is a Union Territory, so Mohali (Punjab) and Panchkula (Haryana) count as other states.
 * - Tenant verification: UT Administration order requiring landlords to give tenant details to the police
 *   (The Tribune, "Provide domestic help, tenant info to police"; "16 arrested for not getting tenant verification done").
 * - SERP check, "things to do before hiring packers and movers" (search tool is US-based): Agarwal Packers
 *   "Top 10 things to know before hiring", ServicesUtra, BoxnMove. All ten-point lists are about vetting the mover.
 *   None covers the customer's own preparation: inventory, measuring furniture against doors and lifts, society
 *   rules, utility and ID address changes, or interstate vehicle registration inside the tricity. This post does.
 */

export const beforeHiring: BlogContent = {
  slug: "top-10-things-to-do-before-hiring-packers-and-movers-in-chandigarh",
  metaTitle: "10 Things to Do Before Hiring Packers in Chandigarh",
  metaDescription:
    "Ten steps to finish before you call movers in Chandigarh: inventory, measurements, society lift rules, and electricity, LPG, Aadhaar and vehicle changes.",
  h1: "10 things to do before hiring packers and movers in Chandigarh",
  lead: "Before you call any mover, fix your dates, cut what you will not take, list and measure what is left, and check the moving rules at both buildings. Then start the address changes for electricity, gas, Aadhaar, bank and vehicle papers, and set aside the documents and valuables that will travel with you. With those ten steps done, the quote you get is accurate and moving day has fewer surprises.",
  excerpt: "The ten things to sort out yourself before calling movers in Chandigarh, from measuring the sofa to transferring the gas connection.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/survey.webp",
    alt: "Trans Cargo moving consultant planning a move with a homeowner in her living room",
  },

  sections: [
    {
      id: "ten-steps",
      title: "The ten steps, in the order to do them",
      intro: (
        <>
          A mover can only price what it is told about. Each step below either makes the quote more accurate or
          removes a delay on the day. When the first five are done, you have what you need to{" "}
          <A href="/request-quote">send your list for a free written moving quote</A>.
        </>
      ),
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Fix the dates, with a spare day",
              text: "Note when your rent agreement ends and when the new place is free. Book 3 to 7 days ahead for a local move and about two weeks ahead for a long-distance one. Keep a day in hand between leaving and handing over keys, in case the lift or the weather holds things up.",
            },
            {
              title: "Decide what is not coming",
              text: "Go room by room and mark what you will sell, give away or throw out. Do it before the survey, because the quote is based on what the surveyor sees. Every wardrobe left behind is one the crew does not dismantle, carry or load.",
            },
            {
              title: "Make a room-by-room list",
              text: "Write down every large item: beds, wardrobes, sofas, dining table, fridge, washing machine, ACs and TVs. Add a rough count of cartons per room. Mark anything fragile or costly, such as a glass-top table, artwork or a large TV without its box.",
            },
            {
              title: "Measure the big pieces and the new doors",
              text: "A sofa that came in through a wide gate may not turn into a narrow staircase. Measure your largest items against the doors, stairwell and lift at the new address (see the table below), so the crew knows in advance what must be taken apart.",
            },
            {
              title: "Ask both buildings about moving rules",
              text: "Many tricity societies fix moving hours, want notice to reserve the lift, and ask for a gate pass before goods leave. Ask the maintenance office at both ends what they need, and whether a truck can park near the tower.",
            },
            {
              title: "Start the utility changes",
              text: "Ask for a final meter reading and bill at the old address, and a connection or name change at the new one. Ask your internet provider whether it serves the new address, and book the shift for the day you arrive. The table below lists who supplies electricity in each part of the tricity and how the gas transfer works.",
            },
            {
              title: "Update Aadhaar, bank and vehicle records",
              text: "Change your Aadhaar address on myAadhaar, then update the bank, which may ask for proof of the new address. Report the new address for your vehicle registration within 30 days. A move from Chandigarh to Mohali or Panchkula counts as a move to another state for vehicle rules.",
            },
            {
              title: "Collect school and work papers",
              text: "Ask the school for a transfer certificate and your child's records well before the last day. If your employer pays for the move, find out which bills and receipts it needs, so you can ask the mover for them at the quote stage.",
            },
            {
              title: "Set aside what travels with you",
              text: "Cash, jewellery, passports, property papers, certificates, medicines, laptops and chargers go in your own bag or car, packed before the crew arrives so nothing goes into a carton by mistake.",
            },
            {
              title: "Photograph valuables and existing damage",
              text: "Take photos of the TV, appliances and good furniture, including any scratches already there, and note serial numbers. If something is damaged in transit, these photos show what it looked like before.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Once your own side is ready, the next job is choosing the company. Our guide on{" "}
              <A href={blogHref("trusted-packers")}>checking that a moving company is genuine</A> covers the office,
              GST and review checks.
            </>,
          ],
        },
      ],
    },
    {
      id: "address-changes",
      title: "Address and utility changes in the Chandigarh tricity",
      intro: "The tricity is three administrations, so the right office depends on which side of the border your new home is on.",
      blocks: [
        {
          kind: "table",
          caption: "Who to contact when you move within or out of the tricity",
          head: ["What", "Who handles it", "What to do"],
          rows: [
            ["Electricity in Chandigarh", "Chandigarh Power Distribution Ltd (CPDL), which took over from the UT electricity department in February 2025", "Final reading at the old address, name change or new connection at the new one."],
            ["Electricity in Mohali, Zirakpur, Kharar", "PSPCL (Punjab)", "The same, at the local PSPCL office or online."],
            ["Electricity in Panchkula", "UHBVN (Haryana)", "The same, at the Panchkula circle offices or online."],
            ["LPG", "Your gas distributor", "Same distributor area: update the address. Different area or city: surrender the cylinder and regulator, take a Transfer Termination Voucher, and register with a distributor near the new home."],
            ["Aadhaar", "UIDAI, through myAadhaar", "Online document update is free until 14 June 2027."],
            ["Vehicle registration", "Your RTO or registering authority", "Report the new address within 30 days. A car or bike kept in another state for over 12 months needs new registration there."],
            ["Tenant verification", "The landlord, with the local police station", "In Chandigarh, landlords must give tenant details to the police. Have your ID ready."],
          ],
          footnote: "Rules and fees change. Check with each office before you go.",
        },
      ],
    },
    {
      id: "measure",
      title: "What to measure, and against what",
      intro: "Measuring takes ten minutes. Finding out on moving day that a wardrobe will not turn on a landing can cost an hour of dismantling.",
      blocks: [
        {
          kind: "table",
          caption: "Measurements to take before the survey",
          head: ["Item", "Measure", "Compare with"],
          rows: [
            ["Sofa or sofa-cum-bed", "Length, depth and height", "Main door width, and the staircase turn or lift cabin depth"],
            ["Double-door fridge", "Width and height", "Lift door width and kitchen door"],
            ["Wardrobe and king-size bed", "Largest panel after dismantling", "Lift cabin height and stairwell"],
            ["Dining table top", "Length and width", "Doorways and the lift, with the top on its edge"],
            ["Washing machine", "Width and depth", "The space where it will stand at the new home"],
          ],
        },
      ],
    },
    {
      id: "carry",
      title: "What stays with you on moving day",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Cash, jewellery and cheque books",
            "Passports, Aadhaar, PAN and property or rent papers",
            "Children's school records and the transfer certificate",
            "Medicines for at least a week",
            "Laptops, hard drives and phone chargers",
            "One change of clothes per person and basic toiletries",
            "The written quote and every receipt from the mover",
            "Keys to both homes and the society gate pass",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Filled LPG cylinders, fuel, paint and other flammable items cannot go in the truck, so use them up or
              hand them over before the day. For the files and books that do go on the truck, read about{" "}
              <A href={blogHref("how-to-pack-books,-documents")}>packing certificates, files and books safely</A>.
              Moving between Chandigarh, Mohali and Panchkula? These are the{" "}
              <A href={blogHref("e-way-bill-household")}>documents that travel with the truck across the tricity</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about getting ready to hire movers",
  faqs: [
    {
      q: "What should I do before hiring packers and movers in Chandigarh?",
      a: "Fix your dates, remove what you will not take, make a room-by-room list and measure the large items against the new doors and lift. Ask both buildings about moving rules, start the electricity, gas and address changes, and set aside documents and valuables. Then ask movers for a survey and written quote.",
    },
    {
      q: "Do I need to change my vehicle registration when moving from Chandigarh to Mohali?",
      a: "Chandigarh is a Union Territory and Mohali is in Punjab, so it counts as moving to another state. Under the Motor Vehicles Act you must report a change of address within 30 days, and a vehicle kept in another state for more than 12 months needs a new registration there.",
    },
    {
      q: "How do I transfer my LPG connection when I move?",
      a: "If the new home is in the same distributor's area, ask the distributor to update your address. If it is in another area or city, surrender the cylinder and regulator, collect a Transfer Termination Voucher, and take it with proof of the new address to a distributor near your new home.",
    },
    {
      q: "Can I update my Aadhaar address online after shifting?",
      a: "Yes. Log in to myAadhaar and upload a proof of address in your name that UIDAI accepts, such as a recent utility bill for the new home. UIDAI has kept online document updates free until 14 June 2027. Update your bank records after the Aadhaar change goes through.",
    },
    {
      q: "Why should I make an inventory before calling movers?",
      a: "Movers price a move by volume, so the list decides the truck size, the crew and the packing material. Items that were not on the list take space and time on the day and raise the bill. A written list also helps you check at delivery that everything has arrived.",
    },
  ],
};
