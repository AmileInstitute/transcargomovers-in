import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { MANALI_PRICES, TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-25):
 * - Kullu apple volumes: The Tribune, "Despite damaged roads, over 1.73 crore apple boxes reach Himachal markets"
 *   (19 Sep 2025): 1,73,74,204 boxes of 20 kg reached markets from 27 June to 15 September 2025; Kullu APMC
 *   20,88,374 boxes against 14,03,392 in 2024. 20,88,374 x 20 kg is about 41,770 tonnes ("about 42,000").
 * - Apple jam: Moneycontrol, "50-km traffic jam: Apples worth Rs 50 cr rot in trucks on Chandigarh-Kullu highway"
 *   (28 Aug 2025, citing NDTV): nearly 50 km jam, small vehicles let through, heavy trucks stuck, an apple truck
 *   stuck in Kullu for five days, Beas damage to the highway.
 * - Also read, not linked: The Tribune, 22 Aug 2025 (Mandi-Kullu stretch run one-way because of recurring
 *   landslides, jams of over 40 hours several times in August, peak apple harvest under way); The Tribune,
 *   25 Sep 2025, "Gridlock in paradise" (the 38 km Kullu-Manali trip taking four to six hours under traffic
 *   curbs); Down To Earth, 18 Aug 2025 (85 roads and NH-305 closed in Kullu, the Manali four-lane closing
 *   repeatedly).
 * - Harvest months: Kullu district horticulture table on kullu.net (standard and spur apples, July to October).
 *   Lower orchards before higher ones follows from the altitude spread of the orchards.
 * - Weather words in the calendar: IMD normals 1991 to 2020 for Bhuntar and Manali, as charted on /kullu and
 *   /manali (August the wettest month in Manali, October the driest in both). Snow in Manali December to early
 *   March, the Rs 500 green tax for out-of-state goods vehicles, and next-day delivery from Chandigarh: those
 *   pages and the local-vs-intercity post. The climate charts are not repeated here (brief).
 * - Kullu Dussehra: a week-long fair at Dhalpur maidan starting on Vijayadashami (October), widely documented.
 * - Tourist peaks (summer holidays from mid-May to June, Christmas to New Year) and traffic per month: our own
 *   reading of the corridor, in line with The Tribune's yearly reports of New Year jams in Manali.
 * - Prices: PRICING (Chandigarh 1 BHK and 2 BHK), TRICITY_PRICES (room), MANALI_PRICES (room within Kullu or
 *   Manali, household within Manali, full household long distance).
 * - SERP check, Google India (google.co.in, gl=in), 25 Nov 2026, "best time to shift house to manali": an AI
 *   overview saying March to June (which falls on March's wet, late-snow weeks and the May-June tourist peak),
 *   then muhurat and weekday pages (ShiftEazy, shiftcompare, AstroShri, ShiftingHub, Associated, Pradhan, with
 *   Google flagging "Missing: manali") and travel guides (goSTOPS, Akasa Air). "apple season traffic kullu manali
 *   highway": news only (Down To Earth, The Tribune, Moneycontrol, Times of India, YouTube clips). The brief's
 *   Bing check (16 Nov) found the same. None gives a moving calendar, apple-truck timing, tourist peaks for
 *   hotel moves, buffer days or prices.
 * - Length: about 1,000 words of article on request, plus the FAQ.
 */
const TRIBUNE_APPLE_BOXES =
  "https://www.tribuneindia.com/news/himachal/despite-damaged-roads-over-1-73-crore-apple-boxes-reach-himachal-markets";
const MONEYCONTROL_APPLE_JAM =
  "https://www.moneycontrol.com/city/50-km-traffic-jam-apples-worth-rs-50-crore-rot-in-trucks-on-chandigarh-kullu-highway-article-13495596.html";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const hill = (label: string) => MANALI_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");

const ROOM = tri("Room or PG shifting");
const ONE_BHK = chd("1 RK / 1 BHK");
const TWO_BHK = chd("2 BHK");
const TO_VALLEY = hill("Full household, long distance");
const HILL_ROOM = hill("Room shifting");
const MANALI_LOCAL = hill("Household, local");

export const kulluManaliBestTime: BlogContent = {
  slug: "best-time-to-move-to-kullu-manali-apple-season",
  metaTitle: "Best Time to Shift House to Manali or Kullu: Month Guide",
  metaDescription:
    "Best time to shift house to Manali or Kullu, month by month: apple-season trucks, monsoon, tourist rush and spare days, plus room, 1 BHK and 2 BHK costs.",
  h1: "Best Time to Shift House to Manali or Kullu: Apple-Season Trucks, Tourist Rush and When Not to Book",
  lead: `The best time to shift house to Manali or Kullu is from late October to about 20 December, with April to mid-May as the second window. Both miss the monsoon slides of July to September, the peak of the apple harvest, when loaded fruit trucks crowd the Mandi–Kullu highway, and the summer and New Year tourist rush. August is the worst month: in 2025, apple trucks sat in a 50 km jam for days. With Trans Cargo, packers and movers in Chandigarh, a full household move to the valley costs about ${words(TO_VALLEY)}.`,
  excerpt:
    "A month-by-month calendar for moving to Kullu or Manali: apple-season trucks, monsoon slides, tourist peaks, the best windows and spare days, plus room, 1 BHK and 2 BHK costs from Chandigarh.",
  updated: "2026-11-25T12:30:00+05:30",
  image: {
    src: "/images/truck-highway.webp",
    alt: "A closed moving truck on a hill highway, the kind of road that climbs the Beas valley to Kullu and Manali",
  },

  sections: [
    {
      id: "calendar",
      title: "Best time to shift house to Manali and Kullu: a 12-month calendar",
      intro: (
        <>
          This calendar reads the road as much as the sky: who else is on the Kiratpur–Manali highway each month,
          and what that does to a moving truck. Temperature and rain charts are on our pages for{" "}
          <A href="/kullu">shifting a home in Kullu and Bhuntar</A> and{" "}
          <A href="/manali">house and hotel moves in Manali</A>.
        </>
      ),
      blocks: [
        {
          kind: "table",
          caption: "Month-by-month guide to moving to Kullu or Manali",
          head: ["Month", "Traffic on the highway", "Weather", "Verdict for your move"],
          rows: [
            ["January", "Quiet, apart from snow-seeking weekend traffic", "Snow in Manali, rare in Kullu", "Kullu yes; Manali on a clear day"],
            ["February", "Quiet", "Snow and freezing nights in Manali", "Kullu yes; Manali with a spare day"],
            ["March", "Quiet", "Wet, with late snow in Manali", "Wait for April if you can"],
            ["April", "Light; orchards in bloom, no harvest trucks", "Mild and mostly dry", "Best spring window"],
            ["May", "Tourist rush builds from mid-May", "Warm and dry", "Good until mid-May, weekdays after"],
            ["June", "Peak tourist season, hotels full", "Warm, first showers late in the month", "Weekdays only, leave at dawn"],
            ["July", "Apple harvest begins in Kullu", "Monsoon, slides start", "Avoid if you can"],
            ["August", "Peak apple trucks, roads closing", "Wettest month in Manali", "Worst month to move"],
            ["September", "Apple trucks, repairs and one-way stretches", "Monsoon easing", "Late September, with two spare days"],
            ["October", "Harvest thinning; Kullu Dussehra fills Dhalpur for a week", "Driest month of the year", "Good, outside Dussehra week"],
            ["November", "The quietest month on the road", "Dry and cool", "Best month to move"],
            ["December", "Christmas and New Year rush in the last ten days", "First snow in Manali", "Good until about the 20th"],
          ],
          footnote:
            "Weather from IMD normals for Bhuntar and Manali, 1991 to 2020. Traffic is our own reading of the corridor, backed by the news reports cited below.",
        },
      ],
    },
    {
      id: "apple",
      title: "Apple season on the Kullu–Manali highway: why August is the worst month to move",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Kullu&apos;s apples are picked from July to October, the lower orchards first and the higher ones last,
              and the volume keeps growing.{" "}
              <A href={TRIBUNE_APPLE_BOXES} target="_blank" rel="noopener">
                The Tribune reported
              </A>{" "}
              that Kullu&apos;s market committee registered 20,88,374 boxes between 27 June and 15 September 2025, up
              from 14,03,392 a year earlier. At 20 kg a box, that is about 42,000 tonnes leaving the valley by road in
              under three months, on the same highway above Mandi that your furniture climbs.
            </>,
            <>
              The harvest also lands in the monsoon, and when the road breaks, the trucks stop where they are. On 28
              August 2025,{" "}
              <A href={MONEYCONTROL_APPLE_JAM} target="_blank" rel="noopener">
                Moneycontrol reported a jam of nearly 50 km
              </A>{" "}
              on the Chandigarh–Kullu highway: cars were let through slowly, heavy trucks were held, and one
              driver&apos;s apple load had been stuck in Kullu for five days. A loaded moving truck is a heavy vehicle
              too, and it waits in the same queue.
            </>,
          ],
        },
        {
          kind: "note",
          title: "Moving to Kullu in September?",
          body: "It can be done, but plan for slow roads. In late September 2025, with repairs under way, The Tribune found the 38 km from Kullu to Manali taking four to six hours. Keep two spare days, carry bedding and a kitchen box in your own car, and let the crew check the day's traffic plan before the truck leaves Chandigarh.",
        },
      ],
    },
    {
      id: "tourists",
      title: "Tourist rush and hotel moves in Manali: when not to book",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Manali has two crowd seasons. From mid-May to June, families from the plains come up for the summer
              holidays; in the last ten days of December, the snow brings the Christmas and New Year crowd. Hotels are
              full, the roads around Mall Road and towards Solang are jammed, and a moving truck competes with tourist
              cars for every metre of road.
            </>,
            <>
              Hotels, homestays and cafés should do the opposite of the tourists and move before the season.
              Furniture brought up in November or April means rooms ready to sell when the crowd arrives. If the
              building is not finished, beds and linen can wait in{" "}
              <A href="/warehousing-services">warehouse storage in Chandigarh until the rooms are ready</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "How to time a Manali move around the tourist rush",
          items: [
            "Book a Tuesday to Thursday; Friday to Sunday fills the highway with tourist cars.",
            "Unload in the morning, before the town's lanes fill up.",
            "Pay the ₹500 green tax for an out-of-state goods vehicle online before the trip.",
            "Steer clear of long weekends and the week of Kullu Dussehra.",
          ],
        },
      ],
    },
    {
      id: "windows",
      title: "Best windows and buffer days for moving to Kullu or Manali",
      blocks: [
        {
          kind: "table",
          caption: "When to move to Kullu or Manali, and how many spare days to keep",
          head: ["Window", "Why it works", "Spare days"],
          rows: [
            ["Late October to about 20 December", "Dry roads, apple trucks gone, few tourists", "None, or one for Manali in December"],
            ["April to mid-May", "Spring weather, no harvest, before the summer rush", "One"],
            ["January to March", "Fine for Kullu; Manali is under snow", "One or two for Manali"],
            ["July to September", "Monsoon slides and peak apple traffic", "Two, and a flexible date"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              A move from Chandigarh is loaded the day before, leaves at dawn and climbs past Mandi in daylight, so
              the truck reaches Kullu or Manali the next day; see{" "}
              <A href={blogHref("local-vs-intercity")}>typical delivery windows from Chandigarh to the hills</A>. If
              your city lease ends in a bad month, shift out on time and send the goods up later. And if part of the
              household is staying behind, <A href={blogHref("reasons-why-moving")}>the cheapest months to shift
              within the tricity</A> follow a different calendar.
            </>,
          ],
        },
      ],
    },
    {
      id: "costs",
      title: "Packers and movers in Chandigarh for Kullu and Manali moves: room, 1 BHK and 2 BHK costs",
      intro:
        "Most moves to the valley start in the tricity, and many begin with a smaller shift inside Chandigarh. These are Trans Cargo's published rates, with packing, loading, transport and unloading.",
      blocks: [
        {
          kind: "table",
          caption: "Room, 1 BHK, 2 BHK and Kullu–Manali shifting charges, 2026",
          head: ["Move", "Indicative cost", "What moves the price"],
          rows: [
            ["Room or PG shifting within Chandigarh", ROOM, "A small pickup and two or three hours"],
            ["1 BHK flat shifting within Chandigarh", ONE_BHK, "Floors, lift access and how much is packed"],
            ["2 BHK flat shifting within Chandigarh", TWO_BHK, "Kitchen packing and the society's moving hours"],
            ["Full household, Chandigarh to Kullu or Manali", TO_VALLEY, "Volume, vehicle size and access at the house"],
            ["Room shifting within Kullu or Manali", HILL_ROOM, "Steps and the walk from the road"],
            ["Household move within Manali", MANALI_LOCAL, "How close the truck can get"],
          ],
          footnote:
            "Indicative prices from our published rate tables. The figure for your move is fixed in a written quote after a free survey.",
        },
        {
          kind: "cards",
          items: [
            {
              title: "Room shifting in Chandigarh",
              text: "Keeping a room in the city for work or the winter? A bed, a table, a cooler and a few cartons fit a small pickup and move in a couple of hours.",
            },
            {
              title: "1 BHK flat shifting in Chandigarh",
              text: "A 1 BHK fits one mini truck across town, and the same load goes up to the valley in a single truck. Stairs without a lift add to the price.",
            },
            {
              title: "2 BHK flat shifting in Chandigarh",
              text: "A full 2 BHK can go to the hills in one truck, or be split: what you need goes up to Kullu or Manali, and the rest stays in storage in the city.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Book the city shift and the hill move with the same{" "}
              <A href="/">packers and movers in Chandigarh for hill moves</A>, and both dates are planned around the
              road, on separate written quotes. Once you have picked your window,{" "}
              <A href="/request-quote">ask for a dated quote for your Kullu or Manali move</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about the best time to move to Kullu or Manali",
  faqs: [
    {
      q: "What is the best time to shift house to Manali?",
      a: "Late October to about 20 December is the best time, with April to mid-May as the second choice. The roads are dry, the apple trucks have gone and tourists are few. Avoid July to September for the monsoon and apple traffic, weekends from mid-May to June, and the Christmas and New Year week.",
    },
    {
      q: "Is moving to Kullu in September a good idea?",
      a: "Only if you have time to spare. September is still apple season, the monsoon is easing and damaged stretches are often under repair; in September 2025 the 38 km from Kullu to Manali took four to six hours. Keep two spare days and carry essentials in your own car.",
    },
    {
      q: "When is apple season in Kullu, and does it delay moving trucks?",
      a: "Kullu's apples are picked from July to October, with the heaviest truck traffic in August and September. Fruit trucks share the highway with moving trucks, and when landslides close it, heavy vehicles are held. In August 2025 a jam on the Chandigarh–Kullu highway stretched nearly 50 km and trucks waited for days.",
    },
    {
      q: "Can I shift to Manali in winter?",
      a: "Yes, with planning. Snow lies in Manali from December to early March, so winter moves go on clear days with one or two spare days, and appliances are fully drained so nothing freezes. Kullu town rarely gets snow, so January and February moves there are usually straightforward.",
    },
    {
      q: "How much do packers and movers in Chandigarh charge for room, 1 BHK and 2 BHK shifting?",
      a: `Within Chandigarh, room shifting costs about ${words(ROOM)}, a 1 BHK about ${words(ONE_BHK)} and a 2 BHK about ${words(TWO_BHK)}. A full household move from Chandigarh to Kullu or Manali costs about ${words(TO_VALLEY)}, set by the volume of goods and the access at both houses. Each price is fixed in a written quote after a free survey.`,
    },
  ],
};
