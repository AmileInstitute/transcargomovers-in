import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-21):
 * - CGST Act, sections 22 and 25(1): a business registers in each State or Union Territory it supplies from.
 *   Section 25(4): registrations under one PAN in different states are distinct persons, so moving stock or assets
 *   between them is a supply (Schedule I, para 2). Section 45: final return (GSTR-10) within three months of cancellation.
 * - GST portal FAQ, Principal Place of Business (tutorial.gst.gov.in), FAQ 1: the principal place of business must be in
 *   the state where the registration is applied for.
 * - GST portal FAQ, Cancellation of Registration, FAQ 8 and 27: voluntary cancellation within 30 days of the event;
 *   FAQ 6: tax on stock is paid from the cash or credit ledger; FAQ 16: Form GST REG-16.
 * - CGST Rules, rule 19(1): amendment of core fields such as the principal place of business in REG-14 within 15 days.
 * - Notification 05/2026-Central Tax (26 Oct 2026): new REG-01 from 1 Nov 2026, revised REG-16 from 1 Dec 2026. The post
 *   names the forms but no portal screens, and tells the reader to have a CA check the current steps.
 * - GST state codes: Chandigarh 04, Punjab 03, Haryana 06.
 * - Punjab State Development Tax Act, 2018: ₹200 a month, deducted by the employer from eligible salaried staff.
 * - Companies Act 2013, section 13(4) and rule 30: moving a registered office to another state needs Regional Director
 *   approval (Form INC-23).
 * - Prices: TRICITY_PRICES (office, room, Panchkula bands), PRICING (Chandigarh 1 BHK and 2 BHK), Mohali's table on
 *   /mohali (src/content/cities/mohali.tsx), including local office moves from ₹8,000.
 * - SERP check, Google India (google.co.in, gl=in), 21 Nov 2026, "shifting office from chandigarh to mohali gst
 *   registration": TaxGuru (25 Apr 2024, company registered office, ROC forms), TAXAJ (registered office), CoFynd (virtual
 *   office in Mohali), YouTube and Instagram clips on GST address change, a Quora thread, the CBIC jurisdiction page,
 *   Justdial GST consultants in Mohali, Legal Suvidha (8 Jul 2026, INC-23), Office Khojo. The brief's 16 Nov check found
 *   generic address-change guides (CoFynd, cacpa.in, myHQ, SAG Infotech, Startup Movers) flagged "Missing: chandigarh
 *   mohali". None maps the three tricity GST territories to REG-14 or REG-01, gives the order (register, overlap, cancel),
 *   covers assets moving between two GSTINs, the Punjab development tax, or the move itself with costs. This post does.
 * - Length: about 1,000 words of article on request, plus the FAQ.
 * - GST section to be reviewed by a CA before publishing (brief).
 */
const GST_FAQ_PPOB = "https://tutorial.gst.gov.in/userguide/registration/Principal_Place_of_Business.htm";
const GST_FAQ_CANCEL = "https://tutorial.gst.gov.in/userguide/registration/Cancellation_of_Registration.htm";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");

const OFFICE = tri("Office shifting");
const ROOM = tri("Room or PG shifting");
const ONE_BHK = chd("1 RK / 1 BHK");
const TWO_BHK = chd("2 BHK");

/* Mohali's published local table (/mohali). */
const MOHALI = { room: "₹1,800 – ₹5,000", oneBhk: "₹4,000 – ₹10,000", twoBhk: "₹7,000 – ₹16,000", office: "₹8,000" };

