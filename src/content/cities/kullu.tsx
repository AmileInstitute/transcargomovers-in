import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { IMD_NORMALS, TOWN } from "./images";
import { hillCostFactors } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Kullu: about 1,280 m, 2011 population 18,536, district HQ; airport at Bhuntar about 10 km south (Wikipedia).
 * - Inner Akhara Bazaar cliff-edge houses under landslide threat (The Tribune).
 * - 9 Jul 2023: Beas washed away about 1 km of NH-3 near Raison (The Tribune).
 * - 26 Aug 2025: Kullu-Manali NH washed out, Manali cut off 21 days, reopened one-way 17 Sep 2025; heavy vehicles via the Left Bank road (The Tribune).
 * - Deod and Hanogi tunnels on Pandoh-Takoli: trial run 7 Sep 2026 (News On AIR). Hanogi-Jhalogi tunnels carried traffic in Jul 2023 (IANS).
 * - Parbati II and III (NHPC), Larji HEP restored May 2025 (Wikipedia; The Tribune).
 * - Snow in Kullu town on 10 Jan 2022, first in two years (The Tribune).
 * - Climate: IMD 1991-2020, Bhuntar (Kullu-Manali airport) station.
 * No prices were published for Kullu on the live site; the room-shifting figure is the one given for Kullu and Manali on the Manali page.
 */

