import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Live version of this post (transcargomovers.in): intent (professionals relocating to Baddi; plan around the joining
 *   date, decide what to bring, protect documents and electronics, allow settling-in time). Prose not reused.
 * - Baddi: about 426 m, about 40 km from Chandigarh via Pinjore on NH-105; pharma plants (Cipla, Dr Reddy's, Torrent,
 *   Glenmark, Abbott); Baddi Municipal Corporation notified 25 Feb 2026, merging 18 panchayats (Jharmajri, Malpur,
 *   Sandholi, Bhatoli Kalan, Kotla among them); HIMUDA Mandhala township from 2012; Housing Board colonies; company-paid
 *   moves and team moves handled (all as cited on /baddi, sources The Tribune and Wikipedia).
 * - Climate: IMD normals 1991-2020, Chandigarh station (May max 38.6°C, Jun 37.7°C; Jan min 7.2°C; Jul and Aug over
 *   270 mm), as on /baddi.
 * - Himachal entry tax for 2026-27: passenger vehicles registered outside Himachal (up to 12 seats) pay ₹100 a day
 *   after the state cut the planned ₹170; Himachal-registered vehicles exempt (Construction World and Lokmat Times,
 *   Mar-Apr 2026). Confirm current rates and passes with the HP State Taxes and Excise Department.
 * - Motor Vehicles Act 1988, s.47: new registration after twelve months in another state (see the Dera Bassi bike post).
 * - SERP check (US-based search tool), "relocating to Baddi for job pharma employees guide living": results are job
 *   listings (Sun Pharma, Dr Reddy's, PharmaTutor) and one unverified cost-of-living page. No result explains a
 *   company-paid move or the first month in Baddi; this post covers HR paperwork, housing areas, what to bring and a
 *   week-by-week first month.
 */

export const baddiGuide: BlogContent = {
  slug: "relocating-to-baddi-with-transcargo-packers-and-movers-baddi",
  metaTitle: "Relocating to Baddi for a Job: HR Paperwork and First Month",
  metaDescription:
    "Joining a pharma or factory job in Baddi? What to ask HR about a company-paid move, papers to keep, where staff live, what to bring and your first month.",
  h1: "Relocating to Baddi for a job: the company-paid move and your first month",
  lead: "Before you book movers for a job in Baddi, ask HR four things: how much of the move the company pays, how many quotes it wants, whether it pays the mover directly or reimburses you, and which documents the claim needs. Collect those documents on the day, not afterwards. Then plan the first month around the joining date, the summer heat and the slow evening traffic on NH-105.",
  excerpt:
    "What to ask HR about a company-paid move to Baddi, the papers to collect, where plant staff live, what to bring and a week-by-week first month.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/survey.webp",
    alt: "Trans Cargo moving consultant planning a move with a homeowner in her living room",
  },

  sections: [
    {
      id: "hr",
      title: "Settle the move with HR before you call a mover",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Most people who move to Baddi do it for a job at one of the pharma or manufacturing plants in the
              Baddi-Barotiwala-Nalagarh belt, and many of those moves are paid for by the employer. A company-paid
              move goes smoothly when you know the rules before the survey, because the quote and the bill then come
              out in the form the claim needs. When you have the answers, take them to our team for{" "}
              <A href="/baddi">employer-sponsored household moves to Baddi plants</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Questions for HR",
          items: [
            "What is my relocation entitlement: a fixed amount, a vehicle size, or actual cost?",
            "How many quotes do you need, and do you choose the mover or do I?",
            "Will the company pay the mover directly, or do I pay and claim it back?",
            "What must the invoice show: the company name, my employee number, a tax number, an itemised breakdown?",
            "Is a car or a bike covered, and is transit insurance covered?",
            "Is storage or a company guest house covered if my flat is not ready?",
            "What is the deadline for submitting the claim after joining?",
            "How will the reimbursement be treated for tax on my salary slip?",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If several of you are joining the same plant from different cities, ask HR whether the moves will be
              booked together. Each household still gets its own pickup, delivery address and date, but one survey
              plan and one point of contact make the paperwork simpler for the company and for you. Share the
              number of employees, their cities and their joining dates at the start.
            </>,
          ],
        },
      ],
    },
    {
      id: "paperwork",
      title: "Documents to collect during the move",
      intro: "Keep one folder, paper or on your phone, for everything below. A missing page is the usual reason a claim comes back.",
      blocks: [
        {
          kind: "table",
          caption: "Paperwork for a company-paid move to Baddi",
          head: ["Document", "When you get it", "Why HR wants it"],
          rows: [
            ["Written quotes", "After the survey", "Shows the company compared prices before approving one."],
            ["Approved quote or purchase order", "Before booking", "Confirms the amount the company agreed to pay."],
            ["Inventory list", "On loading day", "Lists what was moved, item by item."],
            ["Consignment note or lorry receipt", "When the truck leaves", "Proves the goods were dispatched from the old address."],
            ["Transit insurance papers", "On loading day", "Needed if anything has to be claimed for damage."],
            ["Delivery receipt", "At unloading", "Proves arrival at the Baddi address, with any damage noted."],
            ["Final invoice and payment proof", "After delivery", "The core of the reimbursement claim."],
          ],
          footnote: "Requirements differ between companies. Match this list against your HR policy, and tell the mover at the quote stage what the invoice must include.",
        },
      ],
    },
    {
      id: "housing",
      title: "Where staff live in Baddi",
      intro: "Since February 2026 Baddi has been a Municipal Corporation that takes in 18 former panchayats, so the town now stretches well beyond its old market.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Baddi town",
              text: "Rented flats and houses close to the market and the industrial area. Convenient for a first posting.",
            },
            {
              title: "Mandhala",
              text: "HIMUDA's planned township, begun in 2012, with plotted family homes. Suits families staying several years.",
            },
            {
              title: "Barotiwala and the merged villages",
              text: "Barotiwala, Jharmajri, Malpur, Sandholi, Bhatoli Kalan and Kotla sit near the plants, and many workers rent rooms there.",
            },
            {
              title: "Housing Board colonies",
              text: "Government-built colonies with family homes and better road access.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If your plant is towards Nalagarh, the house hunt changes, because the road between the two towns is
              the slowest part of the belt. See{" "}
              <A href={blogHref("packers-and-movers-in-nalagarh")}>
                choosing a house and a commute at the Nalagarh end of the belt
              </A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "bring",
      title: "What to bring to Baddi",
      intro: "Baddi is at about 426 m, so it has the weather of the plains, not the hills above it.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Cooling. May and June average close to 39°C by day. Bring the AC or cooler, or budget to buy one in the first weeks.",
            "Winter bedding and a heater. January nights fall to around 7°C.",
            "A full set of kitchen basics, if you will cook after long shifts. The first week is busy.",
            "Original certificates, joining papers and previous payslips, in your own bag for HR on day one.",
            "Curtains and door mats. The belt is busy with trucks, and homes near the main roads collect dust.",
          ],
        },
        {
          kind: "note",
          title: "If you bring a car from another state",
          body: "Himachal charges an entry tax on passenger vehicles registered outside the state, set at ₹100 a day for 2026-27. If you will cross the border daily, check the pass options with the excise department, and plan when to re-register the car in Himachal.",
        },
        {
          kind: "text",
          body: [
            <>
              Re-registration applies to two-wheelers too. Our note on{" "}
              <A href={blogHref("why-bike-transportation-in-dera-bassi")}>
                shipping a two-wheeler across a state line and the twelve-month rule
              </A>{" "}
              walks through the NOC.
            </>,
          ],
        },
      ],
    },
    {
      id: "first-month",
      title: "Your first month, week by week",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Before joining",
              text: "Arrive two or three days early. Unpack the kitchen, one bedroom and the bathroom first, and leave the rest for the weekend.",
            },
            {
              title: "Week 1",
              text: "Submit your joining papers. Ask HR for the claim form, and note the deadline in your phone.",
            },
            {
              title: "Week 2",
              text: "File the relocation claim with the full document folder while every receipt is still to hand. Report any transit damage to the insurer now, not later.",
            },
            {
              title: "Week 3",
              text: "Update your address with the bank, the insurer and your employer's payroll records. Note the electricity and water meter readings if you have not already.",
            },
            {
              title: "Week 4",
              text: "Find a doctor, a pharmacy and a mechanic near home, and test the evening drive at your shift time before you commit to a longer lease.",
            },
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about relocating to Baddi for a job",
  faqs: [
    {
      q: "Will my company pay for my move to Baddi?",
      a: "Many moves into Baddi are paid for by the employer, but company rules differ. Ask HR whether you get a fixed amount or actual cost, how many quotes are needed, whether they pay the mover directly, and what the invoice must show. Settle this before the survey, so the quote matches the claim.",
    },
    {
      q: "Which documents do I need to claim relocation expenses?",
      a: "Most HR teams ask for the written quotes, the approved quote, the inventory list, the consignment note, the transit insurance papers, the delivery receipt, and the final invoice with proof of payment. Check your company's policy and tell the mover at the quote stage what the invoice must include.",
    },
    {
      q: "Where do employees of Baddi pharma plants live?",
      a: "Mostly in Baddi town, Mandhala township, Barotiwala, the Housing Board colonies and the villages merged into the Baddi Municipal Corporation in 2026, such as Jharmajri, Malpur and Sandholi. If your plant is near Nalagarh, living at that end of the belt avoids the slow NH-105 stretch.",
    },
    {
      q: "What is the weather like in Baddi?",
      a: "Baddi is at about 426 m and has the climate of the plains. May and June average close to 39°C by day, July and August bring over 270 mm of rain each, and January nights fall to around 7°C. October to March is the most comfortable time to move.",
    },
    {
      q: "What if my flat in Baddi is not ready when I join?",
      a: "Keep the household in storage until the flat is free, and stay in the company guest house or a short rental meanwhile. Ask HR first whether storage is covered by your relocation entitlement. Goods are stored packed, in a facility under 24/7 surveillance, and delivered to Baddi once you have the keys.",
    },
    {
      q: "Do I pay entry tax if I bring my car to Baddi?",
      a: "If the car is registered outside Himachal Pradesh, yes. For 2026-27 the state set the entry tax for passenger vehicles at ₹100 a day, and Himachal-registered vehicles are exempt. If you will cross the border daily, ask about passes, and re-register the car once it has been in Himachal for twelve months.",
    },
  ],
};
