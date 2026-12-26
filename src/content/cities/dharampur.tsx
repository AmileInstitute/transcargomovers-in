import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { IMD_NORMALS, TOWN } from "./images";
import { hillCostFactors } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Dharampur, Kasauli tehsil, on NH-5, about 15 km from Kasauli; Kalka-Shimla railway station at about 1,480 m (Wikipedia).
 * - Garkhal junction bottleneck, single-lane roads; big buses advised via Dharampur-Mangoti Mor (The Tribune, 23 Dec 2024).
 * - Dharampur-Subathu and Dharampur-Kasauli roads blocked by landslides, Kasauli traffic via Sanawar (The Tribune, 21 Jul 2025).
 * - Lawrence School Sanawar (1847); Kasauli, Dagshai and Sabathu cantonments (Wikipedia).
 * - Climate: IMD 1991-2020, Solan station (15 to 20 km away, similar altitude).
 * No prices were published for Dharampur on the live site, so the page shows cost factors only.
 */

export const dharampur: CityContent = {
  slug: "/dharampur",
  metaTitle: "Packers and Movers in Dharampur, Solan | Trans Cargo",
  metaDescription:
    "Packers and movers in Dharampur, Solan: moves on NH-5 and the Kasauli, Sanawar and Subathu roads, 51 km from Chandigarh. Route, weather, free quote.",
  h1: "Packers and movers in Dharampur, Solan",
  lead: "Trans Cargo moves homes and offices in Dharampur in Solan district, 51 km from Chandigarh on NH-5, and up the side roads to Kasauli, Sanawar, Dagshai and Sabathu. Dharampur is where the highway meets those roads, and planning a move here mostly means planning for them: narrow junctions, single-lane stretches and monsoon slides.",
  points: ["Kasauli, Sanawar and Subathu roads", "51 km from Chandigarh on NH-5", "Planned for narrow hill junctions"],
  image: TOWN.dharampur,

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Dharampur, the junction town below Kasauli",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Dharampur is a small town in Kasauli tehsil, on NH-5 about 20 km above Parwanoo. It has a station on
              the Kalka to Shimla railway at around 1,480 m, and it is where the road to Kasauli, about 15 km away,
              leaves the highway. So most people know it as a place they pass through. For a mover it matters more
              than its size, because many homes in this part of Solan district are reached from it.
            </>,
            <>
              One point to avoid confusion: this page is about Dharampur on the Shimla highway. There is also an area
              called Dharampur in the Baddi industrial belt, which became part of the new Baddi Municipal Corporation
              in 2026. For that one, see{" "}
              <A href="/baddi">house and factory staff shifting in Baddi</A>.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle around Dharampur",
          items: [
            "Homes in Dharampur town and along NH-5",
            "Houses and cottages on the Kasauli road",
            "Staff and families at Lawrence School, Sanawar",
            "Army families posted to Kasauli, Dagshai or Sabathu",
            "Dharampur to Chandigarh, Panchkula and Mohali",
            "Moves on up the highway to Solan and Shimla",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Dharampur",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Dharampur on NH-5",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Pinjore", km: 22 },
            { name: "Parwanoo", km: 30, note: "Himachal border" },
            { name: "Dharampur", km: 51, note: "Kasauli and Subathu roads branch off" },
          ],
          footnote:
            "Distances are approximate road kilometres. Kasauli is about 15 km further up the Kasauli road from Dharampur.",
        },
        {
          kind: "text",
          body: [
            <>
              The highway up to Dharampur is four-lane, but it passes Chakki Mor, the stretch above Parwanoo where a
              section of hill collapsed in July 2023 and where the road narrows again in heavy rain. Off the highway
              the roads change character. The Tribune has called Garkhal junction, on the Kasauli road, a perennial
              bottleneck with narrow, single-lane stretches, and police have advised large buses to use the Mangoti
              Mor route instead. A moving truck faces the same choice, so we plan the vehicle size around your address
              rather than around the highway. Coming up from Pinjore or Kalka? See our{" "}
              <A href={blogHref("pinjore-se-solan-shimla")}>
                Pinjore to Parwanoo, Solan and Shimla hill moving guide
              </A>{" "}
              and our <A href="/pinjore">packers and movers in Pinjore</A>, who load moves from that side.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Roads and places we cover from Dharampur",
      intro: "Most addresses here are described by the road they are on. This is how a move on each one usually works.",
      blocks: [
        {
          kind: "table",
          caption: "Dharampur area roads and what a move on them involves",
          head: ["Road or place", "What a move here usually involves"],
          rows: [
            ["Dharampur town and NH-5", "Homes and shops on or near the highway. The easiest loading in the area, but traffic on the highway sets the timing."],
            ["Kasauli road and Garkhal", "Narrow, single-lane stretches. Depending on the house, a smaller vehicle or a transfer at a wider point may be needed."],
            ["Sanawar", "Lawrence School and the homes around it. The Sanawar road was also the diversion when the Kasauli road was blocked in July 2025."],
            ["Subathu road", "The road towards the Sabathu cantonment and Dagshai. It was blocked by slides in July 2025, so monsoon moves need a spare day."],
            ["Kumarhatti", "On the highway between Dharampur and Solan, near MM University."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Dharampur",
      intro:
        "The price depends far more on your exact road than on the town. These are the things a Dharampur quote is built from.",
      blocks: [
        hillCostFactors("Dharampur"),
        {
          kind: "text",
          body: [
            <>
              A home on the highway costs about the same to move as one in Solan. A cottage up a single-lane road
              towards Kasauli costs more, because of the smaller vehicle or the transfer, and the extra time. Tell us
              the road, the nearest landmark and whether a truck has reached the house before, and you get a fixed
              written price: <A href="/request-quote">get a quote for your Dharampur move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Dharampur",
      blocks: [
        {
          kind: "climate",
          place: "Dharampur",
          station: "Solan",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Solan)", href: IMD_NORMALS },
          max: [18.4, 19.8, 24.0, 28.8, 31.5, 31.0, 28.8, 28.2, 28.1, 27.0, 23.8, 21.0],
          min: [2.3, 4.5, 8.4, 12.5, 16.0, 18.6, 20.2, 19.8, 16.8, 10.5, 5.8, 2.8],
          rain: [49.5, 67.1, 55.9, 35.7, 51.1, 123.0, 221.6, 206.1, 148.2, 14.3, 4.5, 26.4],
          seasons: [{ label: "Monsoon", months: [7, 8, 9] }],
          takeaway:
            "Solan, 15 to 20 km away at a similar height, is the nearest weather station. Its records show October and November as the driest months. July and August are the wettest, and in July 2025 rain blocked both the Kasauli and the Subathu roads from Dharampur.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Dharampur",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Name the road, not just the town",
              text: "Dharampur, Garkhal, Sanawar and Kasauli addresses are reached by different roads. The road decides the vehicle, so put it in your enquiry.",
            },
            {
              title: "A smaller vehicle for side roads",
              text: "Where a full-size truck cannot climb a side road, goods can be moved to a smaller vehicle at a wider point. It adds a step, but it avoids a truck stuck on a bend.",
            },
            {
              title: "School and posting dates",
              text: (
                <>
                  Moves for Sanawar staff and cantonment families cluster around term starts and postings. Book early
                  and see <A href="/household-shifting-services">what a full home move includes</A>.
                </>
              ),
            },
            {
              title: "Vehicles and storage",
              text: (
                <>
                  Bringing a car up too? <A href="/car-transportation-services">Car transport to the Kasauli hills</A>{" "}
                  can be booked with the house move.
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
      title: "Planning your move in Dharampur",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us the road and the nearest landmark for both addresses.",
            "Ask whether a truck has reached your house before, and what size.",
            "Count the steps between the house and the road.",
            "Keep a spare day for moves between July and September.",
            "Start early in the day, before traffic builds at the junctions.",
            "Keep documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book about a week ahead, and earlier for moves timed to school terms or army postings.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Dharampur and along the Kasauli, Sanawar and Subathu roads.",

  faqTitle: "Questions about packers and movers in Dharampur",
  faqs: [
    {
      q: "How much do packers and movers charge in Dharampur?",
      a: "It depends mostly on the road your home is on. A home on NH-5 costs about the same to move as one in Solan; a house up a narrow road towards Kasauli costs more because it may need a smaller vehicle or a transfer. Share the road and landmark for a fixed written quote.",
    },
    {
      q: "How far is Dharampur from Chandigarh?",
      a: "About 51 km by road on NH-5, through Pinjore and Parwanoo. Kasauli is about 15 km further from Dharampur, up the Kasauli road.",
    },
    {
      q: "Can a moving truck reach houses on the Kasauli road?",
      a: "Not always. Garkhal junction and parts of the Kasauli road are narrow and single-lane. Depending on the house, we use a smaller vehicle or move goods to one at a wider point. Tell us the exact location when you ask for a quote.",
    },
    {
      q: "Is this Dharampur near Kasauli or the one in Baddi?",
      a: "This page covers Dharampur in Kasauli tehsil, on the Shimla highway below Kasauli. The Dharampur area in the Baddi industrial belt is a different place, now part of the Baddi Municipal Corporation, and is covered on our Baddi page.",
    },
    {
      q: "What is the best time to move to Dharampur?",
      a: "October and November, the driest months at the nearest weather station in Solan. In July and August heavy rain can block side roads: in July 2025 both the Kasauli and the Subathu roads from Dharampur were closed by slides.",
    },
    {
      q: "Do you move families to Sanawar, Kasauli, Dagshai and Sabathu?",
      a: "Yes. We move school staff, army families and households to all four, planned around the road to each address and the joining or posting date.",
    },
  ],
};
