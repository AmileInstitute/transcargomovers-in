import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Distances to tricity, Himachal and Punjab/Haryana towns: src/lib/cities.ts (approximate road km).
 * - Other road distances from Chandigarh: Delhi about 245 km (Holidify 244 km, Savaari 245 km); Amritsar about
 *   230 km (Holidify 229 km); Ludhiana about 100 km (Himachal tourism chart 96 km, Holidify 107 km); Jaipur about
 *   510 km (Chandigarh Tourism 507 km); Mumbai about 1,600 km (Cleartrip 1,591 km, Holidify 1,672 km);
 *   Bengaluru about 2,400 km (FabHotels 2,422 km). Sources differ by route, so figures are rounded.
 * - Truck daily distance: SaveLIFE Foundation and Mahindra survey of 1,200+ truck drivers (2020, via Autocar Pro),
 *   about 12 hours and 417 km of driving a day; Business Today (May 2018), citing the road transport ministry,
 *   about 225 km a day before GST and a 300 to 325 km target after it.
 * - Mohali Airport Road heavy vehicle ban, 8 am to 11 am and 5 pm to 8 pm: The Tribune, 4 August 2025.
 * - Delhi goods vehicle peak-hour restrictions: Delhi Traffic Police notification of 1 July 2024 (light, medium and
 *   heavy goods vehicles), as summarised in search results; check current timings before a Delhi delivery.
 * - Same-day local moves subject to availability, call early, book 3 to 7 days ahead locally and about 2 weeks for
 *   long distance, 1 BHK in a few hours and 3 BHK most of the day: src/lib/site.ts FAQS and
 *   src/content/services/household-shifting.tsx.
 * - Delivery windows in the table are planning figures worked out from the distances and truck pace above, and the
 *   live post's "two or three days, up to almost a week for long distances". Confirm with the owner.
 * - SERP check, "same day packers and movers Chandigarh local vs intercity" (search tool is US-based): AssureShift
 *   Chandigarh price guide (hours per local job), AssureShift "local shifting vs domestic relocation", Rehousing
 *   Packers "local vs long distance shifting". They give hours for local jobs or a generic 3 to 14 days for long
 *   distance, but no route-by-route table from Chandigarh and nothing on what makes a same-day move possible.
 */

