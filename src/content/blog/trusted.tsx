import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Delhi to Bihar case, goods held for ₹20,000 more and recovered from Gurugram: ThePrint (PTI), 1 August 2026,
 *   "Delhi: fake mover held, entire household consignment recovered".
 * - AIIMS doctor case, ₹15,000 quote, ₹12,000 advance, then a ₹42,420 bill, fake addresses, truck traced through
 *   CCTV: Medical Dialogues, 25 December 2020.
 * - 2016 Delhi Police case of a gang using a known firm's name, low rates, then goods held over inflated bills;
 *   NCDRC upholding compensation in Alok Chaturvedi v. Agarwal Packers and Movers (Chandigarh forum): Consumer Voice,
 *   "Packers and Movers are Service Providers: Some cases of Negligence".
 * - Search Taxpayer on gst.gov.in, usable without login, and the fields it shows (legal name, trade name, effective
 *   date of registration, constitution, principal place of business, status, date of cancellation): GST portal
 *   user manual, tutorial.gst.gov.in "Search Taxpayers using GSTIN/UIN".
 * - National Consumer Helpline 1915 and consumerhelpline.gov.in: consumerhelpline.gov.in "About this portal" and
 *   ThePrint (PTI) "National Consumer Helpline now accessible in 17 languages".
 * - 112 as the national emergency number: Emergency Response Support System, Ministry of Home Affairs.
 * - Local 2 BHK rate: PRICING in src/lib/site.ts. Head office in Manimajra: HEAD_OFFICE in site.ts.
 * - SERP check, "packers and movers scam India" / "trusted packers Chandigarh" (search tool is US-based): AssureShift
 *   "How to avoid fraud packers and movers", ShiftingWale "Beware of these packers and movers scams". Both list
 *   scam types, but neither walks through the GST portal step by step, says how to read a Google Business Profile's
 *   history, or uses reported Indian cases. This post does all three.
 */

