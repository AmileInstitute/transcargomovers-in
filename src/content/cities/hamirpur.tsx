import { A } from "@/components/page/Blocks";
import { IMD_NORMALS, TOWN } from "./images";
import { hillCostFactors } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Hamirpur: along NH-3 and NH-103 from Jhaniari to Bhota, about 790 m, 2011 population 17,604 (Wikipedia).
 * - Route via Kiratpur, Ghumarwin and Bhota, about 159 km, about an hour shorter than via Una (~200 km): The Tribune, 8 Apr 2023.
 * - Municipal corporation upgrade covering 114 villages (ThePrint/PTI, 27 Nov 2024).
 * - NIT Hamirpur at Anu, about 4 km from the bus stand (nith.ac.in); Dr Radhakrishnan GMC (2018); HP Technical University (2011) (Wikipedia).
 * - NH-3 Hamirpur-Mandi stretch cracking near Bari Mandir/Rakho (The Tribune, 16 Jul 2025); Sujanpur bridge closed to vehicles (The Tribune, 2 Jul 2025).
 * - District rainfall about 1,341 mm, about 82% in June-September (CGWB).
 * - Climate: IMD 1991-2020, Una station (no IMD station in Hamirpur; Una is lower and warmer, with similar rainfall).
 * The live Hamirpur page carried prices copied from Palampur, so no prices are shown here.
 */

