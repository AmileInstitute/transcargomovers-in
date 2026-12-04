import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-12-04):
 * - Storage facts (warehouse in Chandigarh, 24/7 CCTV, climate-controlled space, labelled inventory, transit
 *   insurance for both journeys, what is not accepted, cost factors): our /warehousing-services page. No storage
 *   rate or warehouse address is published on the site, so none is given here. OWNER: add the warehouse location
 *   and monthly rates, then replace the cost-factor wording in the options table with real figures.
 * - Local move prices: TRICITY_PRICES ("2 or 3 BHK flat"), published on our tricity pages.
 * - New Chandigarh: possession dates slip, lifts not commissioned, move-in forms (our /new-chandigarh page).
 * - RERA Act 2016, section 18(1): an allottee who withdraws gets a refund with interest and compensation; one who
 *   does not withdraw is paid interest for every month of delay until possession (Act text, widely quoted in
 *   orders). Section 31: complaints to the Authority.
 * - Punjab RERA holds that a buyer who stays in a delayed project gets only delay interest, not rent or other
 *   compensation: Vandana Negi v. Address Infrastructures, Mohali, Adjudicating Officer (LiveLaw, 12 Dec 2025);
 *   Renu Choudhary v. Sushma Buildtech, Dera Bassi tehsil (LiveLaw Biz, 1 Oct 2026). Interest ordered at the
 *   prescribed rate of MCLR plus two percent: Bhupinder Singh Dhillon v. Omaxe Chandigarh Extension Developers,
 *   delay of more than five years (LiveLaw, 3 Dec 2025).
 * - Punjab RERA complaint forms: Form M (complaint to the Authority), Form N (application to the Adjudicating
 *   Officer), downloads page and online registration on rera.punjab.gov.in. Complaint fee not found: not stated.
 * - Rent agreements of 11 months: common practice, general knowledge.
 * - SERP check from the brief: Google India, 16 Nov 2026, "possession delayed where to keep household goods
 *   Mohali": storage sales pages only, most marked "Missing: delayed". No guide for buyers in the gap.
 * - Length: about 2,000 words of article and FAQ, on request. Home page linked with the anchor
 *   "Chandigarh packers and movers", on request.
 */
const RERA_PUNJAB = "https://rera.punjab.gov.in/";
const RERA_FORMS = "https://rera.punjab.gov.in/downloads-complaint-forms.html";
const LIVELAW_INTEREST_ONLY =
  "https://www.livelaw.in/consumer-cases/homebuyer-who-stayed-in-delayed-real-estate-project-can-only-get-interest-not-compensation-punjab-rera-513144";

const local = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");
const LOCAL_2BHK = words(local("2 or 3 BHK flat"));

