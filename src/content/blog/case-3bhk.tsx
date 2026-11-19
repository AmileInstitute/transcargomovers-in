import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - The job itself (Sector 35 3 BHK, family of four on a job transfer to Pune, possession due the same day,
 *   survey the evening before, crew of two senior packers, four loaders and one supervisor, one 24-foot truck,
 *   6 am start, loading from 10 am with over 60 percent packed, 30-minute lunch at 1 pm, truck out at 2:30 pm,
 *   eight and a half hours, wardrobe dismantled to clear the bedroom door, balcony plants in open crates,
 *   cartons labelled by room): the live version of this post (transcargomovers.in, checked 2026-11-13).
 *   Owner to confirm every detail. The customer's name is left out on purpose.
 * - Local moves usually done in one day, unloading, reassembly and unpacking: /household-shifting-services.
 * - SERP check, "move 3BHK in one day" (US-based search tool): results are mover blogs giving hour ranges
 *   (loading 2.5 to 4 hours, unloading 2 to 3 hours) and claims that packing a 3 BHK takes days. None shows a real
 *   timeline, a crew split by task, a loading order, or what typically breaks a one-day plan. This post does.
 */

export const oneDay3bhk: BlogContent = {
  slug: "we-moved-a-3bhk-in-chandigarh-in-one-day-here-is-how",
  metaTitle: "Moving a 3 BHK in One Day: How the Day Is Planned",
  metaDescription:
    "How a full 3 BHK in Chandigarh was packed and loaded in one day: the survey, the crew, the hour-by-hour plan, the loading order and what can break it.",
  h1: "How we moved a 3 BHK in Chandigarh in one day",
  lead: "A full 3 BHK can be packed, loaded and on the road in one working day if the survey is done the evening before and the crew is big enough to pack and dismantle at the same time. On the Sector 35 job described here, seven people started at 6 am and the truck left at 2:30 pm. This post walks through that day hour by hour, and the things that would have stretched it to two.",
  excerpt: "Hour by hour, how a seven-person crew packed and loaded a Sector 35 3 BHK in a single day, and what makes that possible.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/household-shifting.webp",
    alt: "Two Trans Cargo movers in navy uniforms carrying packed cartons through an apartment",
  },

  sections: [
    {
      id: "job",
      title: "The job: a Sector 35 flat that had to be empty by evening",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A family of four in a three-bedroom flat in Sector 35 had a job transfer to Pune, effective in eight
              days. The landlord wanted possession back on a fixed day, so everything had to be packed, loaded and out
              of the flat between morning and afternoon.
            </>,
            <>
              Most of our{" "}
              <A href="/household-shifting-services">full-day 3 BHK home shifting with a packing crew</A> runs to a
              similar plan. A local move adds unloading and setting up at the other end on the same day. A long-distance
              move like this one ends when the truck leaves, and delivery happens on the date in the quote.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "The day at a glance",
          head: ["Time", "Stage", "What was happening"],
          rows: [
            ["Evening before", "Survey", "The team lead walked through every room, listed the large pieces and planned the order of work."],
            ["6:00 am", "Crew arrives", "Seven people with all the cartons, wrap and tools. Work starts as soon as the material is off the truck."],
            ["10:00 am", "Loading begins", "More than 60 percent of the flat is packed. Heavy furniture and appliances go into the truck first."],
            ["1:00 pm", "Lunch and sweep", "A 30-minute break, then a room-by-room check for anything left in cupboards and lofts."],
            ["2:30 pm", "Truck leaves", "Eight and a half hours after the crew arrived. The flat is handed back the same day."],
          ],
        },
      ],
    },
    {
      id: "crew",
      title: "The crew and the truck",
      intro: "The size of the team, and how it is split, decides whether a 3 BHK fits into one day.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Two senior packers",
              text: "They handle the kitchen, decorative crockery, framed artwork, glass trophies and the TV. Fragile packing is slow and cannot be rushed, so it starts first thing.",
            },
            {
              title: "Four loaders",
              text: "Until loading starts, they dismantle beds and wardrobes, wrap the sofa and mattresses, and carry sealed cartons to the door as each room finishes.",
            },
            {
              title: "One supervisor",
              text: "Keeps the inventory, checks labels, decides what goes on the truck next, and is the one person the family deals with all day.",
            },
            {
              title: "One 24-foot truck",
              text: "Sized at the survey so the whole flat went in one load. A truck that is too small means a second trip, and that alone can cost the day.",
            },
          ],
        },
      ],
    },
    {
      id: "timeline",
      title: "How the day runs, step by step",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Survey the evening before",
              text: "The survey on this job was at about 7:45 pm the day before. It found the one problem of the day in advance: the master bedroom wardrobe would not pass through the door in one piece, so it was planned for dismantling.",
            },
            {
              title: "Pack the slow rooms first",
              text: "The kitchen and anything glass are packed first, because they take the longest. Bedrooms follow, then the living room. Every carton is labelled with its room: Kitchen, Master Bedroom, Kids Room A, Kids Room B, Living Room, and Fragile on every side where it applies.",
            },
            {
              title: "Dismantle in parallel",
              text: "While the packers work, the loaders take apart the beds, the wardrobe and the sofa. Screws and fittings go into bags taped to the panel they came from.",
            },
            {
              title: "Load heavy first, fragile last",
              text: "Fridge, washing machine and the large furniture panels go in first, against the front wall of the truck. Then cartons, heaviest at the bottom. Mattresses fill the gaps. Fragile cartons and the balcony plants, which travelled in open crates, go in last.",
            },
            {
              title: "Sweep every room",
              text: "Before the truck closes, the supervisor and a family member open every cupboard, loft and drawer. This is when the forgotten bag on top of a wardrobe turns up.",
            },
            {
              title: "Unload and set up (on a local move)",
              text: "When the new home is in the tricity, the same crew unloads, puts beds and wardrobes back together, and unpacks the rooms you need on the first night.",
            },
          ],
        },
      ],
    },
    {
      id: "possible",
      title: "What makes a one-day move possible",
      blocks: [
        {
          kind: "checklist",
          items: [
            "A survey before the day, so the truck size, crew and problem items are known.",
            "Enough people to pack and dismantle at the same time.",
            "An early start. On this job the crew arrived at 6 am.",
            "A family that has already sorted what is not coming, so nobody stops to decide.",
            "Valuables, documents and the first-night bag kept aside before the crew arrives.",
            "Parking for the truck close to the stairs or the lift, agreed with neighbours.",
            "One person from the family available all day to answer questions.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The kitchen is usually the room that decides whether the day ends on time. If you want to make a start
              on it yourself, read about{" "}
              <A href={blogHref("how-to-pack-and-move-a-full-kitchen")}>packing a kitchen the night before moving day</A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "breaks",
      title: "What turns a one-day move into two",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Goods that were not in the survey",
              text: "A storeroom full of things, a second fridge on the terrace, a loft nobody mentioned. Each adds packing time and truck space.",
            },
            {
              title: "Appliances still on the wall",
              text: "Split ACs, geysers and wall-mounted TVs need to be taken down. If this has not been planned at the quote stage, it holds up the rooms around them.",
            },
            {
              title: "Lift or parking trouble",
              text: "A society service lift that is not booked, or a truck that has to park 100 metres away, can add hours. Older sectors often mean upper floors carried by staircase.",
            },
            {
              title: "Packing that is half done",
              text: "Cartons packed by the family but left open, or half-filled, all have to be checked and repacked. Either leave packing to the crew or finish and seal what you start.",
            },
          ],
        },
        {
          kind: "note",
          title: "When one day is the wrong plan",
          body: "If the house holds a lot of glass, antiques or a large book collection, packing on the day before and loading on moving day is often calmer and costs about the same. Ask for both options when you get the quote.",
        },
        {
          kind: "text",
          body: [
            <>
              If the flat has to be empty before the next home is ready, the goods can go into storage for the gap.
              For timing the move to a quieter part of the month, see{" "}
              <A href={blogHref("reasons-why-moving-during-the-off-season")}>which weeks of the year are easiest to book</A>
              .
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving a 3 BHK in one day",
  faqs: [
    {
      q: "Can a 3 BHK be shifted in one day in Chandigarh?",
      a: "Yes, for most homes. With a survey the evening before and a crew of around seven, a 3 BHK can be packed and loaded in about eight and a half hours. On a local move, unloading and reassembly at the new home follow the same day. Homes with a lot of glass or antiques may be better over two days.",
    },
    {
      q: "How many packers are needed for a 3 BHK move?",
      a: "On the one-day Sector 35 job in this post, the crew was seven: two senior packers for fragile items and the kitchen, four loaders who dismantled furniture and carried, and one supervisor. Fewer people can do the job, but packing and dismantling then happen one after the other, and the day gets longer.",
    },
    {
      q: "What size truck does a 3 BHK need?",
      a: "It depends on the furniture more than the number of rooms. The 3 BHK in this post fitted into one 24-foot truck in a single load. A home with extra wardrobes, a second fridge or gym equipment may need more space, which is why the truck is chosen at the survey.",
    },
    {
      q: "What should I do before the packers arrive for a one-day move?",
      a: "Sort out what you are not taking, empty and defrost the fridge, drain the washing machine, keep valuables and documents in your own bag, and pack a first-night bag. Book the service lift at both ends and make sure the truck can park close to your entrance.",
    },
    {
      q: "What usually delays a one-day house move?",
      a: "Goods that were not shown at the survey, ACs and wall TVs that nobody planned to take down, a society lift that was not booked, and a truck that cannot park near the door. Half-packed cartons left open by the family also slow things, because each one has to be checked and repacked.",
    },
  ],
};
