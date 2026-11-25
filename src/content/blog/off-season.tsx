import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { IMD_NORMALS } from "../cities/images";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Monthly temperature and rainfall: India Meteorological Department, climatological normals 1991 to 2020,
 *   Chandigarh station (same figures as src/content/cities/baddi.tsx). Annual total 1,038 mm; July to September
 *   703 mm (about 68 percent); November 5.2 mm, the driest month.
 * - Fog: Hindustan Times Chandigarh, 4 January 2025 (morning visibility about 40 m, two flights cancelled and
 *   about 25 delayed at Chandigarh); Outlook India, 29 December 2025 (dense to very dense fog over Punjab,
 *   Haryana and Chandigarh, flights and trains disrupted).
 * - Busy and quiet months, month-end demand and the 15 to 25 percent summer premium: this site's published copy
 *   (cost guide, /mohali "When to book" note) and the live version of this post (transcargomovers.in, checked
 *   2026-11-13: May and June peak, month-ends busy, monsoon and January to February quiet). Owner to confirm.
 * - Booking lead times: site FAQ (3 to 7 days local, about 2 weeks long distance; 10 to 14 days in busy months
 *   per /mohali).
 * - SERP check, "best time to shift house off season" (US-based search tool): results are mostly US mover blogs
 *   (Allied, Dumbo, MovingPlace) built on a US summer peak and US winters. None gives an Indian or tricity
 *   calendar, rainfall or fog data, or the month-end rental pattern. This post covers those.
 */

