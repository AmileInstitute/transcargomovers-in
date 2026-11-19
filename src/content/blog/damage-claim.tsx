import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Our own claim steps (declare value at the quote, point out existing damage, check goods at delivery, report
 *   straight away with photos): /household-shifting-services, "Transit insurance and damage claims".
 * - Inventory at loading, not signing the delivery receipt before inspection, noting damage on it: the live version
 *   of this post (transcargomovers.in, checked 2026-11-13).
 * - Insurance claim timelines for retail general insurance (surveyor appointed within 24 hours of the claim,
 *   survey report within 15 days, insurer to pay or reject within 7 days of the report): IRDAI Master Circular on
 *   Protection of Policyholders' Interests, 5 Sep 2024, as summarised by Legal500, 29 Oct 2024.
 * - National Consumer Helpline: toll-free 1915 or 1800-11-4000, 8 am to 8 pm, 17 languages, WhatsApp 8800001915,
 *   consumerhelpline.gov.in, a pre-litigation step with a docket number (consumerhelpline.gov.in "About";
 *   Department of Consumer Affairs replies in Parliament, 2025).
 * - Consumer Protection Act, 2019: section 34 (District Commission jurisdiction; complaint can be filed where the
 *   complainant lives or works), section 69 (two years from the cause of action) (India Code).
 * - Pecuniary limits by value of goods or services paid as consideration: District up to Rs 50 lakh, State above
 *   Rs 50 lakh up to Rs 2 crore, National above Rs 2 crore. Consumer Protection (Jurisdiction of the District
 *   Commission, the State Commission and the National Commission) Rules, 2021, notified 30 Dec 2021 (PIB; SCC Online,
 *   3 Jan 2022). No later change found.
 * - Fee: nil where the consideration paid is up to Rs 5 lakh. Consumer Protection (Consumer Disputes Redressal
 *   Commissions) Rules, 2020, rule 7, as amended 17 Aug 2023 (egazette.gov.in).
 * - e-Daakhil, OCMS and CONFONET merged into the e-Jagriti portal from 1 Jan 2025, for all District, State and
 *   National Commissions (Department of Consumer Affairs, via PIB and press reports, Nov 2025).
 * - Chandigarh example: District Consumer Commission, Chandigarh, ordered a packers firm to pay Rs 15,000 plus 6%
 *   interest for a dining table and chair damaged in a Mohali move booked in August 2020 for Rs 7,500 (The Tribune,
 *   11 Oct 2024).
 * - SERP check, "how to file claim goods damaged during shifting" (US-based search tool): results are mostly
 *   consumer-court news and mover blogs. None explains that the commission is chosen by the amount paid rather
 *   than the damage, that e-Daakhil is now e-Jagriti, the fee waiver, the IRDAI survey timelines, or the National
 *   Consumer Helpline step. This post covers them.
 */