export const hamirpur: CityContent = {
  slug: "/hamirpur",
  metaTitle: "Packers and Movers in Hamirpur, Himachal | Trans Cargo",
  metaDescription:
    "Packers and movers in Hamirpur, Himachal: NIT, the medical college, HPTU and homes from Jhaniari to Bhota. 159 km from Chandigarh. Free quote.",
  h1: "Packers and movers in Hamirpur, Himachal Pradesh",
  lead: "Trans Cargo moves homes and offices in Hamirpur, Himachal Pradesh, and between Hamirpur and Chandigarh, about 159 km away by the Ghumarwin route. Hamirpur is an education town, with NIT Hamirpur, a government medical college and the state technical university, so many of our moves here are faculty, doctors and students arriving or leaving with the academic year.",
  points: ["NIT, medical college and HPTU", "159 km via Ghumarwin", "No snow, monsoon planning"],
  image: TOWN.hamirpur,

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Hamirpur, a town built around its colleges",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Hamirpur stretches along a ridge at about 790 m, following the two national highways that meet here,
              NH-3 and NH-103, from Jhaniari to Bhota. It is not a tourist town. What brings people here is
              education and government: NIT Hamirpur at Anu, the Dr Radhakrishnan Government Medical College, the
              Himachal Pradesh Technical University, and the district offices.
            </>,
            <>
              The town is also growing outwards. In late 2024 the state moved to turn the municipal council into a
              municipal corporation covering 114 villages, so a Hamirpur address today can be a flat near Gandhi
              Chowk or a house in a village that has only recently joined the town.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Hamirpur",
          items: [
            "Faculty and staff joining NIT Hamirpur",
            "Doctors and staff at the medical college",
            "Students moving into rooms near Anu and Gandhi Chowk",
            "Government and police postings",
            "Hamirpur to Chandigarh, Mohali and Kharar",
            "Moves on to Palampur, Dharamshala and Mandi",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Hamirpur",
      intro:
        "The quickest way is through Kiratpur and Ghumarwin on NH-103, about 159 km. The older route through Una is about 200 km and roughly an hour longer.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Hamirpur via Ghumarwin",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Ropar", km: 45 },
            { name: "Kiratpur", km: 75, note: "Onto the four-lane" },
            { name: "Ghumarwin", km: 125, note: "Turn onto NH-103" },
            { name: "Bhota", km: 145 },
            { name: "Hamirpur", km: 159 },
          ],
          footnote:
            "Distances are approximate road kilometres. The Una route is about 200 km; the HRTC started buses on the Ghumarwin route in 2023 because it saves about an hour.",
        },
        {
          kind: "text",
          body: [
            <>
              Two road problems from 2025 are worth knowing about. On NH-3 towards Mandi, a 7 km stretch near Bari
              Mandir and Rakho was reported cracking and sinking. And towards Palampur, the bridge at Sujanpur was
              closed to vehicles during the July rains. If your move continues to the Kangra side, see{" "}
              <A href="/palampur">shifting on to Palampur through Sujanpur</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Hamirpur areas we cover",
      intro: "The whole town from Jhaniari to Bhota, the campuses, and the villages joining the new corporation.",
      blocks: [
        {
          kind: "table",
          caption: "Hamirpur areas and the moves we see there",
          head: ["Area", "Moves we see here"],
          rows: [
            ["Anu", "NIT Hamirpur, about 4 km from the main bus stand on the Tauni Devi road, and the college at Anu. Faculty homes and student rooms."],
            ["Gandhi Chowk", "The town centre and the technical university's address. Busy, so loading times are agreed in advance."],
            ["Agriculture Colony", "Around the government medical college, where doctors and staff join through the year."],
            ["Bhota Chowk and Dosarka", "The head post office area and the police lines. Government and police postings."],
            ["Jhaniari and the highway", "The other end of the ridge, along NH-3 and NH-103."],
            ["Villages joining the corporation", "Newer houses on village roads. Ask us to check the approach when you book."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Hamirpur",
      intro: "We quote Hamirpur moves after seeing the goods. The price is built from these.",
      blocks: [
        hillCostFactors("Hamirpur"),
        {
          kind: "text",
          body: [
            <>
              Hamirpur roads are milder than the high hills, so the price is mostly about volume and distance. A
              student room is a small job; a faculty family moving from another state is a full house. For faculty
              joining from far away, see{" "}
              <A href="/household-shifting-services">long-distance household shifting</A>, and{" "}
              <A href="/request-quote">ask for a quote for your Hamirpur move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Hamirpur",
      blocks: [
        {
          kind: "climate",
          place: "Hamirpur",
          station: "Una",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Una)", href: IMD_NORMALS },
          max: [19.7, 23.1, 28.5, 34.3, 38.4, 37.7, 33.9, 32.9, 32.8, 31.5, 27.5, 22.7],
          min: [3.1, 5.8, 9.5, 13.4, 18.3, 21.1, 21.8, 21.6, 19.8, 13.7, 8.0, 3.5],
          rain: [42.3, 48.3, 38.5, 24.8, 29.7, 109.1, 316.1, 338.0, 136.3, 22.8, 7.3, 19.8],
          seasons: [{ label: "Monsoon", months: [7, 8, 9] }],
          takeaway:
            "Hamirpur has no IMD station. Una, the neighbouring district town, is the closest match for rainfall, but it sits about 400 m lower, so Hamirpur runs a few degrees cooler than these figures. About 82 percent of Hamirpur district's rain falls between June and September. October to March is the easiest time to move.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Hamirpur",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Academic year moves",
              text: "NIT and the medical college take in new students and staff in July and August, right in the monsoon. Book early and keep a spare day.",
            },
            {
              title: "Campus entry",
              text: "For a move into campus housing, share the block and the entry rules, so the vehicle is cleared at the gate.",
            },
            {
              title: "A bike for the ridge",
              text: (
                <>
                  If you ride between Anu and the town, your{" "}
                  <A href="/bike-transportation-services">bike can be shifted to Hamirpur</A> on the same booking.
                </>
              ),
            },
            {
              title: "Between postings",
              text: (
                <>
                  If campus housing is not yet allotted, keep your goods in{" "}
                  <A href="/warehousing-services">short-term storage until your quarters are ready</A>.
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
      title: "Planning your move in Hamirpur",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us the area or campus, the floor and the road access.",
            "Share your joining date for NIT, medical college or university moves.",
            "Keep a spare day in July and August.",
            "Ask your hostel or campus office about moving hours.",
            "Defrost the fridge and drain the washing machine a day before.",
            "Carry documents and valuables with you.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book about two weeks ahead for a move from Chandigarh or another state, and earlier for July and August, when the academic year starts.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Hamirpur and the campuses and villages around it.",

  faqTitle: "Questions about packers and movers in Hamirpur",
  faqs: [
    {
      q: "How much do packers and movers charge in Hamirpur?",
      a: "We quote Hamirpur moves after seeing the goods, because a student room and a family house from another state are very different jobs. The price depends on the volume, the distance, the floor and the road access, and is fixed in writing before the move.",
    },
    {
      q: "How far is Hamirpur from Chandigarh?",
      a: "About 159 km through Ropar, Kiratpur and Ghumarwin on NH-103. The older route through Una is about 200 km and roughly an hour longer.",
    },
    {
      q: "Do you move faculty and students to NIT Hamirpur?",
      a: "Yes. NIT Hamirpur is at Anu, about 4 km from the bus stand. We move faculty homes, staff quarters and student rooms, planned around the joining date and the campus entry rules.",
    },
    {
      q: "Is this Hamirpur in Himachal or Uttar Pradesh?",
      a: "This page is about Hamirpur in Himachal Pradesh, the district town on NH-3 and NH-103 between Bilaspur, Mandi and Kangra. There is also a Hamirpur in Uttar Pradesh, which this page does not cover.",
    },
    {
      q: "What is the best time to move to Hamirpur?",
      a: "October to March, when the weather is dry. About 82 percent of the district's rain falls between June and September, and July and August are the wettest months, when roads such as NH-3 towards Mandi have been damaged.",
    },
  ],
};
