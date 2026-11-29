import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { MANALI_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-29):
 * - Manali–Leh highway: Wikipedia, "Leh–Manali Highway" (rev. 1367193057): 428 km; Baralacha La 4,850 m,
 *   Lachulung La 5,065 m, Taglang La 5,328 m (the article also gives 5,359 m in a caption; the text figure is used);
 *   usually open about six months a year, from about the first week of May until snow closes the passes in autumn;
 *   Atal Tunnel (9.02 km, open since October 2020) bypasses Rohtang and shortens the Himachal part by about 45 km.
 * - Trucks held after cars: The Tribune, "Manali-Leh highway closed for heavy vehicles, 200 trucks stuck near
 *   Darcha in Lahaul and Spiti" (17 May 2024): about 200 trucks bound for Leh stopped at the Darcha check post after
 *   snow near Baralacha La, more than 350 drivers and helpers stranded, heavy vehicles told not to go beyond Manali,
 *   restoration expected by 20 May.
 * - Closing dates: closed for traffic from 20 Nov 2023, reopened to military vehicles 23 Apr 2024; closed to all
 *   vehicles 20 Nov 2025 (search summaries of Tribune and travel reports; not linked). Hence "usually shut by late
 *   November". The 2026 reopening (mid-May) appears only on travel blogs, so it is not stated as fact.
 * - Zojila: closed 27 Feb 2025 after heavy snow (All India Radio News, 28 Feb 2025); reopened 1 Apr 2025 after
 *   about a month, called a record (The Kashmir Images, 1 Apr 2025). Short snow closures in late Dec 2025 and
 *   mid-Jan 2026 (Greater Kashmir; Kashmir Indepth, 17 Jan 2026). Heavy vehicles run in set time slots at
 *   Zojila and Kargil (traffic police advisories reported by Greater Kashmir and Rising Kashmir). Zojila about
 *   3,530 m: widely documented.
 * - Distances: Chandigarh–Manali 270 km (our /manali page). Srinagar–Leh about 420 km and Chandigarh–Srinagar
 *   via Jammu about 580 km are road-atlas figures, rounded ("about 1,000 km" in all).
 * - Physics and cold: water boils at about 88 °C at Leh's 3,500 m; sealed containers bulge or leak as air pressure
 *   falls; Leh's January nights fall well below −10 °C (IMD normals); air is very dry. General knowledge.
 * - Vehicles: Motor Vehicles Act 1988, section 47 (a vehicle kept in another state for more than 12 months needs
 *   a new registration); MoRTH notification of 26 Aug 2021 creating the Bharat series (BH) registration, open to
 *   defence personnel and central government staff among others.
 * - Transfer allowance table: our /ambala-cantt page (7th CPC rates, Railway Board RBE 51/2024).
 * - Prices: no Leh rate is published anywhere on the site, so none is given here. MANALI_PRICES ("Full household,
 *   long distance") is quoted only as the Chandigarh–Manali comparison. Owner to confirm Leh service and pricing.
 * - Transit days, halts and booking lead times are our own planning figures, not published schedules.
 * - SERP check from the brief: Bing India (en-IN), 16 Nov 2026, "household shifting to Leh Ladakh from
 *   Chandigarh": page one is all Army porter recruitment notices and leh.nic.in. Nobody covers road windows,
 *   routes or what is worth trucking.
 * - Length: about 2,000 words of article and FAQ, on request.
 */
const TRIBUNE_DARCHA_TRUCKS =
  "https://www.tribuneindia.com/news/himachal/manali-leh-highway-closed-for-heavy-vehicles-200-trucks-stuck-near-darcha-in-lahaul-and-spiti-621829";
const ZOJILA_REOPENED_2025 =
  "https://thekashmirimages.com/2025/04/01/zojila-pass-reopens-in-record-33-days-leh-srinagar-national-highway-thrown-open/";

const hill = (label: string) => MANALI_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");
const TO_MANALI = hill("Full household, long distance");

export const lehLadakhPosting: BlogContent = {
  slug: "moving-household-goods-to-leh-ladakh-posting",
  metaTitle: "Shifting Household Goods to Leh for a Posting: Road Windows",
  metaDescription:
    "Moving household goods to Leh–Ladakh from Chandigarh: Manali–Leh vs Srinagar–Leh road months, lead time, what to send, cold and altitude, car and bike.",
  h1: "Moving Household Goods to Leh–Ladakh for a Posting: Road Windows and What to Send",
  lead: "Household goods can reach Leh by road only while the passes are open: on the Manali–Leh highway roughly from late May to October, and on the longer Srinagar–Leh road roughly from April to December. June and September are the best months to send a truck from Chandigarh. Send beds, kitchen, woollens and electronics; leave coolers, plants and heavy showcases in the plains; and drain every appliance, because Leh's winter nights fall well below −10 °C.",
  excerpt:
    "Posted to Leh? When trucks can actually get through on the Manali and Srinagar routes, how far ahead to book, what to send and what to buy there, cold and altitude, your car or bike, and the move back down.",
  updated: "2026-11-29T12:00:00+05:30",
  image: {
    src: "/images/truck-side.webp",
    alt: "A closed moving truck loaded for a long road trip, the kind that carries a household from Chandigarh up to Leh",
  },

  sections: [
    {
      id: "routes",
      title: "Road windows: Manali–Leh vs Srinagar–Leh for a moving truck",
      intro: (
        <>
          A posting order to Leh, whether for the Army, ITBP or a central government office, comes with a deadline.
          The road comes with its own. Leh is at about 3,500 m and both roads in cross passes that snow shuts for
          months, so the first job is to fit your{" "}
          <A href="/household-shifting-services">household shifting from Chandigarh</A> inside a month when a loaded
          truck can actually get through.
        </>
      ),
      blocks: [
        {
          kind: "table",
          caption: "The two road routes from Chandigarh to Leh for a household truck",
          head: ["", "Via Manali (NH-3)", "Via Jammu and Srinagar (NH-44, NH-1)"],
          rows: [
            ["Distance from Chandigarh", "About 700 km: 270 km to Manali, then about 430 km", "About 1,000 km"],
            ["High points", "Baralacha La 4,850 m, Lachulung La 5,065 m, Taglang La 5,328 m", "Zojila about 3,530 m"],
            ["Usual season for trucks", "Late May to October; shut by late November", "April to December, with snow closures in winter"],
            ["Time for a loaded truck", "Three to four days, with night halts", "Four to five days"],
            ["What holds trucks up", "Snow on Baralacha La, cleared for cars before trucks", "Time slots for heavy vehicles at Zojila, slides on the Jammu–Srinagar road"],
          ],
          footnote:
            "Distances rounded. Seasons are the usual pattern, not a promise: the Border Roads Organisation (BRO) opens and closes each pass by the weather.",
        },
        {
          kind: "text",
          body: [
            <>
              The Manali road is shorter and the one most tricity families use. Since the Atal Tunnel opened in 2020,
              Rohtang is no longer the problem; the high passes beyond Darcha are. The road usually opens in the first
              half of May, but cars go first, and trucks wait until the snow walls are wide enough. In May 2024,{" "}
              <A href={TRIBUNE_DARCHA_TRUCKS} target="_blank" rel="noopener">
                The Tribune reported about 200 Leh-bound trucks held at the Darcha check post
              </A>{" "}
              after fresh snow near Baralacha La, with more than 350 drivers and helpers stranded and heavy vehicles
              told not to go beyond Manali. A truck booked for the opening week is a gamble.
            </>,
            <>
              The Srinagar road is longer but open more of the year, because Zojila is lower and BRO clears it
              earlier. In 2025 it shut on 27 February after heavy snow and{" "}
              <A href={ZOJILA_REOPENED_2025} target="_blank" rel="noopener">
                reopened on 1 April, about a month later
              </A>
              . Heavy vehicles cross Zojila in fixed time slots, so a truck can lose a day waiting for its turn, and
              the Jammu–Srinagar highway has its own slides in the monsoon.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Month by month: can a household truck reach Leh?",
          head: ["Month", "Manali–Leh", "Srinagar–Leh", "Verdict for your move"],
          rows: [
            ["January to March", "Closed", "Snow closures; shut for weeks in some years", "No truck. Fly in, send goods later"],
            ["April", "Closed for snow clearance", "Usually open from early April", "Possible via Srinagar only"],
            ["May", "Opens for cars; trucks follow later", "Open", "Late May, with two spare days"],
            ["June", "Open, busy with tourists and postings", "Open", "Best month. Book early"],
            ["July and August", "Open; monsoon on the Kullu side, swollen streams in Lahaul", "Open; slides near Ramban", "Possible, with two spare days"],
            ["September", "Open and mostly dry", "Open", "Best month"],
            ["October", "Open until the first heavy snow", "Open", "Good in the first half; the month to move down"],
            ["November and December", "Shut by late November", "Open between snow closures", "Avoid"],
          ],
          footnote: "Our reading of the usual season. Check the BRO and district advisories in the week the truck leaves.",
        },
      ],
    },
    {
      id: "booking",
      title: "Lead time and booking a household move to Leh",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Postings in the services cluster in the summer, the same weeks the Manali road opens, so trucks willing
              to go to Leh are booked fast. Ask for a survey as soon as the posting order arrives, and fix the truck
              three to four weeks ahead. The first leg is the same as any hill move: the truck leaves Chandigarh at
              dawn and climbs the Kiratpur–Mandi four-lane to Manali. In July and August that leg has its own risks,
              set out in{" "}
              <A href={blogHref("best-time-to-move-to-kullu")}>our month guide to the Kullu–Manali road</A>.
            </>,
            <>
              If your joining date falls before the truck can go, do not wait in the old house. Vacate on time, put
              the goods into{" "}
              <A href="/warehousing-services">storage in Chandigarh until the road to Leh is open</A>, fly up with a
              suitcase, and have the household sent once BRO lets heavy vehicles through.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Before you confirm the truck",
          items: [
            "Ask your unit or office whether family accommodation is ready at your station, and whether it comes furnished. Some Ladakh postings are field postings where the family stays in the plains.",
            "Get the full address in Leh and how close a truck can get. Many houses sit up narrow lanes, and goods are carried by hand from the road.",
            "Keep two or three spare days in the plan. On the passes, a truck that is stopped simply waits.",
            "Check the BRO and Lahaul–Spiti or Kargil traffic advisories the day before dispatch.",
            "Tell us at booking that the move is for a transfer claim, so the bill and consignment note carry what your office asks for.",
          ],
        },
        {
          kind: "note",
          title: "Claiming the move on a transfer",
          body: "Central government staff are paid for personal effects by road at a rate per kilometre, set by pay level, and a Leh move is a long one. Our Ambala Cantt page has the current 7th CPC rates and the paperwork a claim needs. Armed forces personnel should check their own entitlement with the unit or PCDA.",
        },
        {
          kind: "text",
          body: [
            <>
              See the full rate table and claim checklist on{" "}
              <A href="/ambala-cantt">our page for Army and Air Force postings in Ambala Cantt</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "what-to-send",
      title: "What to send to Leh, what to buy there and what to leave behind",
      intro:
        "Everything in Leh's shops came up the same two roads, so it costs more and the choice is narrow. That argues for trucking what you use every day and leaving what the climate makes pointless.",
      blocks: [
        {
          kind: "table",
          caption: "Household goods for a Leh posting: send, buy or leave",
          head: ["Send in the truck", "Buy in Leh", "Leave in the plains or store"],
          rows: [
            ["Mattresses, quilts, razais and blankets", "A bukhari or room heater made for local fuel", "Air coolers and air conditioners"],
            ["Woollens, jackets, boots for the whole family", "Thermal flasks and large water containers", "Indoor and balcony plants"],
            ["Kitchen, with at least two pressure cookers", "Local carpets and floor rugs", "Heavy glass showcases and crockery cabinets"],
            ["TV, laptop, router, inverter", "Fresh groceries and gas refills", "Large sofa sets, if the quarters come furnished"],
            ["Children's books, toys and study table", "Snow chains for the car, if you drive in winter", "Anything you will not use in two or three years"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Pressure cookers matter more than people expect. At Leh&apos;s altitude, water boils at about 88 °C,
              so dal and rice take far longer in an open pot. Summers there are mild and dry, which is why coolers and
              air conditioners are dead weight, and a posting usually lasts two or three years, so a large sofa set or
              a glass-fronted showcase makes the trip twice for little use. If the family home stays in the tricity,
              keep those pieces there.
            </>,
          ],
        },
      ],
    },
    {
      id: "cold-altitude",
      title: "Cold and altitude: what happens to household goods above 3,500 m",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A household truck to Leh climbs over passes above 5,000 m and drops to Leh at about 3,500 m. Two
              things change on the way. Air pressure falls, so sealed bottles and packets swell and push out their
              contents. And the cold arrives: even in summer the passes freeze at night, and Leh&apos;s January
              nights fall well below −10 °C. The very dry air then works on wood for the rest of the posting.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "How we pack for the high passes",
          items: [
            "Shampoo, oil, ghee and pickle jars: caps taped and each one bagged, so a leak stays in the bag.",
            "Washing machine, RO purifier, geyser and water pump drained completely, with hoses dried. Water left inside freezes and cracks them.",
            "Fridge defrosted and dried a day early, and carried upright.",
            "TV, laptop and router in their own cartons, opened only after a few hours indoors so no condensation forms inside.",
            "Solid wood furniture wrapped in blankets and film; it dries and can crack in Leh's air, so keep it away from the heater once there.",
            "No LPG cylinder, petrol, kerosene, paint or aerosols in the truck. Sort out the gas connection before you leave.",
          ],
        },
        {
          kind: "note",
          title: "Look after yourself too",
          body: "If you fly into Leh, rest for the first two days; do not unload cartons on the day you land. Driving up through Manali takes two days and helps the body adjust. Either way, let the crew do the lifting, and keep medicines and documents in your own bag.",
        },
      ],
    },
    {
      id: "vehicles",
      title: "Taking your car or bike to Leh with the household",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Most families drive the car up themselves, a day behind or ahead of the truck, and carry the
              suitcases, documents and first-week kitchen box in it. If nobody can drive, ask us whether{" "}
              <A href="/car-transportation-services">car transport from Chandigarh</A> can run to Leh on your dates;
              on the high passes it is planned case by case. A motorcycle or scooter is simpler: it goes in the same
              truck as the household, drained of most of its fuel and tied upright.
            </>,
            <>
              Paperwork matters for a long posting. Under section 47 of the Motor Vehicles Act, a vehicle kept in
              another state or union territory for more than twelve months is meant to get a new registration there.
              Defence personnel and central government staff can avoid that with a Bharat series (BH) number, which
              does not change when you move.
            </>,
          ],
        },
      ],
    },
    {
      id: "move-down",
      title: "The move back down from Leh",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Plan the return the way you planned the climb, but from the other end of the season. September and the
              first half of October are the best weeks to send goods down: the roads are dry and the Manali side is
              still open. After the first heavy snow, only the Srinagar route is left, and by December even that is
              unreliable. Book the truck down in August if the posting ends in autumn, and pack woollens and quilts
              only when they are fully dry.
            </>,
            <>
              Many families do not go straight back to a house. Goods come down to storage in Chandigarh and move
              into the next home, or the next posting, later. Others come home to a new house in the tricity:{" "}
              <A href="/new-chandigarh">a move into New Chandigarh</A> or Mohali is a local job once the truck is
              down. If the next stop is Manali itself, see{" "}
              <A href="/manali">house moves in Manali and the green tax</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "cost",
      title: "What a household move to Leh costs",
      intro:
        "We do not publish a fixed price for Leh, because the same 2 BHK can cost very different amounts by route, month and truck. These are the things a Leh quote is built from.",
      blocks: [
        {
          kind: "table",
          caption: "What decides the cost of a household move from Chandigarh to Leh",
          head: ["Factor", "How it affects the price"],
          rows: [
            ["Volume of goods", "Decides the truck size. A part load for a field posting costs far less than a full house."],
            ["Route", "Srinagar adds about 300 km but may be the only road open in April or late autumn."],
            ["Month", "Early and late season moves need spare days, and the crew and truck are paid for them."],
            ["Return trip", "Few loads come down from Leh, so the truck's empty run back is part of the cost."],
            ["Packing", "Bagged liquids, drained appliances and wrapped furniture take more material and time."],
            ["Add-ons", "Bike in the truck, car transport and storage in Chandigarh are priced separately."],
          ],
          footnote: `For comparison, a full household move from Chandigarh to Manali costs about ${words(TO_MANALI)}. Leh is another 430 km over passes above 5,000 m, so it is quoted separately after a survey.`,
        },
        {
          kind: "text",
          body: [
            <>
              Send us the posting date, the size of the household and what you plan to leave behind, and{" "}
              <A href="/request-quote">ask for a written quote for your Leh move</A>, with the route and spare days
              written in.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about shifting household goods to Leh",
  faqs: [
    {
      q: "When is the Manali–Leh road open for moving trucks?",
      a: "Usually from late May to October. BRO opens the road in the first half of May in most years, but cars are let through first, and heavy vehicles wait until the snow near Baralacha La is fully cleared; in May 2024 about 200 trucks were held at Darcha. The road is usually shut by late November.",
    },
    {
      q: "Is it better to send goods to Leh via Manali or via Srinagar?",
      a: "Via Manali from June to early October: it is about 700 km from Chandigarh against about 1,000 km via Jammu and Srinagar. Via Srinagar in April, early May or late autumn, when the Manali passes are shut but Zojila is open. Heavy vehicles cross Zojila in fixed time slots, so allow an extra day.",
    },
    {
      q: "How long does a household truck take from Chandigarh to Leh?",
      a: "Three to four days via Manali and four to five via Srinagar, with night halts on the way, plus loading the day before. Add two or three spare days at the start or end of the season, when snow can stop trucks on the passes.",
    },
    {
      q: "What should I not send to Leh?",
      a: "Coolers and air conditioners, plants, heavy glass showcases and anything you will not use during the posting. Never send LPG cylinders, fuel, paint or aerosols in the truck. Drain the washing machine, RO purifier and geyser fully, because water left inside freezes and cracks them.",
    },
    {
      q: "Can I take my car or bike to Leh with my household goods?",
      a: "A bike or scooter can go in the same truck. Most families drive the car up themselves; ask whether car transport can run on your dates. If the car stays more than twelve months, the Motor Vehicles Act expects a new registration, which a Bharat series (BH) number avoids for defence and central government staff.",
    },
  ],
};