export const damageClaim: BlogContent = {
  slug: "how-to-file-a-claim-if-goods-are-damaged-during-shifting",
  metaTitle: "How to File a Damage Claim After Shifting (2026 Guide)",
  metaDescription:
    "Goods damaged in a house move? What to check before signing, how to record and report damage, how transit insurance claims work, and how to escalate.",
  h1: "How to file a claim if goods are damaged during shifting",
  lead: "Check every item before you sign the delivery receipt, write any damage on the receipt itself, photograph it with the packing still around it, and report it to the mover in writing the same day. If you bought transit insurance, the insurer sends a surveyor and decides on the claim. If the mover or insurer does not settle, you can call the National Consumer Helpline on 1915 and then file a complaint on the e-Jagriti portal, free of fee for most house moves.",
  excerpt: "What to do from the moment a damaged carton is opened: proof, written notice, the insurance survey, and the consumer helpline and commission if a claim stalls.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/packing-moving.webp",
    alt: "Trans Cargo packer wrapping a ceramic vase in bubble wrap",
  },

  sections: [
    {
      id: "delivery",
      title: "At the door: inspect before you sign",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              The delivery receipt is the most important paper in a damage claim. Signing it clean says the goods
              arrived in good order, and a later claim then starts on the back foot. Take the time to check, even if
              the crew is in a hurry. On our own{" "}
              <A href="/household-shifting-services">home shifting with transit insurance and a written inventory</A>
              , we ask customers to check their goods at delivery while the team is still there, for exactly this
              reason.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What to check before signing",
          items: [
            "Count the cartons against the inventory or packing list. A missing carton is a claim too.",
            "Open the cartons marked fragile and look at the glass, crockery and electronics first.",
            "Walk around the big furniture: corners, legs, glass tops and mirror faces.",
            "Switch on the TV, fridge and washing machine if a socket is ready.",
            "Look for crushed, wet or torn cartons. Damage to the outside often means damage inside.",
            "If you cannot open everything, write 'subject to unpacking and inspection' above your signature.",
          ],
        },
      ],
    },
    {
      id: "record",
      title: "Record the damage the right way",
      intro: "A claim is decided on evidence. These steps take minutes and make the difference later.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Write it on the receipt",
              text: "Before you sign, note each damaged item and what is wrong with it, for example 'dining table glass top cracked, left corner'. Ask the supervisor to sign or initial the note, and keep your copy.",
            },
            {
              title: "Photograph with the packing",
              text: "Take photos of the damaged item, the carton it came in and the label, before anything is thrown away. A short video that shows the carton being opened is even better.",
            },
            {
              title: "Keep the item and the packing",
              text: "Do not repair, throw away or give back the damaged item until the claim is settled. A surveyor will want to see it.",
            },
            {
              title: "Compare with your before photos",
              text: "Photos taken room by room before packing show what condition things were in. This is why it pays to point out existing scratches before packing starts.",
            },
          ],
        },
      ],
    },
    {
      id: "timeline",
      title: "When to do what",
      blocks: [
        {
          kind: "table",
          caption: "Damage claim timeline after a house move",
          head: ["When", "What to do", "Why it matters"],
          rows: [
            ["Before packing", "Declare the value of costly items; agree the inventory; take photos", "Sets the value and condition the claim is measured against"],
            ["At delivery", "Inspect, note damage on the receipt, photograph", "A clean signature weakens any later claim"],
            ["Same day", "Report to the mover in writing, by email or WhatsApp, with photos", "Creates a dated record; some policies need prompt notice"],
            ["Within the policy deadline", "Submit the insurer's claim form with documents", "Read the policy for its reporting window, often only days"],
            ["About 3 weeks", "Survey, report and decision on a retail claim", "IRDAI: surveyor in 24 hours, report in 15 days, decision in 7 days"],
            ["Within 2 years", "Last date to file a consumer complaint", "Consumer Protection Act, 2019, section 69"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Read the insurance terms when you take the quote, not after the move. Our guide on{" "}
              <A href={blogHref("how-to-get-the-best-quote")}>what a moving quote should say about insurance</A>{" "}
              covers what to ask.
            </>,
          ],
        },
      ],
    },
    {
      id: "insurance",
      title: "How a transit insurance claim usually works",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Transit insurance on a house move is a general insurance policy. The mover usually arranges it and
              helps you make the claim, but the insurer decides it. The insurer appoints a surveyor, who looks at
              the damaged goods, the packing and your documents and reports on the cause and the loss.
            </>,
            <>
              Under IRDAI&apos;s September 2024 rules for retail general insurance, the surveyor should be appointed
              within 24 hours of the claim being reported, the survey report is due within 15 days, and the insurer
              must pay or reject the claim within 7 days of receiving it. Payment is normally worked out from the value
              you declared or the market value, less depreciation for older items, and less any excess in the policy.
              That is why under-declaring a costly TV to save on the premium backfires.
            </>,
          ],
        },
        {
          kind: "note",
          title: "If there was no insurance",
          body: "You can still claim from the mover directly. Send a written claim with your photos, the delivery receipt note and a repair estimate or replacement price, and ask for a reply within a fixed number of days. Keep every message.",
        },
      ],
    },
    {
      id: "escalate",
      title: "If the claim is refused or ignored",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "National Consumer Helpline",
              text: "Call 1915 or 1800-11-4000 (8 am to 8 pm, 17 languages), WhatsApp 8800001915, or register at consumerhelpline.gov.in. You get a docket number, and the helpline takes the complaint to the company before any case is filed.",
            },
            {
              title: "Send a written notice",
              text: "Give the company a final, dated notice with your claim amount and a deadline. This, and its reply or silence, becomes part of your case.",
            },
            {
              title: "File on e-Jagriti",
              text: "Consumer complaints can be filed online on the e-Jagriti portal, which took over from e-Daakhil on 1 January 2025. You can file in the district where you live or work, not only where the mover has its office.",
            },
          ],
        },
        {
          kind: "table",
          caption: "Which consumer commission hears the complaint",
          head: ["Value of goods or services paid for", "Commission", "Filing fee"],
          rows: [
            ["Up to ₹5 lakh", "District Commission", "Nil"],
            ["Above ₹5 lakh up to ₹50 lakh", "District Commission", "Fee on a rising scale"],
            ["Above ₹50 lakh up to ₹2 crore", "State Commission", "Fee on a rising scale"],
            ["Above ₹2 crore", "National Commission", "Fee on a rising scale"],
          ],
          footnote: "Limits from the Consumer Protection Jurisdiction Rules, 2021; fees from the Consumer Disputes Redressal Commissions Rules, 2020.",
        },
        {
          kind: "text",
          body: [
            <>
              The commission is chosen by what you paid for the service, not by the value of the damage, so almost
              every household move goes to the District Commission with no fee. Commissions do order movers to pay. In
              October 2024 the District Commission in Chandigarh ordered a packers firm to pay ₹15,000 with interest
              for a dining table and chair damaged in a ₹7,500 move within Mohali. The case took four years, which is
              why settling at the helpline stage is worth trying first. More answers are in our{" "}
              <A href="/faq">answers on insurance, packing and moving day</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about damage claims after shifting",
  faqs: [
    {
      q: "Should I sign the delivery receipt if something is damaged?",
      a: "Sign only after you have written the damage on the receipt itself, item by item, and ideally had the supervisor initial it. If you cannot open every carton at once, write 'subject to unpacking and inspection' above your signature. A clean signature suggests the goods arrived in good order.",
    },
    {
      q: "How soon should I report damage after a house move?",
      a: "Report it the same day, in writing, by email or WhatsApp with photos, so there is a dated record. Then check your transit insurance policy for its own reporting deadline, which can be only a few days, and submit the claim form within it.",
    },
    {
      q: "How long does a transit insurance claim take?",
      a: "For retail general insurance, IRDAI's 2024 rules ask insurers to appoint a surveyor within 24 hours of the claim, get the survey report within 15 days, and pay or reject within 7 days of the report. Documents sent late push the dates back, so send everything together.",
    },
    {
      q: "What documents do I need for a moving damage claim?",
      a: "Keep the quote or agreement, the inventory or packing list, the delivery receipt with your damage note, photos and video of the damaged items and cartons, before-move photos, the insurance policy, payment receipts, and a repair estimate or replacement bill. Send copies, never originals.",
    },
    {
      q: "Can I go to consumer court against packers and movers?",
      a: "Yes. Moving is a paid service under the Consumer Protection Act, 2019. Try the National Consumer Helpline on 1915 first, then file on the e-Jagriti portal within two years. For any move costing up to ₹5 lakh, the District Commission hears it and there is no filing fee.",
    },
  ],
};
