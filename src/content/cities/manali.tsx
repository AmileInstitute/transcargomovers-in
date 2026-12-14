import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { IMD_NORMALS, TOWN } from "./images";
import { MANALI_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Manali: about 2,050 m, municipal council, 7 wards; snow mainly December to early March (Wikipedia).
 * - Green tax for vehicles not registered in HP: goods vehicle ₹500, paid online, valid 7 days, printed slip at the barrier (rohtangpermits.hp.gov.in).
 * - Localities: Model Town, Mall Road, Gompa Road, Siyal, Vashisht, Nehru Kund (The Tribune); Old Manali, Simsa, Aleo, Prini.
 * - 26 Aug 2025: Kullu-Manali NH washed out, Manali cut off 21 days, reopened 17 Sep 2025 one-way; heavy vehicles via the Left Bank road (The Tribune).
 * - Kiratpur-Nerchowk four-lane (Mar 2024); Atal Tunnel (opened 4 Oct 2020) only for Lahaul.
 * - Climate: IMD 1991-2020, Manali station.
 */

export const manali: CityContent = {
  slug: "/manali",
  metaTitle: "Packers and Movers in Manali | Homes, Hotels | Trans Cargo",
  metaDescription:
    "Packers and movers in Manali for homes, hotels and homestays in Model Town, Old Manali and Vashisht. Snow and green tax planned. Moves from ₹4,000.",
  h1: "Packers and movers in Manali",
  lead: "Trans Cargo moves homes, hotel and homestay furniture, and offices in Manali, about 270 km from Chandigarh at the top of the Kullu valley. A local household move costs about ₹4,000 to ₹7,000, and a full household move to or from another city about ₹12,000 to ₹35,000. At 2,050 m, Manali is the one town on our list where both snow and the monsoon can stop a move, so the date matters as much as the price.",
  points: ["Homes, hotels and homestays", "About 270 km from Chandigarh", "Snow and green tax planned for"],
  image: TOWN.manali,
  priceRange: { low: 1500, high: 35000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Manali: moving at the top of the valley",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Manali is a small town, a municipal council of seven wards, and many of the moves here are business
              rather than household. Hotels refit rooms, homestays change hands, cafés open for the season,
              and their beds, mattresses, kitchens and linen all come up the same road from the plains. Families move
              too: people posted to the town, and people from the plains who have bought a house in the hills.
            </>,
            <>
              Manali also sits where the valley road ends, at about 2,050 m. Snow lies in the town from December to
              early March, and in August 2025 the highway below it washed out and kept Manali cut off for 21 days. A
              Manali move is therefore planned around a window, not just a date.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Manali",
          items: [
            "Hotel and homestay furniture, beds and linen",
            "Café and restaurant fit-outs before the season",
            "Families moving into houses in Manali and the villages around it",
            "Government and bank postings to the town",
            "Manali to Chandigarh, Delhi and the plains",
            "Moves within the valley, Manali to Kullu and back",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Manali",
      intro: "The four-lane to Mandi through the Kiratpur–Nerchowk tunnels, then NH-3 up the Beas through Kullu.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Manali via Mandi and Kullu",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Kiratpur", km: 75, note: "Four-lane begins" },
            { name: "Mandi", km: 164 },
            { name: "Kullu", km: 229 },
            { name: "Manali", km: 270, note: "Green tax barrier" },
          ],
          footnote:
            "Distances are approximate road kilometres. The Atal Tunnel beyond Manali matters only for moves on to Lahaul.",
        },
        {
          kind: "text",
          body: [
            <>
              Two things on this road are particular to Manali. Vehicles not registered in Himachal pay a green tax
              to enter, ₹500 for a goods vehicle, paid online in advance and valid for seven days, with a printed
              slip shown at the barrier. And between Kullu and Manali, the highway that was washed out in August 2025
              reopened one-way, with heavy vehicles sent along the Left Bank road while repairs continued. We check
              which side is open before the truck leaves Kullu. For a full breakdown of 1 BHK and 2 BHK costing,
              packing and barriers from the plains, see our{" "}
              <A href={blogHref("chandigarh-se-shimla-manali")}>
                Chandigarh to Shimla and Manali hill-road moving guide
              </A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Manali areas we cover",
      intro: "The town wards, Old Manali and the villages along both banks of the Beas.",
      blocks: [
        {
          kind: "table",
          caption: "Manali areas and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            ["Mall Road and Model Town", "The town centre, busy with tourist traffic. Loading is timed for the quieter early morning."],
            ["Gompa Road and Siyal", "Town neighbourhoods off the main road, with homes, guest houses and shops."],
            ["Old Manali", "Guest houses and cafés up a narrow road across the Manalsu stream. A large truck may have to stop below."],
            ["Vashisht", "The village on the left bank, with hotels and homestays along a narrow approach."],
            ["Aleo and Prini", "Settlements on the left bank, on the road used as a diversion when the highway is damaged."],
            ["Simsa and Nehru Kund", "On the edges of town, with hotels and houses spread along the roads."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Manali",
      intro: "Prices for moves in and from Manali. Hotel and homestay moves are quoted on the room count and the items.",
      blocks: [
        priceBlock("Manali", MANALI_PRICES),
        {
          kind: "text",
          body: [
            <>
              For a hotel or homestay, send the number of rooms and a list of the heavy items, such as beds, kitchen
              equipment and water heaters. If the goods arrive before the property is ready, they can wait in{" "}
              <A href="/warehousing-services">storage on the Chandigarh side until you are ready to open</A>.{" "}
              <A href="/request-quote">Ask for a Manali quote</A> with both addresses.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Manali",
      blocks: [
        {
          kind: "climate",
          place: "Manali",
          station: "Manali",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Manali)", href: IMD_NORMALS },
          max: [10.5, 12.0, 17.1, 21.4, 24.9, 26.4, 25.7, 25.3, 24.2, 21.6, 17.3, 13.5],
          min: [-1.1, 0.3, 3.3, 6.4, 9.3, 13.0, 16.0, 16.1, 12.2, 6.3, 2.6, 0.3],
          rain: [90.0, 113.7, 154.9, 87.7, 66.4, 89.9, 201.5, 217.0, 123.4, 24.8, 31.3, 38.7],
          seasons: [
            { label: "Snow", months: [1, 2] },
            { label: "Monsoon", months: [7, 8] },
          ],
          takeaway:
            "October is the best month: the driest of the year, with days around 22°C and no snow yet. April to June also work. January nights average below freezing, March is wet with late snow and rain, and July and August bring over 200 mm each with the highest risk of road closures.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Manali",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Pay the green tax in advance",
              text: "A goods vehicle registered outside Himachal pays the ₹500 green tax. It is paid online and the slip printed before the trip, so the truck is not held at the barrier.",
            },
            {
              title: "Before the season, not during it",
              text: (
                <>
                  Hotel and café moves are easiest in October and November or in early spring, before the town fills
                  with tourist traffic. Here is{" "}
                  <A href={blogHref("best-time-to-move-to-kullu")}>when not to book a Manali move, month by month</A>.
                </>
              ),
            },
            {
              title: "Frozen pipes and appliances",
              text: (
                <>
                  In winter, drain washing machines and water purifiers fully before the move. Water left inside can
                  freeze on the way up. Going on beyond Manali? Read{" "}
                  <A href={blogHref("moving-household-goods-to-leh")}>how to send a household over the passes to Leh</A>.
                </>
              ),
            },
            {
              title: "Vehicles",
              text: (
                <>
                  A car can come up on a carrier instead of being driven on snow. See{" "}
                  <A href="/car-transportation-services">car transport to Manali</A>.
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
      title: "Planning your move in Manali",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Pick a window, ideally October or April to June, and keep a spare day.",
            "Tell us the area, the floor and how close a truck can get.",
            "For a hotel or homestay, list the rooms and the heavy items.",
            "Drain all appliances fully in winter.",
            "Pack bedding and warm clothes last, so they come out first.",
            "Carry documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book two to three weeks ahead for a move from the plains, and earlier for hotel and homestay moves before the tourist season.",
        },
      ],
    },
  ],

  servicesIntro: "All seven services are available in Manali and the villages around it.",

  faqTitle: "Questions about packers and movers in Manali",
  faqs: [
    {
      q: "How much do packers and movers charge in Manali?",
      a: "A local household move in Manali costs about ₹4,000 to ₹7,000, and a full household move to or from another city about ₹12,000 to ₹35,000. Room shifting within Kullu or Manali costs about ₹1,500 to ₹3,000, and a small office of 5 to 10 desks about ₹6,000 to ₹15,000.",
    },
    {
      q: "How far is Manali from Chandigarh?",
      a: "About 270 km by road, through Kiratpur, the four-lane to Mandi, and NH-3 through Kullu. The Kiratpur–Nerchowk four-lane, opened in March 2024, shortened the old route by 37 km.",
    },
    {
      q: "Do moving trucks pay a green tax to enter Manali?",
      a: "Yes, if the vehicle is not registered in Himachal. The green tax for a goods vehicle is ₹500, paid online, valid for seven days, and the printed slip must be shown at the barrier.",
    },
    {
      q: "Can you move furniture to Manali in winter?",
      a: "Yes, but plan for it. Snow lies in Manali from December to early March and January nights average below freezing. Winter moves are scheduled for clear days, with a spare day in the plan and appliances fully drained.",
    },
    {
      q: "What is the best month to move to Manali?",
      a: "October: the driest month of the year, with mild days and no snow yet. April to June are also good. Avoid July and August, when rain averages over 200 mm a month and the highway below Manali has been cut by floods.",
    },
    {
      q: "Do you move hotel and homestay furniture?",
      a: "Yes. We move beds, mattresses, kitchen equipment and linen for hotels, homestays and cafés. Send the number of rooms and a list of the heavy items for a quote.",
    },
  ],
};