export const trustedMovers: BlogContent = {
  slug: "trusted-packers-in-chandigarh-for-reliable-shifting-services-at-best-price",
  metaTitle: "Trusted Packers in Chandigarh: How to Spot a Moving Scam",
  metaDescription:
    "How moving scams in India work, red flags of a fake mover, and four checks before you book in Chandigarh: office, Google profile, GST number and quote.",
  h1: "Trusted packers in Chandigarh: how to tell a fair mover from a moving scam",
  lead: "A trustworthy mover in Chandigarh has an office you can visit, a GST registration you can look up yourself, and a written quote that says what the price covers. Most moving scams reported in India follow one pattern: a quote well below everyone else's, an advance, and then the goods held on the truck until more money is paid. The checks below take about ten minutes and catch most of them before you pay anything.",
  excerpt: "How moving scams in India work, the red flags to look for, and four checks that tell a genuine Chandigarh mover from a fake one.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/team.webp",
    alt: "The Trans Cargo moving crew in navy uniforms standing in front of their moving truck in Chandigarh",
  },

  sections: [
    {
      id: "how-scams-work",
      title: "How moving scams in India usually work",
      intro: "The cases that reach the police and consumer forums look alike. Three reported ones show the pattern.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Delhi to Bihar, 2026",
              text: "A firm picked up a Laxmi Nagar resident's goods in two lots in July, then demanded ₹20,000 more before delivery. He paid it. The goods still did not arrive until police traced the operator and recovered 15 cartons from Gurugram.",
            },
            {
              title: "Delhi to Varanasi, 2020",
              text: "A doctor found a mover online, was quoted ₹15,000 and paid ₹12,000 in advance. The goods missed their date, and then a bill for ₹42,420 arrived. The company's addresses turned out to be fake. Police found the truck from its number on a CCTV camera at his old house.",
            },
            {
              title: "A borrowed name, 2016",
              text: "Delhi Police broke up a gang that traded on the name of a well-known moving company, quoted low rates, and held goods until customers paid inflated bills.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              In each case the warning came early. The first price was attractive, the company could not be found
              at a real address, and the money was paid before anyone had checked. The low quote is the hook, so
              you need something to measure it against. Our rates for every home size are published on the page of{" "}
              <A href="/">a Chandigarh mover with a published rate card and a walk-in office</A>, and other genuine
              firms publish or will write theirs down too. A quote far below the rest needs an explanation.
            </>,
          ],
        },
      ],
    },
    {
      id: "red-flags",
      title: "Red flags before you book",
      blocks: [
        {
          kind: "table",
          caption: "Warning signs of a fake or unreliable mover",
          head: ["Red flag", "Why it matters", "What to do"],
          rows: [
            [
              "Price far below every other quote",
              "Real costs (truck, fuel, crew, cartons) are similar for every mover. A price well under them is made up later.",
              "Ask what the quote leaves out, in writing.",
            ],
            [
              "No written quote",
              "A price given only on a call cannot be held against anyone on delivery day.",
              "Do not book until you have it on paper or by email.",
            ],
            [
              "Only a mobile number, no address",
              "If the goods go missing, there is nowhere to go and nobody to name in a complaint.",
              "Ask for the office address and go there, or at least find it on the map.",
            ],
            [
              "Pressure to pay a large advance now",
              "Once most of the money is paid, you lose your hold over the job.",
              "Pay as little as possible to fix the date, and get a receipt.",
            ],
            [
              "A name almost the same as a famous firm",
              "Copying a known name is a common trick, as the 2016 Delhi case shows.",
              "Check the GST registration and match the legal name.",
            ],
            [
              "Reviews that are all five stars and all recent",
              "Real profiles collect reviews over years, including some complaints and replies.",
              "Read the oldest and the lowest reviews first.",
            ],
          ],
        },
        {
          kind: "checklist",
          title: "Red flags on moving day",
          items: [
            "New charges called tax, toll or labour that were not in the quote",
            "A driver or crew who will not share the truck number or their own phone number",
            "The truck stopping at a godown on the way for no stated reason",
            "Goods kept on the truck at the new address until you pay extra",
          ],
        },
      ],
    },
    {
      id: "checks",
      title: "Four checks that take ten minutes",
      intro: "None of these needs special access. Do them for every mover on your shortlist.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Find the office",
              text: "Ask for the full address and visit, or at least look it up on Google Maps and Street View. A genuine mover has a signboard, a desk and someone who answers questions. Ours is in Manimajra, and you are welcome to come in before you book.",
            },
            {
              title: "Read the Google Business Profile for history",
              text: "Scroll to the oldest reviews. A firm that has worked for years has reviews spread across those years, photos of its own trucks and crew, and replies from the owner to complaints. A profile with forty five-star reviews from the same month and no photos is a warning.",
            },
            {
              title: "Look up the GST number yourself",
              text: "On gst.gov.in, open Search Taxpayer and choose Search by GSTIN/UIN. You do not need to log in. Enter the number from the quote and the captcha. The result shows the legal name, trade name, registration date, status and principal place of business. Match them with the quote. A trade name that differs from the legal name is normal. A cancelled status, or an address in another state, needs an explanation.",
            },
            {
              title: "Get the quote and every receipt in writing",
              text: "The quote should carry the company name, address, phone number and GST number, and list what the price includes. Every payment gets a receipt. On loading day, write down the truck number and the driver's phone number before the truck leaves.",
            },
          ],
        },
      ],
    },
    {
      id: "fair-price",
      title: "What a fair price looks like",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A fair price falls in the same range as other written quotes for the same list of goods. Movers pay
              much the same for a truck, diesel, a crew and cartons, so honest quotes cluster together. Take a local
              2 BHK move: we publish ₹7,000 to ₹12,000. If one company quotes ₹3,500 for the same flat, the
              difference has to come from somewhere, usually from charges added on the day or from your goods
              being held.
            </>,
            <>
              The cheapest quote can still be a good one. Ask the company to show you, line by line, how it gets
              there. Our guide on <A href={blogHref("how-to-get-the-best-quote")}>what a complete moving quote should
              list</A> goes through each line and how to compare two quotes side by side.
            </>,
          ],
        },
      ],
    },
    {
      id: "if-it-goes-wrong",
      title: "If a mover holds your goods or demands more",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Do not hand over more cash on the spot",
              text: "Ask for the demand in writing, with the reason. A genuine extra (an item added on the day, for example) can be explained against the quote.",
            },
            {
              title: "Call the police",
              text: "Dial 112. In the 2020 and 2026 Delhi cases above, a police complaint is what got the goods back. Give the truck number, the phone numbers you have and the quote.",
            },
            {
              title: "Register a consumer complaint",
              text: "The National Consumer Helpline is on 1915 and at consumerhelpline.gov.in. Movers are service providers under consumer law, and a Chandigarh consumer forum has ordered a mover to pay for damaged and missing goods, a ruling the national commission upheld.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Damage is a different problem from fraud and has its own steps. If your goods arrive broken, read{" "}
              <A href={blogHref("how-to-file-a-claim")}>making a claim when goods arrive damaged</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about choosing a trusted mover in Chandigarh",
  faqs: [
    {
      q: "How can I check if a packers and movers company in Chandigarh is genuine?",
      a: "Visit or locate its office, read its Google Business Profile from the oldest reviews forward, look up its GST number on the official GST portal, and get a written quote on its letterhead. A genuine mover passes all four checks. A phone-only operator with no address, no history and no written quote should not get your goods.",
    },
    {
      q: "How do I verify a mover's GST number?",
      a: "Go to gst.gov.in, open Search Taxpayer and choose Search by GSTIN/UIN. No login is needed. Enter the number and the captcha. The page shows the legal and trade names, registration date, status and principal place of business. They should match the company name and address on the quote.",
    },
    {
      q: "Is a very cheap moving quote a red flag?",
      a: "Often, yes. Trucks, fuel, labour and packing material cost every mover about the same, so honest quotes for the same goods land close together. A quote far below the others usually leaves items out or adds charges later. Ask the company to explain the gap in writing before you book.",
    },
    {
      q: "What should I do if movers refuse to unload my goods unless I pay more?",
      a: "Do not pay extra cash on the spot. Ask for the demand in writing, then call 112 and give the truck number, phone numbers and your written quote. Register a complaint with the National Consumer Helpline on 1915 or at consumerhelpline.gov.in. Keep every receipt and message as evidence.",
    },
    {
      q: "How much advance should I pay a packers and movers company?",
      a: "As little as the mover will accept to hold your date, with a receipt for it. In reported scams, customers paid most of the bill before the goods were loaded and lost their hold over the job. Ask each mover for its payment terms in writing and compare them along with the price.",
    },
  ],
};