export const officeMoveGst: BlogContent = {
  slug: "shifting-office-chandigarh-to-mohali-gst-new-registration",
  metaTitle: "Shifting Office From Chandigarh to Mohali: GST Registration",
  metaDescription:
    "Shifting your office from Chandigarh to Mohali or Panchkula needs a new GST registration, not an address change. Steps, other licences and moving costs.",
  h1: "Shifting Your Office From Chandigarh to Mohali or Panchkula? Your GST Needs a New Registration",
  lead: "Yes. Shifting your office from Chandigarh to Mohali needs a new GST registration in Punjab, not an address change on the one you have. GST registration is state-wise: Chandigarh is a Union Territory with its own GST code (04), Mohali, Zirakpur and Kharar are in Punjab (03), and Panchkula is in Haryana (06). So you apply afresh in Form GST REG-01 in the new state, run both registrations while you move, then cancel the Chandigarh one in REG-16. Only a move inside Chandigarh, or inside Punjab, is a simple amendment in REG-14.",
  excerpt:
    "An office moving from Chandigarh to Mohali or Panchkula needs a fresh GST registration in the new state. The steps in order, the other licences to change, and room, 1 BHK and 2 BHK moving costs.",
  updated: "2026-11-21T23:15:00+05:30",
  image: {
    src: "/images/truck-highway.webp",
    alt: "A closed container truck on a highway below green hills, the kind used to move office goods across the tricity",
  },

  sections: [
    {
      id: "why",
      title: "Why shifting office from Chandigarh to Mohali needs a new GST registration",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Under section 25 of the CGST Act, a business registers in each state or Union Territory it supplies
              from, and a GSTIN begins with that state&apos;s code. The GST portal&apos;s{" "}
              <A href={GST_FAQ_PPOB} target="_blank" rel="noopener">
                FAQ on the principal place of business
              </A>{" "}
              confirms that the main office must sit in the state of the registration. A Chandigarh number starting
              with 04 cannot carry a Mohali address.
            </>,
            <>
              The tricity puts three tax territories inside a 20-minute drive, which is why a short move catches so
              many owners out. Sort the tax side before you book{" "}
              <A href="/office-shifting-services">office shifting in Chandigarh</A>, because the new registration
              decides the day your new office can start billing.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Which GST step your office move needs",
          head: ["Office move", "GST step", "Form"],
          rows: [
            ["Within Chandigarh, e.g. Sector 17 to the IT Park", "Amend the principal place of business within 15 days", "REG-14"],
            ["Chandigarh to Mohali, Zirakpur or Kharar", "New registration in Punjab, then cancel the Chandigarh one", "REG-01, then REG-16"],
            ["Chandigarh to Panchkula", "New registration in Haryana, then cancel the Chandigarh one", "REG-01, then REG-16"],
            ["Within Punjab, e.g. Mohali to Zirakpur", "Amend the principal place of business within 15 days", "REG-14"],
          ],
        },
      ],
    },
    {
      id: "steps",
      title: "GST registration steps when shifting office from Chandigarh to Mohali or Panchkula",
      intro:
        "Do these in order. The aim is a live GSTIN at the new office before its first invoice, and a clean close in Chandigarh after the last one.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Sign the new lease first",
              text: "The REG-01 application needs proof of the new premises: the rent agreement, the owner's consent and a recent electricity or property tax bill. Collect them the day you sign.",
            },
            {
              title: "Apply in REG-01 a month before the move",
              text: "Apply on the GST portal for the new state, under the same PAN. Approval can take a few working days, or weeks if the officer queries the papers or visits the premises.",
            },
            {
              title: "Run both GSTINs for a short overlap",
              text: "Bill from the Chandigarh GSTIN until your last working day there, and from the new one from day one in Mohali or Panchkula. Ask vendors to bill the new number so your input tax credit lands there.",
            },
            {
              title: "Treat assets and stock as a transfer",
              text: "Two GSTINs under one PAN count as separate persons, so moving stock or office equipment between them is usually a taxable transfer. Your CA decides the invoice and the tax. An e-way bill travels with the truck if the goods are worth over ₹50,000.",
            },
            {
              title: "Cancel the Chandigarh registration",
              text: "Apply in REG-16 within 30 days of closing the Chandigarh office, with tax on any remaining stock paid. Then file the final return, GSTR-10, within three months of the cancellation.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The 30-day window and how tax on stock is settled are in the GST portal&apos;s{" "}
              <A href={GST_FAQ_CANCEL} target="_blank" rel="noopener">
                FAQ on cancellation of registration
              </A>
              . New versions of REG-01 and REG-16 came in from November and December 2026, so ask your CA to check the
              current portal steps before you file.
            </>,
          ],
        },
      ],
    },
    {
      id: "other",
      title: "Other changes when shifting office from Chandigarh to Mohali or Panchkula",
      intro: "GST is the big one, but it is not the only record tied to a state.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Shops and establishments: register the new office with the Punjab or Haryana Labour Department as its rules require for your headcount, and close the Chandigarh registration.",
            "Trade licence: check whether your trade needs one from the Municipal Corporation in Mohali or Panchkula.",
            "Punjab State Development Tax: an office in Mohali or Zirakpur registers for it and deducts ₹200 a month from eligible salaried staff. Chandigarh has no such tax.",
            "Company registered office: moving it out of Chandigarh is a change of state under the Companies Act and needs Regional Director approval in Form INC-23, so start early.",
            "EPF and ESIC: update the establishment address.",
            "Bank, letterheads, invoices, website and Google Business Profile: switch to the new address and GSTIN on moving day.",
          ],
        },
      ],
    },
    {
      id: "move",
      title: "A moving weekend plan for office shifting from Chandigarh to Mohali",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Book the move for the first weekend after the new GSTIN is approved. Our{" "}
              <A href={blogHref("weekend-office-move")}>Friday-to-Monday plan for an office in Chandigarh IT Park</A>{" "}
              works for any building: permits and service-lift slots at both ends, IT backup and shutdown on Friday
              evening, every desk labelled with its new code, and servers loaded last so they come off first.
            </>,
            <>
              Two things change on a cross-border move. The run is longer, so book enough trucks to finish in one
              trip. And the driver carries the asset list with the transfer invoice or challan your CA prepared, plus
              the e-way bill where one applies.
            </>,
            <>
              Trans Cargo&apos;s rate for office shifting in the tricity is {words(OFFICE)}, set by office size, and
              local office moves inside Mohali start from about {MOHALI.office}. Areas and rates are on our pages for{" "}
              <A href="/mohali">packers and movers in Mohali</A> and{" "}
              <A href="/panchkula">home and office shifting in Panchkula</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "staff",
      title: "Hire packers and movers in Chandigarh for your team: room, 1 BHK and 2 BHK shifting costs",
      intro: (
        <>
          When the office crosses the border, some staff move closer to it. Their{" "}
          <A href={blogHref("e-way-bill-household")}>used household goods need no e-way bill</A>, unlike the
          office&apos;s assets.
        </>
      ),
      blocks: [
        {
          kind: "table",
          caption: "Room, 1 BHK and 2 BHK shifting charges from Chandigarh, 2026",
          head: ["Home size", "Within Chandigarh", "Chandigarh to Mohali", "Chandigarh to Panchkula"],
          rows: [
            ["Single room or PG", ROOM, MOHALI.room, ROOM],
            ["1 BHK flat", ONE_BHK, MOHALI.oneBhk, tri("1 BHK flat")],
            ["2 BHK flat", TWO_BHK, MOHALI.twoBhk, `${tri("2 or 3 BHK flat")}*`],
          ],
          footnote:
            "Indicative prices. *Panchkula's published band covers 2 and 3 BHK homes together. The final figure is confirmed in a written quote after a free survey.",
        },
        {
          kind: "cards",
          items: [
            {
              title: "Room shifting in Chandigarh",
              text: "A bed, a study table, a cooler and a few cartons go in a small pickup. A PG or single-room move to Kharar or Zirakpur is usually done in a morning.",
            },
            {
              title: "1 BHK flat shifting in Chandigarh",
              text: "One mini truck carries a typical 1 BHK. Packing, the drive to Mohali or Panchkula and setting up fit in one day; a top floor with no lift adds to the cost.",
            },
            {
              title: "2 BHK flat shifting in Chandigarh",
              text: "A lightly furnished 2 BHK fits a mini truck, a full one a larger vehicle. Kitchen packing, stairs and a society's fixed moving hours push the price up the band.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              When you <A href="/">hire packers and movers in Chandigarh</A> for the office and the team, ask for one
              moving calendar and a separate written quote for each home.{" "}
              <A href="/request-quote">Send your floor plan and moving dates for a free survey</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about GST and shifting an office from Chandigarh",
  faqs: [
    {
      q: "Do I need a new GST registration if I shift my office from Chandigarh to Mohali?",
      a: "Yes. GST registration is state-wise, and Chandigarh (code 04) and Punjab (code 03) are separate tax territories. An office moving to Mohali, Zirakpur or Kharar registers afresh in Punjab in Form GST REG-01, then cancels the Chandigarh registration in REG-16.",
    },
    {
      q: "Can I change my Chandigarh GSTIN's address to Mohali in REG-14?",
      a: "No. REG-14 amends a registration within the same state or Union Territory. A principal place of business in Mohali has to sit under a Punjab registration, so the Chandigarh GSTIN cannot carry it.",
    },
    {
      q: "Does an office moving from Chandigarh to Panchkula need a new GST registration?",
      a: "Yes. Panchkula is in Haryana (GST code 06), so the business applies for a Haryana registration in REG-01 and cancels its Chandigarh one once the move is complete.",
    },
    {
      q: "When should I cancel my old Chandigarh GST registration?",
      a: "After the last invoice from the Chandigarh office. Apply in REG-16 within 30 days of closing it, pay tax on any stock left, and file the final return, GSTR-10, within three months of the cancellation.",
    },
    {
      q: "How much does it cost to hire packers and movers in Chandigarh for room, 1 BHK and 2 BHK shifting?",
      a: `Within Chandigarh, room shifting costs about ${words(ROOM)}, a 1 BHK about ${words(ONE_BHK)} and a 2 BHK about ${words(TWO_BHK)}. From Chandigarh to Mohali, a 1 BHK costs about ${words(MOHALI.oneBhk)} and a 2 BHK about ${words(MOHALI.twoBhk)}. Office shifting in the tricity costs ${words(OFFICE)}, by office size.`,
    },
  ],
};