export const kullu: CityContent = {
  slug: "/kullu",
  metaTitle: "Packers and Movers in Kullu & Bhuntar | Trans Cargo",
  metaDescription:
    "Packers and movers in Kullu, Bhuntar and Dhalpur, planned around the Beas, the new tunnels and monsoon closures. 229 km from Chandigarh. Free quote.",
  h1: "Packers and movers in Kullu",
  lead: "Trans Cargo moves homes and offices in Kullu town, Bhuntar and the valley around them, about 229 km from Chandigarh on the Mandi–Manali highway. Room shifting within Kullu costs about ₹1,500 to ₹3,000, and larger moves are quoted for the volume and the road. In Kullu the river decides most things, including when the highway is open, so every move here starts with a look at the road.",
  points: ["Kullu town, Dhalpur and Bhuntar", "229 km from Chandigarh", "Planned around the Beas and the tunnels"],
  image: TOWN.kullu,

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Kullu: the district town of the Beas valley",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Kullu is the district headquarters, at about 1,280 m on the Beas, with the valley&apos;s airport ten
              kilometres south at Bhuntar. It is a working town rather than a resort: government offices around
              Dhalpur, the bazaars of Akhara and Sarwari, and the staff of the hydro projects up the Parbati valley
              and at Larji.
            </>,
            <>
              Kullu is also where the Beas has done the most damage to the road. In July 2023 the river took away
              about a kilometre of the highway near Raison, north of town. In August 2025 it washed out the road to
              Manali in several places and the upper valley was cut off for 21 days. A move here is planned with
              those years in mind.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Kullu",
          items: [
            "Government postings to the district headquarters",
            "Staff of the Parbati and Larji hydro projects",
            "Airport and travel trade staff in Bhuntar",
            "House moves within Kullu, Bhuntar and Shamshi",
            "Kullu to Chandigarh, Mandi and the plains",
            "Moves on up the valley to Manali",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Kullu",
      intro: "The four-lane to Mandi, then NH-3 up the Beas through Pandoh and Aut to Bhuntar and Kullu.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Kullu via Mandi",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Kiratpur", km: 75 },
            { name: "Mandi", km: 164 },
            { name: "Pandoh", km: 183, note: "Slide-prone stretch from Mandi" },
            { name: "Bhuntar", km: 219, note: "Airport" },
            { name: "Kullu", km: 229 },
          ],
          footnote:
            "Distances are approximate road kilometres. Between Pandoh and Takoli, the new Deod and Hanogi tunnels had their trial run in September 2026.",
        },
        {
          kind: "text",
          body: [
            <>
              The new tunnels are the reason the valley stayed reachable in bad years. When the old road washed away
              in July 2023, the five Hanogi–Jhalogi tunnels, opened that May, kept traffic moving. The older 2.8 km
              Aut tunnel is still in use. For your move, the practical point is to leave Mandi early, so the stretch
              to Kullu is done in daylight.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Kullu areas we cover",
      intro: "Kullu town, Bhuntar and the settlements along the highway between them, plus the side valleys on request.",
      blocks: [
        {
          kind: "table",
          caption: "Kullu areas and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            ["Dhalpur and Lower Dhalpur", "The administrative centre around the Dhalpur ground and the district offices."],
            ["Akhara Bazaar and Inner Akhara Bazaar", "Old houses on the slope above the river. Some homes in Inner Akhara Bazaar sit on a cliff edge under landslide threat, and access is on foot."],
            ["Sarwari, Ramshila, Shastri Nagar", "Town neighbourhoods off the main road. Ask us to check where the vehicle can stop."],
            ["Shamshi", "Between Kullu and Bhuntar, along the highway."],
            ["Bhuntar", "A separate town around the airport and the junction with the Parbati valley road."],
            ["Parbati valley", "Project colonies and villages up the side valley. Moves there depend on the side road and are quoted after a check."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "What a move in Kullu costs",
      intro:
        "A room within Kullu or Manali costs about ₹1,500 to ₹3,000 to shift. For anything bigger, the price is built from these.",
      blocks: [
        hillCostFactors("Kullu"),
        {
          kind: "text",
          body: [
            <>
              The distance from Chandigarh is the largest part of a move to Kullu, so moving more in one trip is
              cheaper than two smaller loads. If you are moving a car as well, see{" "}
              <A href="/car-transportation-services">car transport to the Kullu valley</A>, and{" "}
              <A href="/request-quote">ask for a quote for your Kullu move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Kullu",
      blocks: [
        {
          kind: "climate",
          place: "Kullu",
          station: "Bhuntar",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Bhuntar)", href: IMD_NORMALS },
          max: [16.1, 18.3, 22.7, 27.3, 31.3, 32.9, 31.6, 30.8, 30.1, 27.9, 22.9, 18.2],
          min: [1.6, 3.8, 6.8, 9.8, 13.1, 17.0, 20.2, 19.9, 16.8, 10.1, 4.9, 1.5],
          rain: [81.4, 103.4, 116.7, 78.2, 61.3, 65.6, 135.6, 129.4, 77.4, 24.8, 21.6, 31.3],
          seasons: [{ label: "Monsoon", months: [7, 8] }],
          takeaway:
            "Rain in Kullu is spread through the year, and March is nearly as wet as July. The real risk is in July and August, when the Beas floods and has twice cut the highway since 2023. October and November are the driest months. Snow in Kullu town itself is rare.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Kullu",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Check the road the day before",
              text: "After the 2025 floods the highway to Manali ran one-way for weeks, and heavy vehicles were sent along the Left Bank road. We check the current traffic plan before the truck leaves.",
            },
            {
              title: "Homes above the river",
              text: "In Akhara Bazaar and other old wards many houses are reached on foot. Tell us the path and the number of steps.",
            },
            {
              title: "Daylight driving",
              text: "Leave Mandi early, so the climb to Kullu is done before dark. Arriving at dusk can push unloading to the next morning.",
            },
            {
              title: "Pets on the valley road",
              text: (
                <>
                  The drive from the plains is long and winding. See{" "}
                  <A href="/pet-moving-services">moving a dog or cat to Kullu by road</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "plan",
      nav: "Planning",
      title: "Planning your move in Kullu",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us the ward or village, the floor and how the house is reached.",
            "Avoid July and August if your dates allow it.",
            "Keep a spare day in the plan for any move between July and September.",
            "Pack winter clothes and bedding last, for a cold first night.",
            "Share your joining date for government or project postings.",
            "Carry documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: (
            <>
              Book about two weeks ahead for a move from Chandigarh or another state, so the date can be set around
              the road and the weather. Apple trucks and tourist traffic matter too: see{" "}
              <A href={blogHref("best-time-to-move-to-kullu")}>the month-by-month moving calendar for the Kullu valley</A>
              .
            </>
          ),
        },
      ],
    },
  ],

  servicesIntro: "All seven services are available in Kullu, Bhuntar and along the valley.",

  faqTitle: "Questions about packers and movers in Kullu",
  faqs: [
    {
      q: "How much do packers and movers charge in Kullu?",
      a: "Shifting a single room within Kullu or Manali costs about ₹1,500 to ₹3,000. Larger moves are priced for the volume of goods, the access at the house and the distance, which for a move from Chandigarh is about 229 km. You get a fixed written quote before the move.",
    },
    {
      q: "How far is Kullu from Chandigarh?",
      a: "About 229 km by road, through Ropar, Kiratpur, the four-lane to Mandi, then NH-3 through Pandoh and Bhuntar. The airport at Bhuntar is about 10 km south of Kullu town.",
    },
    {
      q: "Is the Kullu highway safe for a moving truck in the monsoon?",
      a: "It can close without warning. In July 2023 the Beas washed away about a kilometre of the road near Raison, and in August 2025 the road to Manali was cut for 21 days. For moves from July to September, we check the road daily and keep a spare day.",
    },
    {
      q: "Does it snow in Kullu?",
      a: "Rarely in the town itself. In January 2022 Kullu saw its first snowfall in two years. Winter nights at Bhuntar average about 1.5°C in December and January, so pack warm bedding where you can reach it.",
    },
    {
      q: "Do you move households to the Parbati valley?",
      a: "Yes, on request. Moves up the side valley to the project colonies and villages depend on the side road, so they are quoted after we check the route to your address.",
    },
  ],
};
