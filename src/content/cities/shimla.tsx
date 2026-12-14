import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { IMD_NORMALS, TOWN } from "./images";
import { SHIMLA_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Homes without road access: The Tribune, Oct 2021, "Many Shimla areas difficult to access during emergency".
 * - Sealed and restricted roads: hpshimla.nic.in (local transportation and parking); permit fee revision, ThePrint, Jul 2026.
 * - Winter traffic plan (20 Dec to 20 Jan, large trucks off roads 8-12 and 16-20): Oneindia, Dec 2023.
 * - NH-5: Parwanoo-Solan four-lane opened 24 Jun 2021; Chakki Mor collapse Jul 2023 (The Tribune, Jul 2025).
 * - Sanwara toll plaza opened 19 Apr 2021, FASTag compulsory (The Tribune).
 * - Snow normals Jan 42 cm, Feb 43 cm (IMD 1990-2010, via Wikipedia); climate: IMD 1991-2020, Shimla station.
 */

export const shimla: CityContent = {
  slug: "/shimla",
  metaTitle: "Packers and Movers in Shimla | Hill Shifting | Trans Cargo",
  metaDescription:
    "Packers and movers in Shimla for homes reached by steps, sealed-road areas and NH-5 moves from Chandigarh. 1 BHK from ₹5,000. Best months and free quote.",
  h1: "Packers and movers in Shimla",
  lead: "Trans Cargo moves homes and offices in Shimla and between Shimla and Chandigarh, 116 km down NH-5. A 1 BHK move within Shimla costs about ₹5,000 to ₹10,000 and a 3 BHK ₹12,000 to ₹25,000. Most of the work is planning for what Shimla is known for: houses reached by steps, roads where vehicles need a permit, and weather that closes the highway.",
  points: ["Homes reached by steps and walkways", "116 km from Chandigarh on NH-5", "Planned around snow and monsoon"],
  image: TOWN.shimla,
  priceRange: { low: 3000, high: 25000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Shifting in Shimla is mostly about the last hundred metres",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              The drive from Chandigarh to Shimla is the easy part. The hard part is the distance between the road and
              your door. A survey reported by The Tribune in 2021 found that in Lower Bazaar, Ruldhu Bhatta, Kaithu,
              Chamiyana and Phagli more than 80 percent of houses are away from a motorable road, reached by stairs and
              narrow walkways. Parts of Kanlog, Malyana, Annandale and Boileauganj are the same.
            </>,
            <>
              So a Shimla move is planned from the house outwards. We ask how many steps there are, how wide the path
              is, where a vehicle can stop and for how long. That decides how many people come, how the furniture is
              taken apart, and how long loading takes. A sofa that leaves a Chandigarh flat in ten minutes can take far longer
              to carry up from a house below the Cart Road.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Shimla",
          items: [
            "Government staff posted to or from the state capital",
            "Army families moving with ARTRAC and the Jutogh cantonment",
            "Doctors and students at IGMC and Himachal Pradesh University",
            "House moves within Shimla, Sanjauli to New Shimla and similar",
            "Shimla to Chandigarh, Mohali or Panchkula on retirement or transfer",
            "Long-distance moves to Delhi and other states",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Shimla",
      intro:
        "NH-5 climbs from the plains at Parwanoo. The four-lane section to Solan opened in 2021; above Solan the widening is still going on in stages.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Shimla on NH-5",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Pinjore", km: 22 },
            { name: "Parwanoo", km: 30, note: "Himachal border, start of the climb" },
            { name: "Dharampur", km: 51, note: "Past the Chakki Mor slide zone" },
            { name: "Solan", km: 69, note: "End of the four-lane from Parwanoo" },
            { name: "Kandaghat", km: 85 },
            { name: "Shimla", km: 116 },
          ],
          footnote:
            "Distances are approximate road kilometres. The state tourism department puts the drive at about 3 hours 15 minutes by car; a loaded truck takes longer.",
        },
        {
          kind: "text",
          body: [
            <>
              Three things on this road affect a move. The Sanwara toll plaza, on the Parwanoo to Solan stretch, takes
              FASTag only. Chakki Mor, before Dharampur, is the stretch where a 70 metre section of hill collapsed in
              July 2023, and it has narrowed to one lane in later monsoons too. And in Shimla itself, during the
              winter tourist rush the district traffic plan has kept large trucks off city roads at peak hours (in
              2023, from 8 am to noon and 4 pm to 8 pm between 20 December and 20 January). We check the current
              restrictions before we fix your loading time. Moving household goods up from the Tricity? Check our{" "}
              <A href={blogHref("chandigarh-se-shimla-manali")}>
                Chandigarh se Shimla and Manali pahadi moving guide
              </A>{" "}
              for 1 BHK and 2 BHK costing, pickup shuttle tips and packing checklist.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Shimla neighbourhoods and what a move there involves",
      intro: "Every ward of the Municipal Corporation is covered, along with the towns on the road out to Solan.",
      blocks: [
        {
          kind: "table",
          caption: "Shimla areas and the usual access for a moving vehicle",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "Lower Bazaar, Ruldhu Bhatta, Kaithu, Phagli",
              "Older neighbourhoods where most houses are off the road. Goods are carried by hand along stairs and walkways to the vehicle.",
            ],
            [
              "Mall Road and the Ridge",
              "Sealed roads, where vehicles need a permit from the district administration. The loading point is agreed before the day.",
            ],
            [
              "Chhota Shimla, Kasumpti, Panthaghati",
              "The southern side, around the State Secretariat. The road from Chhota Shimla to the Mall is a restricted road.",
            ],
            [
              "Sanjauli, Dhalli, Lakkar Bazaar",
              "Busy residential areas on the eastern side, near IGMC. The vehicle stops on the main road, so plan where.",
            ],
            [
              "New Shimla",
              "A planned housing colony that joined the Municipal Corporation in 2006 and 2007, with better road access than the old town.",
            ],
            [
              "Summer Hill, Boileauganj, Annandale",
              "The western side, around Himachal Pradesh University. Some homes in Boileauganj and Annandale have no road to the door.",
            ],
            [
              "Totu and Jutogh",
              "The western edge near the Jutogh cantonment, where army postings bring moves in and out through the year.",
            ],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Shimla",
      intro:
        "Shimla prices are higher than the same move in Chandigarh, mainly because of the hand-carrying and the time on hill roads.",
      blocks: [
        priceBlock("Shimla", SHIMLA_PRICES),
        {
          kind: "text",
          body: [
            <>
              The two numbers that change a Shimla quote most are the number of steps between the house and the
              vehicle, and the floor. Tell us both, plus the address at the other end, and the price you get will
              hold on the day. For a car going down to the plains, see{" "}
              <A href="/car-transportation-services">car shifting from Shimla on a carrier</A>, and{" "}
              <A href="/request-quote">ask for your Shimla quote</A> with both addresses.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "The best time of year to move to or from Shimla",
      blocks: [
        {
          kind: "climate",
          place: "Shimla",
          station: "Shimla",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Shimla)", href: IMD_NORMALS },
          max: [9.3, 10.3, 14.5, 19.8, 23.0, 23.8, 21.3, 20.5, 20.4, 18.9, 15.4, 11.9],
          min: [1.7, 2.4, 6.1, 10.8, 13.6, 15.1, 14.6, 14.2, 12.9, 10.5, 7.0, 4.0],
          rain: [79.6, 82.6, 78.6, 58.3, 82.2, 191.8, 328.3, 351.3, 164.5, 30.3, 13.6, 26.2],
          seasons: [
            { label: "Snow", months: [1, 2] },
            { label: "Monsoon", months: [7, 8, 9] },
          ],
          takeaway:
            "The easiest months are April to mid-June and October to November: dry roads and mild days. July and August average over 300 mm of rain each, when slides on NH-5 are most likely. January and February bring Shimla's snow, about 40 cm a month on average.",
        },
        {
          kind: "text",
          body: [
            <>
              October and November are the driest months of the year in Shimla, which is why we suggest them for
              moves that can wait. A winter move is still possible: start in the morning and keep a spare day in the
              plan in case snow closes the upper roads.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Shimla",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Count the steps",
              text: "Before the survey, count the steps between your door and the nearest point a vehicle can reach. It is the single most useful number for a Shimla quote.",
            },
            {
              title: "Furniture through narrow doors",
              text: "Old Shimla houses have narrow stairwells and low doors. Beds and wardrobes are taken apart inside, and some large items may not go out the way they came in.",
            },
            {
              title: "Damp in storage",
              text: (
                <>
                  Goods kept in Shimla through the monsoon pick up damp. If you need to store furniture between homes,
                  use <A href="/warehousing-services">dry storage near Chandigarh while you settle in</A>.
                </>
              ),
            },
            {
              title: "Moving a pet up the hill",
              text: (
                <>
                  Many dogs get car sick on the bends after Parwanoo. See{" "}
                  <A href="/pet-moving-services">how we drive pets to hill towns</A> before the day.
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
      title: "Planning your move in Shimla",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us the number of steps and the width of the path at both addresses.",
            "If your house is on a sealed or restricted road, tell us when you ask for the quote.",
            "Keep a spare day for moves between July and September, and in January and February.",
            "Ask your landlord or society where a vehicle can stop, and for how long.",
            "Book 1 to 2 weeks ahead for government and army transfer seasons.",
            "Carry documents, jewellery and medicines in your own bag, not in the truck.",
          ],
        },
        {
          kind: "note",
          title: "Moving from Shimla to Chandigarh",
          body: "Most of our Shimla moves run downhill, on retirement or transfer to Chandigarh, Mohali and Panchkula. A house loaded in Shimla in the morning can usually be unloaded in the tricity the same evening.",
        },
      ],
    },
  ],

  servicesIntro:
    "All seven services are available in Shimla, for moves within the town and between Shimla and anywhere in India.",

  faqTitle: "Questions about packers and movers in Shimla",
  faqs: [
    {
      q: "How much do packers and movers charge in Shimla?",
      a: "Within Shimla, room shifting costs about ₹3,000 to ₹6,500, a 1 BHK ₹5,000 to ₹10,000, a 2 BHK ₹8,000 to ₹16,000 and a 3 BHK ₹12,000 to ₹25,000. The steps between the house and the vehicle, the floor and the distance to the new address decide where in that range your move falls.",
    },
    {
      q: "What if my house in Shimla has no road access?",
      a: "That is common in Shimla. The vehicle stops at the nearest point on the road and our team carries everything by hand along the stairs or walkway. Tell us the number of steps when you ask for a quote, so the right number of people is sent.",
    },
    {
      q: "Can a moving truck go on Mall Road or the Ridge?",
      a: "The Mall, the Ridge and the roads leading to them from the Cart Road are sealed or restricted roads, where vehicles need a permit from the district administration. For homes in these areas, the loading point is planned in advance and goods are carried the rest of the way.",
    },
    {
      q: "How far is Shimla from Chandigarh, and how long does the move take?",
      a: "Shimla is about 116 km from Chandigarh on NH-5. The state tourism department puts the drive at about three and a quarter hours by car; a loaded truck is slower. A household loaded in Shimla in the morning is normally unloaded in Chandigarh the same day.",
    },
    {
      q: "What is the best time of year to shift to Shimla?",
      a: "April to mid-June and October to November. Those months are mostly dry and mild. July and August average over 300 mm of rain each, when landslides on NH-5 are most likely, and January and February bring around 40 cm of snow a month.",
    },
    {
      q: "Do you move government and army staff transferred to Shimla?",
      a: "Yes. Many moves into and out of Shimla are postings to the state government, ARTRAC, the Jutogh cantonment, IGMC and the university. Share your joining date and both addresses, and the move is planned around it.",
    },
  ],
};