export const possessionDelayedStorage: BlogContent = {
  slug: "flat-possession-delayed-where-to-keep-household-goods",
  metaTitle: "Flat Possession Delayed in Mohali? Where to Keep Your Goods",
  metaDescription:
    "Possession of your Mohali or New Chandigarh flat delayed and the lease ending? Compare extending rent, a relative's house and storage, plus RERA Punjab steps.",
  h1: "Flat Possession Delayed in Mohali or New Chandigarh? Where to Keep Your Household Goods Meanwhile",
  lead: "If your rent agreement ends before the builder hands over your new flat, you have three choices: extend the rent, park your goods at a relative's house, or put them into storage and move them straight to the new flat later. For a delay of a month or less, extending the rent is usually simplest. For anything longer or uncertain, storage-in-transit means packing once and moving twice without repacking. Keep every bill, but know that Punjab RERA usually pays delay interest, not your rent or storage costs.",
  excerpt:
    "Lease ending but the new flat not ready? Extending the rent vs a relative's house vs storage, what to keep with you, insurance while stored, the handover-day checklist and how to complain to RERA Punjab.",
  updated: "2026-12-04T12:00:00+05:30",
  image: {
    src: "/images/warehousing.webp",
    alt: "Household goods packed, labelled and stacked in a storage warehouse, waiting for delivery to a new flat",
  },

  sections: [
    {
      id: "the-gap",
      title: "Stuck between a lease end and a late handover",
      intro: (
        <>
          It is one of the most common moves we see in the tricity. You booked a flat in a new Mohali sector or in New
          Chandigarh, gave notice on your rented home to match the promised possession date, and the date slipped.
          Your goods need somewhere to wait, and{" "}
          <A href="/warehousing-services">storage between two homes in Chandigarh</A> is only one of the answers.
        </>
      ),
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Handovers in new projects slip for ordinary reasons: the occupation certificate is not out, the lift is
              not commissioned, the power connection is pending, or the finishing simply runs late. A builder that
              said &ldquo;next month&rdquo; in March can say the same in June. So the first question is not where to
              put the goods. It is how long the wait really is, and how sure you are of it.
            </>,
            <>
              As <A href="/">Chandigarh packers and movers</A> we have moved families through every version of this:
              a two-week gap, a six-month one, and a gap that ended with the buyer taking a refund instead. The right
              choice depends mostly on the length of the delay, so start there.
            </>,
          ],
        },
      ],
    },
    {
      id: "options",
      title: "Three options compared: extend the rent, a relative's house, or storage",
      blocks: [
        {
          kind: "table",
          caption: "Where to keep household goods while flat possession is delayed",
          head: ["", "Extend the rent", "A relative's house or garage", "Storage-in-transit"],
          rows: [
            ["Monthly cost", "One month's rent for every month you wait", "Nothing, or a gift of thanks", "Priced by volume and months, quoted in writing"],
            ["Number of moves", "One: straight to the new flat when it is ready", "Two, often with repacking at the relative's end", "Two, packed once: old home to warehouse, warehouse to new flat"],
            ["Where you live", "At home, nothing changes", "With the relative, or elsewhere", "With family, a short-stay rental or a PG"],
            ["Risk to goods", "Low", "Damp, rats and monsoon leaks in garages and rooftop rooms; no insurance", "Low: CCTV, fire safety, labelled inventory; insurance to confirm"],
            ["Best for", "A delay of a few weeks with a firm date", "A short gap with a dry, unused room", "A delay of a month or more, or no firm date"],
          ],
          footnote:
            "Moving costs are the same in all three for the final trip. A local 2 or 3 BHK move in the tricity costs about " +
            LOCAL_2BHK +
            ".",
        },
        {
          kind: "text",
          body: [
            <>
              <strong>Extending the rent</strong> wins when the delay is short and certain. Most tricity rent
              agreements run for 11 months, and many landlords will agree to one or two extra months, especially if
              you ask before your notice period runs out. Get the extension and the rent in writing. If the landlord
              has already let the flat to someone else, this option is gone, which is why the question is worth
              asking the day the builder first mentions a delay.
            </>,
            <>
              <strong>A relative&apos;s house</strong> looks free but rarely is. Goods usually go into a garage, a
              store room or a rooftop room, which in the July and August rains can be damp within a week. Mattresses
              and wooden furniture suffer most. And the goods are often packed loosely for the short trip, then
              packed again properly for the move to the new flat, so you pay for packing twice.
            </>,
            <>
              <strong>Storage-in-transit</strong> costs money every month, but it is the only option that handles a
              delay with no firm end date. You stay with family or in a short-stay rental with a suitcase, and the
              household waits in one place, packed once, until the keys are in your hand.
            </>,
          ],
        },
      ],
    },
    {
      id: "storage-in-transit",
      title: "How storage-in-transit works: pack once, store, deliver",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Pack for storage, not for a day",
              text: "Everything is wrapped and boxed for a long stay, so it is protected from dust and damp, not only from knocks. The same packing carries the goods to the new flat later, unopened.",
            },
            {
              title: "Pickup and listing",
              text: "Goods come to our warehouse in Chandigarh, where each item is labelled and added to an inventory list. Ask for a copy and keep it with your flat papers.",
            },
            {
              title: "Storage for as long as it takes",
              text: "The warehouse is under 24/7 CCTV, with fire safety and pest control. Electronics, polished wood and documents can go into climate-controlled space. The period can be extended month by month if the handover slips again.",
            },
            {
              title: "Delivery to the new flat",
              text: "When you have possession, give us the date and the tower and floor. The goods go straight from the warehouse to the new flat, and can be unpacked and placed if you want.",
            },
          ],
        },
        {
          kind: "note",
          title: "Decide before packing day",
          body: "Tell us at the survey that the goods are going into storage first. It changes how they are packed: fridges and washing machines are dried fully, clothes are sealed against damp, and anything you may need during the wait is kept at the front.",
        },
      ],
    },
    {
      id: "keep-with-you",
      title: "What to keep with you, not in storage",
      intro:
        "A delay that was meant to be six weeks can become four months, so pack your own bags for a season, not a fortnight.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Flat papers: allotment letter, agreement for sale, payment receipts and every letter or email from the builder about the delay.",
            "Documents, jewellery, cash and passports. These are not accepted in storage in any case.",
            "Clothes for the next season, not just this one. A summer delay can run into winter.",
            "Medicines, school books, laptops and work equipment.",
            "One small kitchen box if you are going to a short-stay rental.",
            "A copy of the storage inventory list, so you can ask for any carton by number.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Things that cannot go into storage at all: food, plants, LPG cylinders, paint, fuel and anything
              flammable. Return the gas cylinder to your distributor or give it to the relative you are staying with.
              For plants, see{" "}
              <A href={blogHref("how-to-move-plants")}>how to move or rehome plants during a relocation</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "insurance",
      title: "Insurance while your goods are stored",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Transit insurance covers the goods on the road: from your old home to the warehouse, and from the
              warehouse to the new flat. The months in between are a separate question. Ask your mover in writing
              what covers the goods while they sit in the warehouse, against which risks (fire, theft, water), and up
              to what value.
            </>,
            <>
              Then check your own home contents policy, if you have one. Some cover goods only at the insured
              address, so a policy written for your rented flat may not follow your sofa into a warehouse. A short
              call to the insurer now is cheaper than finding out after a claim. If something does arrive damaged,
              note it on the delivery receipt and follow{" "}
              <A href={blogHref("how-to-file-a-claim")}>the steps for a damage claim</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "handover-day",
      title: "Handover-day checklist before the goods come out of storage",
      intro:
        "Do not call for your goods the day the builder rings. Check the flat first, then fix the delivery two or three days later.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Possession letter signed, with the date. This is the date RERA delay interest runs up to.",
            "Electricity meter installed and connected, water running in every tap, and photos of both meter readings.",
            "Lift commissioned and working, not just installed. Ask the maintenance office for the hours trucks may use it.",
            "Snag list walked and given to the builder in writing: cracks, seepage, doors that do not close, missing fittings.",
            "Paint, polish and any carpentry for wardrobes or the kitchen finished and dry, so furniture is not placed twice.",
            "Move-in form submitted to the maintenance office or society, with the date and time slot agreed.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              New townships have their own rules for move-in days, unfinished internal roads and fresh floors; see{" "}
              <A href="/new-chandigarh">moving into a new home in New Chandigarh</A> for what to check there.
            </>,
          ],
        },
      ],
    },
    {
      id: "rera",
      title: "Where to complain about the delay: RERA Punjab",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Mohali and New Chandigarh are in Punjab, so a registered project there answers to the{" "}
              <A href={RERA_PUNJAB} target="_blank" rel="noopener">
                Punjab Real Estate Regulatory Authority
              </A>
              . Under section 18 of the Real Estate (Regulation and Development) Act, 2016, a buyer whose possession
              is delayed has two paths. You can withdraw and get your money back with interest and compensation. Or
              you can stay in the project and be paid interest for every month of delay until possession, at the
              rate the state prescribes, which Punjab RERA orders describe as MCLR plus two percent.
            </>,
            <>
              Know what staying means. In December 2025, Punjab RERA&apos;s Adjudicating Officer{" "}
              <A href={LIVELAW_INTEREST_ONLY} target="_blank" rel="noopener">
                turned down a Mohali buyer&apos;s claim for rent and other costs
              </A>{" "}
              on top of delay interest, holding that a buyer who stays gets interest only. So your extra rent or
              storage bills are unlikely to be paid back separately. Keep them anyway, as a record of what the delay
              cost you, and choose the cheapest option that keeps your goods safe.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Filing a complaint with RERA Punjab",
          items: [
            "Check the project's RERA registration number on the builder's papers or the RERA Punjab website.",
            "Collect the agreement for sale, payment receipts and the promised possession date in writing.",
            "Register on the RERA Punjab website and file online, or use the downloadable complaint forms.",
            "Form M is a complaint to the Authority, for delay interest or a refund. Form N is an application to the Adjudicating Officer, for compensation.",
            "Keep every builder letter that gives a new date. Each one is part of your case.",
          ],
        },
        {
          kind: "note",
          title: "Get advice before you file",
          body: "This is a plain summary, not legal advice. A lawyer who handles RERA cases can tell you whether to stay or withdraw, and which form fits your claim.",
        },
        {
          kind: "text",
          body: [
            <>
              Both forms are on{" "}
              <A href={RERA_FORMS} target="_blank" rel="noopener">
                the RERA Punjab complaint forms page
              </A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "cost",
      title: "What storage while you wait costs",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A storage quote is built from four things: the volume of your goods, the number of months, whether any
              of it needs climate-controlled space, and the two trips, in and out. Packing is done once, so it is not
              paid twice. Taking a few items out in the middle costs an extra visit, so think about what you will
              need during the wait before packing day.
            </>,
            <>
              Send us your current address, the new project and tower, the expected handover month and photos of each
              room, and{" "}
              <A href="/request-quote">ask for a written quote for storage and the final delivery</A>. If the
              handover slips again, the storage period is extended; you are not asked to collect the goods on a fixed
              date.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about storing goods while flat possession is delayed",
  faqs: [
    {
      q: "Where should I keep my household goods if my flat possession is delayed?",
      a: "For a delay of a few weeks with a firm date, ask your landlord for a short extension. For a longer or uncertain delay, put the goods into storage and have them delivered straight to the new flat later. A relative's garage is free but risks damp and damage, and usually means packing twice.",
    },
    {
      q: "Is storage-in-transit cheaper than extending my rent?",
      a: "It can be, when the delay runs beyond a month or two, because storage is priced by the volume of your goods and the months, not by the size of a flat. For a short delay with a firm date, extending the rent is often simpler and avoids a second trip. Compare a written storage quote with your monthly rent before you decide.",
    },
    {
      q: "Can I claim my rent or storage costs from the builder?",
      a: "Under section 18 of RERA, a buyer who stays in a delayed project is paid interest for every month of delay. Punjab RERA has held, in a Mohali case in December 2025, that such a buyer cannot also claim rent or other compensation. Compensation is available if you withdraw from the project. Take legal advice for your own case.",
    },
    {
      q: "Are my goods insured while they are in storage?",
      a: "Transit insurance covers the trips to and from the warehouse. Ask in writing what covers the goods during the storage months, against which risks and up to what value, and check whether your own home contents policy covers goods away from your address.",
    },
    {
      q: "How do I complain to RERA Punjab about delayed possession?",
      a: "Register on the RERA Punjab website and file online, or download the forms. Form M is a complaint to the Authority, for delay interest or a refund; Form N is an application to the Adjudicating Officer, for compensation. Attach the agreement for sale, payment receipts and the builder's letters about the delay.",
    },
  ],
};
