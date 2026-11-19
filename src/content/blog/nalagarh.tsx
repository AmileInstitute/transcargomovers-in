import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Live version of this post (transcargomovers.in): intent (relocation guide covering residential and industrial
 *   moves). Prose not reused; no prices on it.
 * - Nalagarh: about 49 km from Chandigarh by the Punjab-side roads, about 57 km on NH-105 via Pinjore and Baddi;
 *   9 wards; about 370 m; Medical Device Park at Manjholi; Nalagarh-Lakhanpur-Jhirra-Chandigarh road under
 *   construction (The Tribune, 5 Aug 2025). All as cited on /nalagarh.
 * - NH-105 Pinjore-Baddi-Nalagarh: launched Apr 2022, due Sep 2024; contractor left after about 45% in 39 months;
 *   re-tender bid deadline extended to 11 Dec 2025; over 20,000 vehicles a day; BBN belt over 90% of Himachal's
 *   industrial activity; 17.37 km of the corridor in Himachal (The Tribune, 3 Dec 2025, "Fresh delay, higher costs
 *   hit NH-105 four-laning project").
 * - Charnia and Kiratpur bridges reopened Aug 2025, giving a continuous four-lane stretch of about 6 to 7 km
 *   (The Tribune, 3 Aug 2025, "Smoother rides ahead as NH-105 gets lifeline").
 * - Proposed 300-acre industrial area at Gheer, Nalagarh, under study by a Cabinet sub-committee (The Tribune,
 *   25 Sep 2025).
 * - Evening journeys Baddi-Nalagarh over an hour, trucks parked along the road (The Tribune, as cited on /nalagarh).
 * - Climate: IMD normals 1991-2020, Chandigarh station (May max 38.6°C; Jul and Aug over 270 mm), as on /nalagarh.
 * - SERP check (US-based search tool), "relocating to Nalagarh industrial area housing guide": no relocation guide
 *   ranks; results are Tribune news, BBN planning documents and a property listing page. Gaps covered here: where to
 *   live relative to the plant, the commute on NH-105, what to move versus buy, and a checklist.
 */

export const nalagarhGuide: BlogContent = {
  slug: "packers-and-movers-in-nalagarh--a-complete-relocation-guide",
  metaTitle: "Relocating to Nalagarh for Work: Housing, Commute, Checklist",
  metaDescription:
    "Moving to Nalagarh for a job in the BBN industrial belt: where to live, the NH-105 commute, what to move or buy locally, timing and a relocation checklist.",
  h1: "Relocating to Nalagarh for work: a complete guide",
  lead: "If you are moving to Nalagarh for a job in the Baddi-Barotiwala-Nalagarh industrial belt, choose your house by its distance from the plant gate. The 17 km of NH-105 between Nalagarh and Baddi is still being four-laned and can take over an hour in the evening. Rent near your work, bring only what you need for the first year or two, and load in the morning.",
  excerpt:
    "Where to live, how the NH-105 commute works, what to bring and what to buy locally when you move to Nalagarh for an industrial job.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/quote-mover-boxes.webp",
    alt: "Trans Cargo mover carrying cartons up the ramp into a moving truck",
  },

  sections: [
    {
      id: "first-decision",
      title: "Start with the plant gate, not the house",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              The Baddi, Barotiwala and Nalagarh belt carries more than 90 percent of Himachal&apos;s industrial
              activity, and its plants are spread along a single highway. A unit at the Nalagarh end and a unit near
              Baddi are only 17 km apart on the map, but on a weekday evening that stretch can be the slowest part of
              your day. Before you look at a single flat, find out exactly where your plant is and what shift you
              will work.
            </>,
            <>
              Nalagarh itself is a small town of nine wards around an old fort, at about 370 m. More units are on the
              way: the state&apos;s Medical Device Park at Manjholi, and a proposed 300-acre industrial area at Gheer
              that a Cabinet sub-committee was studying in September 2025. When you are ready to book the move, see{" "}
              <A href="/nalagarh">house moves into Nalagarh town and its nine wards</A> for local rates.
            </>,
          ],
        },
      ],
    },
    {
      id: "housing",
      title: "Finding a place to live",
      intro: "Four realistic choices, each with a different trade-off.",
      blocks: [
        {
          kind: "table",
          caption: "Where people working in the Nalagarh area live",
          head: ["Where", "Suits", "Trade-off"],
          rows: [
            ["Nalagarh town", "Staff at units on the Nalagarh side, families who want a settled town with a market and schools", "Older houses near the fort and bazaar sit on narrow lanes; newer colonies on the edge have easier access."],
            ["Baddi side", "Staff whose plant is nearer Baddi or Barotiwala", "Plenty of rented flats and rooms near the plants, but a daily trip on NH-105 if you work in Nalagarh."],
            ["Villages towards Ropar", "People who drive and want more space", "A longer drive, and fewer shops and services nearby."],
            ["Chandigarh, Kharar or Pinjore", "Families who keep children in tricity schools", "A long daily commute; workable only with a company bus or a flexible shift."],
          ],
        },
        {
          kind: "checklist",
          title: "Before you sign a rent agreement",
          items: [
            "Drive from the house to the plant at your shift time, once in the morning and once in the evening.",
            "Ask the landlord about water supply hours and whether there is power backup.",
            "See the approach road after rain if you can. Nullahs on the belt's roads run high in July and August.",
            "Ask HR whether the company has a staff bus, and where it stops.",
            "Keep ID copies and your offer letter ready for the agreement.",
          ],
        },
      ],
    },
    {
      id: "commute",
      title: "The commute on NH-105",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              NH-105 runs from Pinjore through Baddi to Nalagarh and carries more than 20,000 vehicles a day. Its
              four-laning began in April 2022 and was due in September 2024, but the contractor left with about 45
              percent done. The National Highways Authority re-tendered the remaining work, and in December 2025 the
              bid deadline had been pushed back for the third time. Two rebuilt bridges at Charnia and Kiratpur did
              open in August 2025, giving about 6 to 7 km of continuous four-lane road.
            </>,
            <>
              In practice, mornings move better than evenings, and trucks parked along the road slow things further.
              A two-wheeler lets you pick your own timing around the traffic. If you have one in another city,{" "}
              <A href="/bike-transportation-services">send your bike ahead for the daily ride to the plant</A> so it
              is waiting when you join. On the Punjab side, a new road from Nalagarh through Lakhanpur and Jhirra
              towards Chandigarh was under construction in 2025, a second way in for people who live in the tricity.
            </>,
          ],
        },
      ],
    },
    {
      id: "move-or-buy",
      title: "What to move and what to buy locally",
      intro: "A first posting in the belt is often for a year or two. Move what is costly to replace, and leave bulky, cheap things behind.",
      blocks: [
        {
          kind: "table",
          caption: "Move it or buy it in Nalagarh",
          head: ["Item", "Our suggestion", "Why"],
          rows: [
            ["Fridge, washing machine, TV", "Move", "Costly to replace, and easy to pack and insure."],
            ["Air conditioner and cooler", "Move, or buy before May", "May averages close to 39°C on the nearest station's records. You will want cooling from the first summer."],
            ["Beds and a good mattress", "Move", "Sleep matters on shift work, and a good mattress is expensive."],
            ["Heavy old wardrobes and showcases", "Leave or sell", "A smaller rented home may have no room for them, and they are costly to carry."],
            ["Plastic chairs, buckets, cheap racks", "Buy locally", "They cost more to pack and carry than to replace."],
            ["Furniture for company quarters", "Ask HR first", "Furnished quarters can make most of a household load unnecessary."],
          ],
        },
      ],
    },
    {
      id: "timing",
      title: "Timing the move day around the highway",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Load in the morning",
              text: "A truck that leaves the old house early gets onto NH-105 before the evening build-up between Baddi and Nalagarh.",
            },
            {
              title: "Avoid the joining day",
              text: "Move in two or three days before you join, so the first shift is not also unpacking day.",
            },
            {
              title: "Keep a spare day in the monsoon",
              text: "July and August bring over 270 mm of rain a month, and nullahs on the belt's roads run high.",
            },
            {
              title: "Arrange gate passes",
              text: "For staff quarters inside a unit, ask the plant for the vehicle pass and entry time before the truck leaves.",
            },
          ],
        },
      ],
    },
    {
      id: "checklist",
      title: "Relocation checklist for Nalagarh",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Confirm the plant location, your shift and the joining date.",
            "Shortlist two or three houses and test the commute at shift time.",
            "Ask HR about staff transport, furnished quarters and whether the company pays for the move.",
            "Sort the household into move, sell and buy-there lists.",
            "Book the move one to two weeks ahead and ask for a morning loading slot.",
            "Send the bike or car ahead, or with the household.",
            "Carry ID, the offer letter, the rent agreement and valuables with you.",
            "In the first week, note the meter readings and update your address with the bank and employer.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If your company is paying for the move or your plant is in Baddi, read{" "}
              <A href={blogHref("relocating-to-baddi")}>a first-month guide for staff joining Baddi plants</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about relocating to Nalagarh",
  faqs: [
    {
      q: "Where should I live if I work in the Nalagarh industrial area?",
      a: "Live on the same side of the belt as your plant. If the unit is near Nalagarh, rent in the town or its newer colonies; if it is near Baddi or Barotiwala, live there. The 17 km of NH-105 between the two towns is slow in the evening while its four-laning remains unfinished.",
    },
    {
      q: "How long does it take to travel from Baddi to Nalagarh?",
      a: "The two towns are about 17 km apart on NH-105. In the morning the trip is short, but The Tribune has reported evening journeys of more than an hour, made worse by trucks parked along the road and the unfinished four-laning, which was re-tendered after the contractor left.",
    },
    {
      q: "Should I move my furniture to Nalagarh or buy there?",
      a: "Move appliances, beds, mattresses and anything costly to replace. Leave or sell heavy old wardrobes and cheap items such as plastic chairs and racks, which cost more to pack than to buy again. Ask HR first if the company offers furnished quarters.",
    },
    {
      q: "Is Nalagarh hot in summer?",
      a: "Yes. At about 370 m Nalagarh has the climate of the plains. On the nearest long-record station, Chandigarh, May averages close to 39°C by day, and July and August bring over 270 mm of rain each. There is no snow in winter.",
    },
    {
      q: "Can I commute to Nalagarh from Chandigarh?",
      a: "Some people do, but it is a long daily trip of about 49 km by the Punjab-side roads or 57 km on NH-105 through Pinjore and Baddi. It works best with a company bus or a shift that avoids evening traffic. A new Nalagarh to Lakhanpur road towards Chandigarh was being built in 2025.",
    },
  ],
};
