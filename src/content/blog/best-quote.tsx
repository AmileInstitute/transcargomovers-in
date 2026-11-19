import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Free survey and written quote, no obligation; photos or a short video help a quote; a call is usually enough
 *   for a few items or a car or bike on its own; AC, geyser and wall TV work priced at quote stage; transit
 *   insurance offered: src/app/request-quote/page.tsx, src/content/services/household-shifting.tsx, src/lib/site.ts.
 * - Line items to check (stairs, refitting, insurance, GST): the cost guide's "What the price includes" table.
 * - Live version of this post (transcargomovers.in, checked 2026-11-13): used for intent only. Its advice on
 *   deposits, video surveys and IBA approval is not repeated here (not confirmed for Trans Cargo).
 * - SERP check, "how to compare packers and movers quotes" (search tool is US-based): NoBroker "Packers and movers
 *   quote" guide, Porter "Packers and movers cost estimate in India", ShiftingWale "quotation kaise compare kare".
 *   They give price ranges and say "compare several quotes", but none offers a side-by-side template, explains
 *   survey versus phone estimates, lists questions to ask, or shows how to negotiate on scope. This post does.
 */

export const bestQuote: BlogContent = {
  slug: "how-to-get-the-best-quote-from-packers-and-movers-near-you",
  metaTitle: "How to Get and Compare Packers and Movers Quotes",
  metaDescription:
    "Survey or phone estimate, what a complete moving quote lists, a side-by-side comparison template, questions to ask, fair negotiation and warning signs.",
  h1: "How to get the best quote from packers and movers near you",
  lead: "Get three quotes, each based on a survey of your home and the same list of goods, and compare them line by line with the template below. The best quote is the one that prices everything you are moving, in writing, at a fair rate, and it is not always the lowest total. Negotiate on scope and dates, and leave packing quality and insurance alone.",
  excerpt: "Survey versus phone estimates, what a full quote lists, a comparison template, and how to negotiate a moving price fairly.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/quote-mover-boxes.webp",
    alt: "Trans Cargo mover carrying cartons up the ramp into a moving truck",
  },

  sections: [
    {
      id: "survey-or-phone",
      title: "Survey or phone estimate: which price to trust",
      intro: "Ask each mover how it worked out its number. A price based on a guess about your goods tends to change on moving day.",
      blocks: [
        {
          kind: "table",
          caption: "Ways to get a moving quote",
          head: ["Method", "How accurate", "Good for"],
          rows: [
            ["Phone call", "Rough. Depends on how well you describe the goods.", "A few items, a single room, or a car or bike on its own"],
            ["Photos or a short video of each room", "Better. The mover sees the furniture and the clutter.", "Small flats where the survey cannot be arranged quickly"],
            ["Home survey", "The most reliable. Someone sees every room, the stairs and the parking.", "Any full house or office move"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For a full home, insist on the survey and ask for the quote in writing afterwards. Show the surveyor
              everything, including the loft, the balcony storage and the things you are still unsure about. A
              surveyor who sees a second fridge on the balcony prices it in; one who does not leaves it for an
              argument on the day. We do the survey and the quote free, and you can{" "}
              <A href="/request-quote">book a free home survey and itemised quote</A> with no obligation to book the
              move.
            </>,
          ],
        },
      ],
    },
    {
      id: "complete-quote",
      title: "What a complete moving quote lists",
      intro: "Hold every quote up against this list. Whatever is missing will either be added later or not done.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Company name, office address, phone number and GST number",
            "Both addresses, with the floor and whether there is a lift",
            "The moving date, and the delivery date for a long-distance move",
            "The list of goods, or a volume figure, the price is based on",
            "Vehicle size, and whether it carries only your goods",
            "Number of packers and whether the same team unloads",
            "Packing material for fragile items, TVs and mattresses",
            "Dismantling and refitting of beds and wardrobes",
            "AC, geyser and wall TV removal and fitting, each as its own line",
            "Any charge for stairs, and how it is worked out",
            "Transit insurance: what it covers and how a claim is made",
            "Whether GST is included in the total or added on top",
            "When payment is due, and how long the quote is valid",
            "What happens to the price if items are added or the date moves",
          ],
        },
      ],
    },
    {
      id: "compare",
      title: "A template for comparing quotes side by side",
      intro: "Copy this into a notebook or a spreadsheet and fill one column per mover. Totals are only comparable once the rows match.",
      blocks: [
        {
          kind: "table",
          caption: "Moving quote comparison template",
          head: ["Line in the quote", "What to note", "Mover A", "Mover B", "Mover C"],
          rows: [
            ["How the price was made", "Survey, photos or phone", "", "", ""],
            ["Goods covered", "Matches your list? Anything missing?", "", "", ""],
            ["Vehicle and crew", "Truck size, number of packers", "", "", ""],
            ["Packing", "Material for fragile items listed?", "", "", ""],
            ["Furniture and appliances", "Dismantling, refitting, AC and geyser", "", "", ""],
            ["Stairs and access", "Charge per floor, if any", "", "", ""],
            ["Insurance", "Included, optional or not offered", "", "", ""],
            ["GST", "Included or extra", "", "", ""],
            ["Dates", "Moving date and delivery date written?", "", "", ""],
            ["Total as quoted", "The figure on the paper", "", "", ""],
            ["Total like for like", "After adding back anything left out", "", "", ""],
          ],
          footnote: "Use the same list of goods for every mover. A quote for less stuff is always cheaper and tells you nothing.",
        },
        {
          kind: "text",
          body: [
            <>
              Compare on the last row. If Mover A leaves out refitting and insurance, ask it to price them, or add
              Mover B&apos;s figure for those lines, before you compare totals. To check whether the totals
              themselves are reasonable, set them against{" "}
              <A href={blogHref("what-does-it-actually-cost")}>typical tricity shifting rates by home size</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "questions",
      title: "Questions to ask before you accept a quote",
      blocks: [
        {
          kind: "checklist",
          items: [
            "If the goods do not fit the truck, who pays for the extra space?",
            "Who exactly arrives on the day, and who is in charge?",
            "Is the delivery date in the quote, and what happens if it slips?",
            "Which charges could appear on the day that are not on this paper?",
            "Does insurance cover the declared value of my costliest items?",
            "How is a damage claim made, and how long does it take?",
            "Can I pack some things myself, and will the price change if I do?",
            "What happens if I move the date by a few days?",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Write the answers on the quote itself or ask for them by message, so there is a record if anything is
              disputed later.
            </>,
          ],
        },
      ],
    },
    {
      id: "negotiate",
      title: "How to negotiate a fair price",
      intro: "A mover can only lower a price safely by doing less work or by moving you to a quieter day, so those are the two things to ask for.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Show a like-for-like quote",
              text: "If another mover quotes less for the same list and the same lines, show it. A matching scope is the fairest reason to ask for a better price.",
            },
            {
              title: "Offer a flexible date",
              text: "Mid-month weekdays are quieter than month-ends and weekends. Moving by a few days can bring the price down without changing the service.",
            },
            {
              title: "Take work off the list",
              text: "Pack clothes, books and linen yourself, sell the furniture you were unsure about, and ask for those savings to show in the revised quote.",
            },
            {
              title: "Ask for a line to go, not a percentage off",
              text: "A percentage off a lump sum can come back as a charge on the day. Removing a line you do not need is a saving you can see.",
            },
            {
              title: "Leave packing and insurance alone",
              text: "Thinner packing for glass and the TV, or a move without insurance, leaves you paying for any breakage yourself.",
            },
          ],
        },
      ],
    },
    {
      id: "warning-signs",
      title: "Warning signs in the quote itself",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "One number and nothing else",
              text: "A lump sum with no lines cannot be compared or checked, and anything can be called extra later.",
            },
            {
              title: "No list of goods",
              text: "If the quote does not say what it is for, the mover can say on the day that your goods were more than quoted.",
            },
            {
              title: "\"Extra as applicable\"",
              text: "Open lines for labour, tolls or handling with no amounts are blank cheques. Ask for a figure or a cap.",
            },
            {
              title: "Insurance with no detail",
              text: "A line that says insured but gives no cover, value or claim process gives you nothing to rely on.",
            },
            {
              title: "Valid only today",
              text: "A quote that must be accepted within the hour is designed to stop you comparing.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              These are signs in the paper. Signs in the company, such as no office or a demand for a large advance,
              are covered in our guide to the{" "}
              <A href={blogHref("trusted-packers")}>red flags of a fake or fly-by-night mover</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about getting moving quotes",
  faqs: [
    {
      q: "How many quotes should I get from packers and movers?",
      a: "Three is usually enough. Fewer gives you nothing to compare, and more takes days of surveys without changing much. Give all three movers the same list of goods and ask each for an itemised written quote, so the totals can be compared line by line.",
    },
    {
      q: "Is a phone quote from packers and movers reliable?",
      a: "For a few items, a single room, or a car or bike on its own, a phone quote is usually fine. For a full house or office, it is only a rough guide. A home survey shows the real volume, the stairs and the parking, which keeps the final bill close to the quote.",
    },
    {
      q: "What should a packers and movers quote include?",
      a: "The company's name, address and GST number, both addresses with floors, the moving and delivery dates, the list of goods, truck size and crew, packing material, dismantling and refitting, appliance work, stair charges, insurance, whether GST is included, payment terms and how long the quote is valid.",
    },
    {
      q: "Can I negotiate with packers and movers?",
      a: "Yes, and it works best on scope and timing. Show a like-for-like quote, offer a mid-month weekday, pack easy items yourself and remove items you do not need. Avoid deals that cut packing for fragile goods or drop insurance, because that saving disappears with the first breakage.",
    },
    {
      q: "How do I compare two moving quotes fairly?",
      a: "Put them side by side line by line. Check that both cover the same goods, then add back anything one quote leaves out, such as refitting, stairs, insurance or GST. Compare the totals only after that. The lower figure on paper is often the higher one once the gaps are filled.",
    },
  ],
};