export const localVsIntercity: BlogContent = {
  slug: "local-vs-intercity-same-day-packers-and-movers-chandigarh",
  metaTitle: "Same-Day Packers and Movers Chandigarh: Local vs Intercity",
  metaDescription:
    "When a same-day move from Chandigarh is realistic, typical delivery windows to Delhi, Shimla, Ludhiana, Jaipur and beyond, and what keeps a move on time.",
  h1: "Local vs intercity: when same-day shifting works from Chandigarh",
  lead: "A move inside the Chandigarh tricity is normally packed, carried and unloaded on the same day. Towns within about 100 km, such as Patiala, Baddi or Ludhiana, can often be done the same day too when the home is small and loading starts early. Further out, plan on next-day delivery to Delhi or Amritsar and several days for Jaipur, Mumbai or Bengaluru.",
  excerpt: "Which moves from Chandigarh finish the same day, typical delivery windows by route, and what decides whether a move runs on time.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/truck-highway.webp",
    alt: "Trans Cargo truck on a highway through the hills",
  },

  sections: [
    {
      id: "local-or-intercity",
      title: "Where local ends and intercity begins",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              For a mover, local means the truck can load, drive and unload in one working day with time to spare.
              In practice that is the whole tricity: sector to sector in Chandigarh, and out to Mohali, Panchkula
              and Zirakpur about 10 to 12 km away, or Kharar, Dera Bassi and Pinjore at around 20 km. Distance is
              rarely the limit on these moves. Packing and carrying take most of the day.
            </>,
            <>
              Intercity starts when the drive itself takes a big share of the day, or more than one. From there the
              questions change: how many hours on the road, whether the route climbs into the hills, and when the
              truck is allowed into the city at the other end. If you are moving within the tricity, read about{" "}
              <A href="/">same-day house shifting across the Chandigarh tricity</A>, including the rates by home
              size.
            </>,
          ],
        },
      ],
    },
    {
      id: "delivery-windows",
      title: "Typical delivery windows from Chandigarh by route",
      intro: "These are the windows we plan around. Your quote confirms the actual date after the survey.",
      blocks: [
        {
          kind: "table",
          caption: "Road distance and typical delivery window from Chandigarh",
          head: ["Destination", "Road distance (about)", "Typical plan"],
          rows: [
            ["Within Chandigarh", "Under 15 km", "Same day"],
            ["Mohali, Panchkula, Zirakpur", "10 to 12 km", "Same day"],
            ["Kharar, New Chandigarh, Dera Bassi, Pinjore", "15 to 22 km", "Same day"],
            ["Baddi, Ambala Cantt", "40 to 47 km", "Same day"],
            ["Patiala", "70 km", "Same day"],
            ["Ludhiana", "100 km", "Same day for a small home, next day for a large one"],
            ["Shimla", "116 km", "Same day if loading starts early, otherwise next day"],
            ["Mandi, Hamirpur", "160 km", "Next day"],
            ["Amritsar", "230 km", "Next day"],
            ["Delhi", "245 km", "Next day; same day only for a small load loaded early"],
            ["Dharamshala, Manali", "250 to 270 km", "Next day, with a spare day in snow or monsoon"],
            ["Jaipur", "510 km", "2 to 3 days"],
            ["Mumbai", "1,600 km", "5 to 7 days"],
            ["Bengaluru", "2,400 km", "7 to 10 days"],
          ],
          footnote: "Typical planning windows, not guarantees. Volume, weather, road conditions and entry rules at the destination can change them.",
        },
        {
          kind: "text",
          body: [
            <>
              The long-distance figures follow from how far a loaded truck goes in a day. A 2020 survey of more than
              1,200 Indian truck drivers found they drove about 12 hours and 417 km a day on average. Add a day of packing and loading before the truck leaves, and
              unloading at the other end, and a 1,600 km move to Mumbai needs most of a week.
            </>,
            <>
              Hill routes run slower than the kilometres suggest. Shimla is only 116 km away, but the last stretch
              climbs, and the lanes at the house often need goods carried by hand. A large home going up there is
              usually planned with an overnight halt. For Kullu and Manali the month matters as much as the
              distance: see <A href={blogHref("best-time-to-move-to-kullu")}>which months to avoid on the Kullu–Manali
              highway</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "same-day",
      title: "What makes a same-day move possible",
      intro: "Whether a local move is done by mid-afternoon or runs past dark usually comes down to the things below.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "The amount of goods",
              text: "A 1 BHK is often packed and moved in a few hours. A 3 BHK or larger takes most of the day before the truck even sets off.",
            },
            {
              title: "Booking early in the day",
              text: "Same-day bookings depend on a free crew and truck, so call in the morning. Asking at noon leaves fewer hours and fewer options.",
            },
            {
              title: "A lift you can use",
              text: "A reserved service lift at both ends saves hours over stairs. Ask the society office and book it for the moving window.",
            },
            {
              title: "Parking close to the door",
              text: "Every extra metre between the truck and the tower adds carrying time. Keep a spot clear near the entrance.",
            },
            {
              title: "Truck timing rules",
              text: (
                <>
                  Some roads close to heavy trucks at peak hours. See our{" "}
                  <A href={blogHref("truck-no-entry-timings")}>
                    tricity truck no-entry timings guide for Chandigarh, Mohali, Zirakpur and Panchkula
                  </A>{" "}
                  so a large truck is timed around peak-hour bans.
                </>
              ),
            },
            {
              title: "Everything packed or decided",
              text: "A crew waiting for a cupboard to be emptied, or for a decision on the old sofa, loses time that the day cannot spare.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For a large home, all of these have to go right at once. Our account of{" "}
              <A href={blogHref("we-moved-a-3bhk")}>a full 3 BHK moved inside one working day</A> shows how the
              crew, the lift and the timing were planned.
            </>,
          ],
        },
      ],
    },
    {
      id: "intercity-plan",
      title: "How an intercity delivery date is planned",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Survey and written quote",
              text: "The volume decides the truck, and the route decides the days. Both go into the quote with the moving date and a delivery window. Book about two weeks ahead for a long-distance move.",
            },
            {
              title: "Packing and loading day",
              text: "Long-distance packing uses more layers than a local move, and heavy items are secured so nothing shifts over hundreds of kilometres. For a full home this is usually the whole first day.",
            },
            {
              title: "Time on the road",
              text: "The driver's hours, the route and any hill section set the pace. Monsoon and snow months get a spare day built in for hill towns.",
            },
            {
              title: "Entry rules at the other end",
              text: "Big cities limit when goods vehicles may run. Delhi Traffic Police restrict them on city roads in the morning and evening peaks, so a Delhi delivery is usually fixed for the hours in between.",
            },
            {
              title: "Delivery and unpacking",
              text: "The crew unloads, puts furniture back together and unpacks, and you check the goods against the list before they leave.",
            },
          ],
        },
        {
          kind: "checklist",
          title: "Choose next-day delivery, even on a short route, when",
          items: [
            "The home is a 3 BHK or larger and packing alone fills the morning",
            "The new address is in a hill town, where the last stretch is slow",
            "The new society allows moving only during set hours",
            "It is the monsoon, or snow season in the hills",
            "You would rather unload in daylight than late at night after a long drive",
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about same-day and intercity moves",
  faqs: [
    {
      q: "Can packers and movers in Chandigarh shift my home on the same day I call?",
      a: "Yes, if a crew and truck are free that day, so call early in the morning. Most local moves within the Chandigarh tricity are packed, moved and unloaded the same day. To be sure of your date, book 3 to 7 days ahead for a local move and about two weeks ahead for a long-distance one.",
    },
    {
      q: "How long does a local house move in Chandigarh take?",
      a: "A 1 BHK is often finished in a few hours. A 2 BHK takes a good part of the day, and a 3 BHK or larger home usually takes most of the day. Stairs without a lift, a truck parked far from the door and unpacked cupboards are what stretch the time.",
    },
    {
      q: "How many days does it take to move household goods from Chandigarh to Delhi?",
      a: "Delhi is about 245 km by road, so most household moves are loaded on one day and delivered the next. A small load loaded early in the morning can sometimes arrive the same day. Delhi restricts goods vehicles in peak hours, so the delivery time is planned around that.",
    },
    {
      q: "Is same-day intercity shifting possible from Chandigarh?",
      a: "For towns within about 100 km, such as Patiala, Baddi, Ambala Cantt or Ludhiana, often yes, when the home is small and loading starts early. Longer routes such as Delhi, Amritsar or the Kangra valley are normally planned as next-day deliveries, and distant cities take several days.",
    },
    {
      q: "Why does a move to the hills take longer than the same distance on the plains?",
      a: "Hill roads are slower per kilometre because of climbs, turns and traffic, and the last stretch to the house is often a narrow lane where goods are carried by hand. Monsoon landslides and winter snow can close roads, so hill moves are planned with a spare day.",
    },
  ],
};