export const offSeason: BlogContent = {
  slug: "reasons-why-moving-during-the-off-season-in-chandigarh-saves-your-money",
  metaTitle: "Cheapest Time to Move in Chandigarh: Off-Season Guide",
  metaDescription:
    "Chandigarh's moving calendar month by month: when demand peaks, what monsoon and fog do to a move, and the quiet windows that cost less and run smoother.",
  h1: "The cheapest time to move in Chandigarh, month by month",
  lead: "The cheapest and easiest time to shift in Chandigarh is a mid-month weekday in November, February or early March, when demand for movers is low and the weather is dry and mild. April to June, October and the last week of every month are the busy periods, and in summer prices can run 15 to 25 percent higher. The monsoon and the foggy weeks of winter are also quiet, but they need a little more planning.",
  excerpt: "A month-by-month calendar of moving demand and weather in Chandigarh, and how to book the quiet windows.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/team.webp",
    alt: "The Trans Cargo moving crew in navy uniforms standing in front of their moving truck in Chandigarh",
  },

  sections: [
    {
      id: "calendar",
      title: "Chandigarh's moving calendar at a glance",
      intro: "Demand for movers in the tricity follows the school year, job postings and rent agreements. Weather decides how smooth the day itself is.",
      blocks: [
        {
          kind: "table",
          caption: "Moving demand and weather in Chandigarh by month",
          head: ["Month", "Demand for movers", "Weather on moving day", "Verdict"],
          rows: [
            ["January", "Low", "Coldest month, nights near 7°C, fog on some mornings", "Good, with a later start"],
            ["February and March", "Low, picking up late March", "Mild, 22°C to 28°C by day, little rain", "One of the best windows"],
            ["April", "High", "Warm, about 35°C by day", "Busy, book early"],
            ["May and June", "Peak", "Hottest months, close to 39°C by day", "Most expensive; load at dawn"],
            ["July to September", "Low", "Monsoon, the wettest months of the year", "Cheaper if the packing is rain-proof"],
            ["October", "High", "Dry and pleasant", "Busy, book 10 to 14 days ahead"],
            ["November", "Moderate", "Driest month, about 27°C by day", "The easiest weather of the year"],
            ["December", "Low to moderate", "Cool, fog from the second half", "Good, plan around fog"],
          ],
          footnote: "Demand is our own reading of the tricity market. Weather from IMD normals for Chandigarh, 1991 to 2020.",
        },
        {
          kind: "text",
          body: [
            <>
              Price follows the left-hand column. When every crew in the city is booked, movers have no reason to
              bargain and the good morning slots go first. In the quiet months the same team, truck and packing
              material cost less, and you get your pick of dates. If your dates are flexible, ask for{" "}
              <A href="/request-quote">a written quote for a mid-month moving date</A> in two different months and
              compare them.
            </>,
          ],
        },
      ],
    },
    {
      id: "peak",
      title: "Why April to June and every month-end cost more",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Summer is when families move. School admissions and the new session, job transfers and postings all
              land between April and June, so most of the year&apos;s household moves are squeezed into about ten
              weeks. Crews work back to back, trucks are booked days ahead, and prices can sit 15 to 25 percent above
              the quiet months. October is the second rush, once the rains are over.
            </>,
            <>
              The month-end works the same way on a smaller scale. Most rent agreements in the tricity start and end
              with the calendar month, so the last three or four days and the first two of the next month are crowded
              with flat-to-flat moves. In a high-rise society, several families can want the same service lift on the
              same morning. Between the 10th and the 20th the calendar is open, and that is where the better prices
              are.
            </>,
          ],
        },
        {
          kind: "note",
          title: "Weekdays help too",
          body: "Saturday and Sunday fill first because people do not want to take leave. A Tuesday to Thursday slot in the middle of the month is usually the easiest date to get and to negotiate on.",
        },
      ],
    },
    {
      id: "weather",
      title: "What the weather does to a move",
      intro: "The quiet months are quiet partly because of the weather. These are the normals for Chandigarh, and what they mean on the day.",
      blocks: [
        {
          kind: "climate",
          place: "Chandigarh",
          station: "Chandigarh",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Chandigarh)", href: IMD_NORMALS },
          max: [18.2, 22.6, 28.0, 34.6, 38.6, 37.7, 34.1, 33.2, 32.9, 32.0, 27.0, 22.1],
          min: [7.2, 10.4, 14.7, 20.3, 24.7, 26.7, 26.9, 26.2, 24.4, 18.4, 12.3, 8.0],
          rain: [37.8, 37.3, 27.4, 17.5, 26.8, 146.7, 275.6, 273.0, 154.6, 14.2, 5.2, 22.3],
          seasons: [
            { label: "Peak heat", months: [5, 6] },
            { label: "Monsoon", months: [7, 8, 9] },
          ],
          takeaway:
            "July to September bring about 700 mm of rain, two thirds of the year's total. November gets only 5 mm and averages 27°C by day, which makes it the most comfortable month to carry a house down the stairs.",
        },
        {
          kind: "cards",
          items: [
            {
              title: "Monsoon, July to September",
              text: "Rain rarely lasts all day, but a sudden shower during loading is the risk. Sofas and mattresses go in stretch film, cartons are taped on every seam, and the truck is loaded from a covered spot where one exists. Wooden furniture should not sit on wet ground.",
            },
            {
              title: "Fog, mid-December to January",
              text: "Dense fog can cut morning visibility to a few dozen metres. In early January 2025 it fell to about 40 metres at Chandigarh and flights were cancelled. For a local move we start a little later; for a highway move we plan the drive for daylight.",
            },
            {
              title: "Heat, May and June",
              text: "Days average close to 39°C. Loading starts at dawn, the crew takes water breaks, and candles, medicines, vinyl records and anything that melts or spoils travel with you in the car.",
            },
          ],
        },
      ],
    },
    {
      id: "windows",
      title: "The cheapest windows to book in the tricity",
      blocks: [
        {
          kind: "checklist",
          items: [
            "November, from the second week: the October rush is over, it is dry, and days are mild.",
            "February and early March: quiet before the summer season, with comfortable weather.",
            "Mid-December to January: low demand. Accept a later start on foggy mornings.",
            "July to mid-September: low demand. Ask for full rain packing and pick a dry-looking day.",
            "Any month, the 10th to the 20th on a weekday: the simplest way to pay less without changing months.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If your lease forces a month-end date but the new flat is not free until later, you can split the move:
              shift out on the date you must, and keep the goods in{" "}
              <A href="/warehousing-services">a few weeks of storage while you wait for a quieter date</A>. Weigh the
              storage charge against the saving before you choose this. For a sense of the base rates you are
              comparing against, see{" "}
              <A href={blogHref("what-does-it-actually-cost")}>typical tricity rates for each home size</A>. Moving
              up to the hills instead? There the calendar runs on apple trucks and tourists, so check{" "}
              <A href={blogHref("best-time-to-move-to-kullu")}>the best months to shift house to Kullu or Manali</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "booking",
      title: "How to lock in an off-season date",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Give a range of dates",
              text: "Give the mover a range, such as any weekday from the 12th to the 18th. A flexible customer gets the slot that suits the crew, and that is where a better price comes from.",
            },
            {
              title: "Ask for the survey early",
              text: "In quiet months a free survey can usually be done within a day or two. The written quote then fixes the price before the busy season starts.",
            },
            {
              title: "Book ahead even in the off-season",
              text: "Three to seven days is enough for a local move in a quiet month. For a long-distance move, or anything in April to June or October, give it two weeks.",
            },
            {
              title: "Tell the society and the landlord",
              text: "Book the service lift at both ends for the agreed day, and check that the society allows moves on weekdays during working hours.",
            },
            {
              title: "Plan for the season",
              text: "In the monsoon ask how furniture will be protected from rain. In winter agree a later start time. In summer, ask for a dawn start.",
            },
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about the best time to move in Chandigarh",
  faqs: [
    {
      q: "Which is the cheapest month to shift house in Chandigarh?",
      a: "November, February and early March are usually the cheapest, because demand for movers is low and the weather is dry and mild. July to September and mid-December to January are also quiet. Whatever the month, a weekday between the 10th and the 20th costs less than a weekend or a month-end date.",
    },
    {
      q: "How much more does moving cost in the peak season in Chandigarh?",
      a: "Between April and June, when school admissions and job transfers bunch together, moving charges in the tricity can be 15 to 25 percent higher than in the quiet months. Month-end dates and weekends also cost more, because rent agreements end then and crews are fully booked.",
    },
    {
      q: "Is it safe to shift house during the monsoon in Chandigarh?",
      a: "Yes, with the right packing. July and August each bring over 270 mm of rain in Chandigarh, so sofas and mattresses should be wrapped in stretch film, cartons taped on every seam, and wooden furniture kept off wet ground. Rain rarely lasts all day, so loading can usually be timed around it.",
    },
    {
      q: "Does winter fog affect moving day in Chandigarh?",
      a: "It can delay the start. From mid-December to January, dense fog sometimes cuts morning visibility in Chandigarh to under 100 metres. Local moves simply start later in the morning. For a highway move to Delhi or Himachal, the drive is planned for daylight hours when visibility has improved.",
    },
    {
      q: "How early should I book movers for an off-season date?",
      a: "Three to seven days ahead is usually enough for a local move in a quiet month. For a long-distance move, or any date in April to June or October, book about two weeks ahead. Asking for the survey early lets you fix the price in writing before demand rises.",
    },
  ],
};
