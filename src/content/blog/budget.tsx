import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Local rates: PRICING in src/lib/site.ts (1 RK / 1 BHK, 2 BHK, 3 BHK) and TRICITY_PRICES in
 *   src/content/cities/pricing.ts (room or PG shifting). Intercity 1 BHK to Delhi: the cost guide's table.
 * - Stair charge of ₹200 to ₹500 a floor and the 15 to 25 percent summer premium: the cost guide, which took them
 *   from the live site. Confirm with the owner.
 * - Mini truck for a 1 BHK or small 2 BHK, and Tuesday to Thursday as cheaper days: the live version of this post
 *   (transcargomovers.in, checked 2026-11-13). Confirm with the owner.
 * - SERP check, "cheap packers and movers Chandigarh budget shifting" (search tool is US-based): AssureShift's
 *   Chandigarh price guide (updated 5 June 2026) and its "reduce shifting charges" blog, Orissa Post "7 tips to
 *   reduce packers and movers charges" (about Feb 2024). They list generic tips (declutter, off-season, compare
 *   quotes). None maps a real rate card onto a fixed budget, says which home sizes fit it, or covers lift booking,
 *   vehicle size, selling versus moving, or the bike on a small move. This post does.
 */

export const budgetMove: BlogContent = {
  slug: "moving-on-a-budget--shifting-in-chandigarh-under-rupees-10000",
  metaTitle: "Shifting in Chandigarh Under ₹10,000: Budget Moving Tips",
  metaDescription:
    "Which tricity moves fit under ₹10,000, what pushes a small move over it, and how to cut the bill: what to sell, what to self-pack, timing and the lift.",
  h1: "Moving on a budget: shifting in Chandigarh under ₹10,000",
  lead: "A PG room, a 1 RK, a 1 BHK and a lightly furnished 2 BHK can all be moved inside the Chandigarh tricity for less than ₹10,000. A room costs about ₹1,500 to ₹4,000 and a 1 BHK about ₹4,000 to ₹8,000, so they fit easily. A 2 BHK runs ₹7,000 to ₹12,000, and for that flat the tactics below decide which side of ₹10,000 you land on.",
  excerpt: "Which small moves fit under ₹10,000 in the tricity, what pushes them over, and the tactics that keep the bill down.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/household-shifting.webp",
    alt: "Two Trans Cargo movers in navy uniforms carrying packed cartons through an apartment",
  },

  sections: [
    {
      id: "what-fits",
      title: "Which moves fit under ₹10,000",
      intro: "Start with the rate for your home size. These are the local figures we publish, with packing, loading, transport and unloading included.",
      blocks: [
        {
          kind: "table",
          caption: "Local shifting rates in the Chandigarh tricity against a ₹10,000 budget",
          head: ["Move", "Our local rate", "Under ₹10,000?"],
          rows: [
            ["Single room or PG", "₹1,500 – ₹4,000", "Yes, with room to spare"],
            ["1 RK or 1 BHK", "₹4,000 – ₹8,000", "Yes, across the whole range"],
            ["2 BHK", "₹7,000 – ₹12,000", "Yes for a light flat with a lift; a full one goes over"],
            ["3 BHK", "₹10,000 – ₹16,000", "No"],
            ["1 BHK to Delhi", "₹8,000 – ₹18,000", "Only a very light load"],
          ],
          footnote: "Indicative 2026 prices. The final figure is confirmed in a written quote after a survey.",
        },
        {
          kind: "text",
          body: [
            <>
              A student booking{" "}
              <A href="/room-shifting-in-chandigarh">PG or single-room shifting from Sector 15</A> or a couple in a 1
              BHK in Zirakpur is already inside the budget and only has to stay there. The 2 BHK is the borderline
              case.
              Two flats of the same size can sit ₹4,000 apart because one has a lift, half the furniture and a
              mid-month date. Everything in this guide is about moving a small home into the bottom half of its range.
              If you want to see what the service covers first, read about{" "}
              <A href="/household-shifting-services">packing and moving a PG room, 1 RK or small flat</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "over-budget",
      title: "What pushes a small move over ₹10,000",
      intro: "When a small move goes over budget, it is usually because of extras nobody counted when the quote was taken.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Stairs with no lift",
              text: "Some movers add ₹200 to ₹500 for each floor carried by hand. A third floor in an older block of Mohali or Panchkula can add ₹1,500 on its own.",
            },
            {
              title: "Appliances on the wall",
              text: "Taking down a split AC, a geyser or a wall-mounted TV and fitting it again is planned and priced at the quote stage. Two ACs can cost more than the cartons.",
            },
            {
              title: "A second trip",
              text: "If the goods do not fit in one load, the truck comes back or a second one is sent. Both cost more than a slightly larger vehicle on the first run.",
            },
            {
              title: "The wrong dates",
              text: "Month-ends are busy because rental agreements end with the month, and April to June brings transfers and admissions. Summer prices can be 15 to 25 percent higher.",
            },
            {
              title: "Things added on the day",
              text: "A quote is priced on the list you gave. A cooler, a shoe rack and a dozen extra cartons that appear on moving day are added to the bill.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Say a 2 BHK on a third floor with no lift is quoted at ₹9,000. Three floors at ₹500 take it to ₹10,500,
              and the bedroom AC has not come down yet. Use the lift wherever one works, ask for the AC to be quoted as
              its own line so you can decide about it, and list every item. Our
              guide on{" "}
              <A href={blogHref("what-does-it-actually-cost")}>what each part of a moving bill pays for</A> explains the
              rest of the line items.
            </>,
          ],
        },
      ],
    },
    {
      id: "sell-first",
      title: "Cut the volume first: what to sell, give away or leave behind",
      intro: "Volume decides the truck and the size of the crew, so it is the biggest lever you have. Go through the home a week before the survey, not the night before the move.",
      blocks: [
        {
          kind: "checklist",
          title: "Usually cheaper to sell or give away than to move",
          items: [
            "Particle-board wardrobes and beds that have already been taken apart once. They often do not survive a second time.",
            "An old desert cooler you plan to replace anyway. It is bulky and fills truck space out of all proportion to its value.",
            "Mattresses past their best. They take up a full corner of a small truck.",
            "Old newspapers, cartons, bottles and scrap metal. A kabadiwala will collect them and pay by weight.",
            "Curtains, rods and kitchen racks cut to the old flat. Ask the landlord if the next tenant wants them.",
            "Gym equipment and a second fridge you rarely use. These are heavy, awkward items that add time and labour.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If replacing an item at the new place would cost less than the truck space and handling it takes, sell
              it. Listing furniture on OLX or Facebook Marketplace two weeks before the date gives buyers time to come
              and collect. Whatever is still unsold on the last weekend can go to a kabadiwala or to someone in the
              building who can use it.
            </>,
          ],
        },
      ],
    },
    {
      id: "self-pack",
      title: "What to pack yourself and what to leave to the packers",
      intro: "Packing is labour and material. Doing the easy part yourself saves both, as long as you leave the breakable part to people who do it daily.",
      blocks: [
        {
          kind: "table",
          caption: "Self-packing on a budget move",
          head: ["Item", "Pack it yourself?", "How"],
          rows: [
            ["Clothes", "Yes", "Suitcases, travel bags and duffels you already own. No cartons needed."],
            ["Books and papers", "Yes", "Small cartons only, so each one stays easy to lift."],
            ["Bedding and linen", "Yes", "Big bags or old bedsheets tied at the corners."],
            ["Steel utensils", "Yes", "Nest them, wrap lids in a towel, and tape the carton shut."],
            ["Crockery and glass", "No", "Wrapping each piece takes material and practice. Breakage costs more than the saving."],
            ["TV and electronics", "No", "Needs foam, bubble wrap and a rigid layer."],
            ["Fridge and washing machine", "Prepare only", "Defrost and dry the fridge the day before. Drain the machine."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Tell the mover at the survey that you will pack these items yourself, and ask for the quote to show it.
              A quote that stays the same whether you pack or not leaves your effort unpaid. Pack and seal everything
              before the crew arrives, because a team waiting for you to finish a cupboard is being paid to wait. Still
              deciding between self-shifting and a full crew? See our{" "}
              <A href={blogHref("packers-and-movers-chandigarh-vs-diy")}>
                cost and safety breakdown of DIY shifting vs Chandigarh movers
              </A>
              .
            </>,
          ],
        },
        {
          kind: "note",
          title: "Where not to save",
          body: "Keep the written quote, professional packing for fragile things, and transit insurance. These are the parts that protect you when something goes wrong, and a single broken TV costs more than all three.",
        },
      ],
    },
    {
      id: "moving-day",
      title: "Plan the day so nobody waits and the truck goes once",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Pick a mid-month weekday",
              text: "Tuesday to Thursday between the 10th and the 20th is the quietest stretch. Movers have more trucks free, so there is more room on price.",
            },
            {
              title: "Book the lift and the parking",
              text: "Societies in Zirakpur, Mohali and New Chandigarh often fix moving hours and want notice to reserve the lift. Ask both societies, and keep a spot near the gate free for the truck.",
            },
            {
              title: "Give the full list, so the right truck comes",
              text: "A PG room fits in a small pickup. A 1 BHK or a light 2 BHK usually fits in one mini truck. An accurate list means one trip in the right vehicle.",
            },
            {
              title: "Sort the bike",
              text: "On a local move, ride it across yourself. Going to another city, have it packed and loaded on the same booking and the same truck as the household goods.",
            },
            {
              title: "Check the goods before the crew leaves",
              text: "Open the boxes marked fragile, look at the furniture and sign only when you are satisfied.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If your move is to another city, ask about{" "}
              <A href="/bike-transportation-services">sending your bike on the same truck as your goods</A>. If your
              date can shift by a few weeks, our guide to the{" "}
              <A href={blogHref("reasons-why-moving-during-the-off-season")}>
                quieter months when movers charge less
              </A>{" "}
              shows when to aim for.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about shifting on a budget in Chandigarh",
  faqs: [
    {
      q: "Can I shift a 1 BHK in Chandigarh for under ₹10,000?",
      a: "Yes. A local 1 BHK move inside the Chandigarh tricity typically costs ₹4,000 to ₹8,000 with packing, loading, transport and unloading included. Staying in that range depends on the amount of goods, the floor and lift access, and avoiding month-end and summer dates, when demand and prices go up.",
    },
    {
      q: "How much does it cost to shift a PG room in Chandigarh?",
      a: "Shifting a single room or PG within the tricity usually costs ₹1,500 to ₹4,000, depending on how many items there are and the floor at each end. A bed, a table, a cooler and a few cartons sit near the lower end. Ask for a written quote even for a small move.",
    },
    {
      q: "Is a 2 BHK move in Chandigarh possible under ₹10,000?",
      a: "Often, if the flat is lightly furnished. Local 2 BHK moves cost ₹7,000 to ₹12,000, so a home with few large pieces, a working lift and a mid-month weekday date can land under ₹10,000. Stairs, appliance removal and a second truck trip are what usually push it over.",
    },
    {
      q: "Does packing my own things reduce the moving cost?",
      a: "It can. Clothes, books, linen and steel utensils are easy to pack yourself and save the packers time and material. Ask the mover to show the saving in the written quote. Leave crockery, glass, the TV and large appliances to trained packers, because breakage costs more than the packing you saved.",
    },
    {
      q: "Should I skip transit insurance to save money on a small move?",
      a: "It is a poor place to save. Transit insurance covers loss or damage on the road, and one broken TV or fridge costs more than the cover. Ask what it includes and how a claim is made, and cut the bill through volume, self-packing and the moving date instead.",
    },
  ],
};
