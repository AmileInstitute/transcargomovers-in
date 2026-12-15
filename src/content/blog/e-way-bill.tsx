import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-17):
 * - CGST Rules, Rule 138 (CBIC tax information portal, active version): sub-rule (1) asks a registered person
 *   moving goods of consignment value over ₹50,000 (for a supply, for reasons other than supply, or inward supply
 *   from an unregistered person) to generate an e-way bill. Sub-rule (14)(a): no e-way bill where the goods are
 *   specified in the Annexure. Annexure item 7: "Used personal and household effects". Item 5: jewellery
 *   (Chapter 71, except imitation jewellery 7117).
 * - GST state codes (first two digits of a GSTIN): Chandigarh 04, Punjab 03, Haryana 06.
 * - Prices: PRICING in src/lib/site.ts (Chandigarh 1 BHK and 2 BHK), TRICITY_PRICES in src/content/cities/pricing.ts
 *   (room shifting; Panchkula's table), Mohali's own table on /mohali (src/content/cities/mohali.tsx).
 *   Vehicle sizes (a room fits a small pickup; a 1 BHK or light 2 BHK one mini truck): the budget post.
 *   "A 1 BHK is often finished in a few hours": /household-shifting-services FAQ.
 * - SERP check, Google India (gl=in), 17 Nov 2026, "e-way bill for household goods shifting chandigarh to mohali":
 *   busy.in (state e-way bill thresholds for businesses), MoveABox (19 Oct 2026, ~400 words, no source link, no
 *   prices), narayanpackers.com (9 Oct 2026, ~300 words, a Lucknow mover), a Cloud Packers FAQ that says household
 *   goods over ₹50,000 need an e-way bill (contradicts sub-rule 14), generic e-way bill guides (ISD, Tally,
 *   GimBooks, PackersBazaar) and the official FAQ. None explains the Chandigarh/Punjab/Haryana border, links the
 *   rule text, gives a self-declaration to copy, or prices the move. This post covers all four.
 */
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";
const EWAY_PORTAL = "https://ewaybillgst.gov.in/";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");

/* Mohali's published local table (/mohali). */
const MOHALI = { room: "₹1,800 – ₹5,000", oneBhk: "₹4,000 – ₹10,000", twoBhk: "₹7,000 – ₹16,000" };

export const eWayBillHousehold: BlogContent = {
  slug: "e-way-bill-household-goods-chandigarh-mohali-panchkula",
  metaTitle: "E-Way Bill for Household Goods Shifting: Chandigarh–Mohali",
  metaDescription:
    "Used household goods need no e-way bill from Chandigarh to Mohali or Panchkula. The papers to carry, the exceptions, and room, 1 BHK and 2 BHK costs.",
  h1: "Is an E-Way Bill Needed to Shift Household Goods Between Chandigarh, Mohali and Panchkula?",
  lead: `No. Used household goods need no e-way bill when you shift from Chandigarh to Mohali or Panchkula, whatever they are worth. GST Rule 138(14) lists "used personal and household effects" among goods that never need one, so a family move across the tricity border is exempt. The truck still carries a packing list, the mover's consignment note and your signed self-declaration. Only new goods with a shop invoice over ₹50,000 follow the normal e-way bill rule.`,
  excerpt:
    "Used household goods need no e-way bill on a Chandigarh, Mohali or Panchkula move. The papers the truck should carry, the exceptions, and room, 1 BHK and 2 BHK costs.",
  updated: "2026-11-17T09:53:00+05:30",
  image: {
    src: "/images/movers-sofa.webp",
    alt: "Two Trans Cargo movers carrying a stretch-wrapped sofa to the moving truck",
  },

  sections: [
    {
      id: "rule",
      title: "Is an e-way bill required for household goods shifting from Chandigarh to Mohali?",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              The e-way bill comes from Rule 138 of the CGST Rules. Sub-rule (1) asks a GST-registered person to
              generate one before moving goods worth more than ₹50,000 for a sale or another business reason.
              Sub-rule (14) then lists goods that need no e-way bill at all, and item 7 of its Annexure is
              &ldquo;used personal and household effects&rdquo;. Your beds, sofa, fridge, TV, clothes and kitchen fall
              under it, whatever their value. You can{" "}
              <A href={CBIC_RULE_138} target="_blank" rel="noopener">
                read Rule 138 and its Annexure on the CBIC website
              </A>
              .
            </>,
            <>
              The question comes up so often here because the tricity is three GST territories. Chandigarh is a
              Union Territory (GST code 04), Mohali, Zirakpur and Kharar are in Punjab (03), and Panchkula is in
              Haryana (06). A ten-minute drive is an interstate move on paper, so drivers, check points and even some
              movers&apos; websites assume an e-way bill is needed. For used household goods it is not. A business is
              different: an office moving across that line needs{" "}
              <A href={blogHref("shifting-office-chandigarh")}>a fresh GST registration in the new state</A>. When
              you{" "}
              <A href="/">hire packers and movers in Chandigarh</A> for a move across the border—including Mohali,
              Zirakpur or{" "}
              <A href="/packers-and-movers-chandigarh-to-banur">Chandigarh to Banur on NH-7</A> or{" "}
              <A href="/packers-and-movers-chandigarh-to-ambala-city">Chandigarh to Ambala City in Haryana</A>—the quote
              should carry no e-way bill charge.
            </>,
          ],
        },
      ],
    },
    {
      id: "documents",
      title: "Documents for household goods shifting from Chandigarh to Mohali or Panchkula",
      intro:
        "No e-way bill does not mean no paperwork. These papers travel with the driver, and they also back up an insurance claim if anything is damaged.",
      blocks: [
        {
          kind: "checklist",
          title: "Papers the household shifting truck should carry",
          items: [
            "A packing list with every carton numbered and the main furniture and appliances named, signed by you and the mover.",
            "The mover's consignment note (bilty) with both addresses and the vehicle number.",
            "Your signed self-declaration that the goods are used household effects, not for sale.",
            "A copy of your photo ID, and of the rent agreement, allotment letter or sale deed for the new home.",
            "The mover's written quote or GST invoice, and the transit insurance papers if you took cover.",
          ],
        },
        {
          kind: "note",
          title: "Self-declaration you can copy",
          body: "I, [full name], declare that the goods in the attached packing list are my used personal and household effects, being moved from [old address, Chandigarh] to [new address] on [date]. They are not for sale or for any business use. Signature, date and phone number.",
        },
        {
          kind: "text",
          body: [
            <>
              If the truck is stopped on the way, the driver shows these papers and the trip goes on. The paperwork is
              the same whether you are{" "}
              <A href="/mohali">moving into a Mohali flat, society or phase house</A> or{" "}
              <A href="/panchkula">shifting to a Panchkula sector house or society flat</A>. For the rest of what
              changes across the border, from society rules to vehicle registration, read{" "}
              <A href={blogHref("local-shifting-packers-and-movers-in-mohali")}>
                what else changes when you move from Chandigarh to Mohali
              </A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "exceptions",
      title: "When household goods shifting does need an e-way bill",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "New appliances bought for the new home",
              text: (
                <>
                  A new fridge, AC or sofa with a shop invoice is a fresh sale, not a used household effect. If the
                  bill is over ₹50,000 and the goods cross from Chandigarh into Punjab or Haryana, the seller generates
                  the e-way bill on the{" "}
                  <A href={EWAY_PORTAL} target="_blank" rel="noopener">
                    official e-way bill portal
                  </A>
                  . Easiest of all: ask the shop to deliver straight to the new address.
                </>
              ),
            },
            {
              title: "Shop stock and office goods",
              text: (
                <>
                  Stock for sale, office computers and machinery are business goods, so the normal ₹50,000 rule
                  applies and the business generates the bill. Keep them off the household packing list. Moving a
                  whole office? See{" "}
                  <A href={blogHref("weekend-office-move")}>the papers and plan for an IT Park office move</A>.
                </>
              ),
            },
            {
              title: "Gold and jewellery",
              text: "Jewellery is also in the Annexure (item 5), so it needs no e-way bill either. It still belongs in your own bag, not in a carton on the truck.",
            },
          ],
        },
      ],
    },
    {
      id: "costs",
      title: "Household shifting charges in Chandigarh: room, 1 BHK and 2 BHK",
      intro: (
        <>
          There is no e-way bill fee to add. These are the local rates Trans Cargo publishes for{" "}
          <A href="/household-shifting-services">full household shifting with packing and unpacking</A>: packing,
          loading, transport and unloading inside the tricity.
        </>
      ),
      blocks: [
        {
          kind: "table",
          caption: "Shifting charges from Chandigarh, 2026",
          head: ["Home size", "Within Chandigarh", "Chandigarh to Mohali", "Chandigarh to Panchkula"],
          rows: [
            ["Single room or PG", tri("Room or PG shifting"), MOHALI.room, tri("Room or PG shifting")],
            ["1 BHK flat", chd("1 RK / 1 BHK"), MOHALI.oneBhk, tri("1 BHK flat")],
            ["2 BHK flat", chd("2 BHK"), MOHALI.twoBhk, `${tri("2 or 3 BHK flat")}*`],
          ],
          footnote:
            "Indicative prices. *Panchkula's published band covers 2 and 3 BHK homes together. The final figure is confirmed in a written quote after a free survey.",
        },
        {
          kind: "cards",
          items: [
            {
              title: "Room shifting in Chandigarh",
              text: "A bed, a study table, a cooler and a few cartons fit in a small pickup. Students and PG residents moving from Sector 15 to Kharar or Zirakpur are the usual case, and the job takes a few hours.",
            },
            {
              title: "1 BHK flat shifting in Chandigarh",
              text: "One mini truck usually takes a 1 BHK. A Housing Board flat or an upper floor moving to Mohali or Panchkula is normally packed, moved and set up in a few hours on the same day.",
            },
            {
              title: "2 BHK flat shifting in Chandigarh",
              text: "A lightly furnished 2 BHK fits in a mini truck; a full one needs a bigger vehicle. Stairs with no lift, a society time window and full kitchen packing push the price toward the top of the band.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              When you hire packers and movers in Chandigarh, ask for the survey before the price, so the quote
              matches your real volume and floors. To see what moves a price within each band, read{" "}
              <A href={blogHref("what-does-it-actually-cost")}>how each charge in Chandigarh is worked out</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "E-way bill and household shifting questions: Chandigarh, Mohali, Panchkula",
  faqs: [
    {
      q: "Is an e-way bill required for household goods shifting from Chandigarh to Mohali?",
      a: "No. Used personal and household effects are listed in the Annexure to Rule 138(14) of the CGST Rules, so they need no e-way bill whatever their value. The truck should still carry a packing list, the mover's consignment note and your signed self-declaration that the goods are used and not for sale.",
    },
    {
      q: "Does the ₹50,000 e-way bill limit apply to used household goods?",
      a: "No. The ₹50,000 limit in Rule 138(1) applies to goods moved by GST-registered businesses for a sale or another business reason. Used household goods are exempt under sub-rule (14), so a family move from Chandigarh to Mohali or Panchkula needs no e-way bill even when the goods are worth several lakh.",
    },
    {
      q: "Do I need an e-way bill for a new fridge or AC when shifting house?",
      a: "Possibly. New goods with a shop invoice are a sale, not used household effects. If the invoice is over ₹50,000 and the goods cross from Chandigarh into Punjab or Haryana, the seller should generate the e-way bill. Asking the shop to deliver straight to the new home avoids the question.",
    },
    {
      q: "What documents should a household shifting truck carry from Chandigarh to Panchkula?",
      a: "A packing list signed by you and the mover, the mover's consignment note with both addresses, your self-declaration that the goods are used household effects, a copy of your ID and of the new home's rent or allotment papers, and the mover's quote or invoice.",
    },
    {
      q: "How much does 1 BHK shifting from Chandigarh to Mohali cost?",
      a: `A 1 BHK moving from Chandigarh to Mohali costs about ${words(MOHALI.oneBhk)} and a 2 BHK about ${words(MOHALI.twoBhk)}, depending on the amount of goods, floors, lift access and how far into Mohali you go. A single room costs about ${words(MOHALI.room)}. There is no e-way bill charge on top.`,
    },
  ],
};
