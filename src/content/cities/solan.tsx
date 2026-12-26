import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { IMD_NORMALS, TOWN } from "./images";
import { SOLAN_PRICES, priceBlock } from "./pricing";
import type { CityContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - 17 wards of Solan Municipal Corporation: The Tribune, Jun 2025.
 * - Universities: Dr YS Parmar UHF (Nauni), Shoolini University, JUIT (Waknaghat), MMU (Laddo, Kumarhatti); ICAR mushroom directorate at Chambaghat (Wikipedia).
 * - Cantonments: Dagshai, Sabathu, Kasauli (Wikipedia).
 * - NH-5 Parwanoo-Solan four-lane opened Jun 2021; Sanwara toll; Chakki Mor and Datiyar slide points (The Tribune).
 * - Climate: IMD 1991-2020, Solan station.
 */

export const solan: CityContent = {
  slug: "/solan",
  metaTitle: "Packers and Movers in Solan, Himachal | Trans Cargo",
  metaDescription:
    "Packers and movers in Solan for students, university staff, army families and all 17 wards. 1 BHK from ₹4,000, 69 km from Chandigarh. Free quote.",
  h1: "Packers and movers in Solan",
  lead: "Trans Cargo moves homes, student rooms and offices in Solan and between Solan and Chandigarh, 69 km down the four-lane NH-5. Room shifting costs about ₹2,500 to ₹6,000, a 1 BHK ₹4,000 to ₹9,000 and a 2 BHK ₹7,000 to ₹15,000. Many of our Solan moves follow the academic year, because four universities sit in and around the town.",
  points: ["All 17 wards and the university towns", "69 km on four-lane NH-5", "Student and staff moves"],
  image: TOWN.solan,
  priceRange: { low: 2500, high: 15000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Solan: a town that moves with the academic year",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Solan sits at around 1,500 m, about halfway between Chandigarh and Shimla. It is the district
              headquarters, and around it are four universities: Dr YS Parmar University of Horticulture and Forestry
              at Nauni, Shoolini University, Jaypee University of Information Technology at Waknaghat, and MM
              University at Laddo near Kumarhatti. The army cantonments at Dagshai, Sabathu and Kasauli are a short
              drive away.
            </>,
            <>
              That mix decides the moves we see. In July and August, students and new faculty arrive with a room or a
              small flat to set up. Around postings, army families move in and out of the cantonments. And through the
              year, families shift within Solan or down to the tricity. A student room and a three-bedroom house need
              very different crews, so tell us which one yours is.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we handle most in Solan",
          items: [
            "Student rooms and PGs near the universities",
            "Faculty and staff joining Nauni, Shoolini, JUIT or MMU",
            "Army families posted to Dagshai, Sabathu or Kasauli",
            "House moves between Solan wards",
            "Solan to Chandigarh, Mohali and Panchkula",
            "Office and shop shifting in the town",
          ],
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Solan",
      intro: "Since June 2021 the whole climb from Parwanoo to Solan has been four-lane, which made Solan the easiest hill town to reach from Chandigarh.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Solan on NH-5",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Pinjore", km: 22 },
            { name: "Parwanoo", km: 30, note: "Four-lane climb begins" },
            { name: "Dharampur", km: 51, note: "Kasauli turn-off" },
            { name: "Solan", km: 69 },
          ],
          footnote: "Distances are approximate road kilometres. The Sanwara toll plaza on this stretch takes FASTag only.",
        },
        {
          kind: "text",
          body: [
            <>
              The four-lane has not ended the landslides. Chakki Mor and Datiyar on the Parwanoo side are the two
              points that close or narrow the road most often in heavy rain, and slope protection work has been going
              on at Saproon as well. In the monsoon we look at the road reports on the morning of the move before the
              truck leaves. Starting lower down the same road? Our{" "}
              <A href="/pinjore">local movers in Pinjore</A> cover Pinjore and Kalka. If your move continues beyond
              Solan up the hills, read our{" "}
              <A href={blogHref("chandigarh-se-shimla-manali")}>
                Chandigarh to Shimla and Manali hill-route moving guide
              </A>{" "}
              for 1 BHK and 2 BHK costing, toll rules and packing prep.
            </>,
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Solan wards and nearby towns we cover",
      intro: "The Municipal Corporation has 17 wards. We cover all of them, plus the university and cantonment towns around Solan.",
      blocks: [
        {
          kind: "table",
          caption: "Solan areas and the moves we see there",
          head: ["Area", "Moves we see here"],
          rows: [
            ["Lower Bazar, Railway Station, Jawahar Park", "The old centre of town, around the bazaar and the Kalka to Shimla railway line. Busy lanes, so loading times are agreed in advance."],
            ["Chambaghat and Salogra", "The highway side towards Shimla, home to the ICAR mushroom research directorate and its staff."],
            ["Deonghat and Saproon", "The Saproon side of town, next to NH-5, where moves to and from the plains join the highway."],
            ["Shilly Road, Sunny Side, Housing Board, Madhuban Colony", "Residential wards of the town, with family homes and rented flats."],
            ["Kather, Basal Patti Kather, Tehsil Patrar, Rabaun Anji", "The outer wards of the corporation. Ask us to check the approach road when you book."],
            ["Nauni, Waknaghat, Kumarhatti", "University towns outside Solan: student rooms, hostels and faculty homes."],
            ["Dagshai, Sabathu, Kasauli", "Army cantonments within a short drive, with moves timed to postings."],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Solan",
      intro: "These are local prices within Solan. Moves to the plains and to other states are quoted for the distance.",
      blocks: [
        priceBlock("Solan", SOLAN_PRICES),
        {
          kind: "text",
          body: [
            <>
              A student room with a bed, a table and a few cartons sits at the bottom of the range. A full house with
              steps to the road sits at the top. If you are moving between Solan and the tricity, send both addresses
              and we will price the drive as well:{" "}
              <A href="/request-quote">get a quote for your Solan move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "weather",
      nav: "Best time",
      title: "When to move to Solan",
      blocks: [
        {
          kind: "climate",
          place: "Solan",
          station: "Solan",
          source: { label: "India Meteorological Department, climatological normals 1991 to 2020 (Solan)", href: IMD_NORMALS },
          max: [18.4, 19.8, 24.0, 28.8, 31.5, 31.0, 28.8, 28.2, 28.1, 27.0, 23.8, 21.0],
          min: [2.3, 4.5, 8.4, 12.5, 16.0, 18.6, 20.2, 19.8, 16.8, 10.5, 5.8, 2.8],
          rain: [49.5, 67.1, 55.9, 35.7, 51.1, 123.0, 221.6, 206.1, 148.2, 14.3, 4.5, 26.4],
          seasons: [{ label: "Monsoon", months: [7, 8, 9] }],
          takeaway:
            "October and November are the driest months, with under 15 mm of rain each. July and August bring over 200 mm each, the months when NH-5 is most likely to close. Winter nights fall to about 2°C, so a December or January move is cold but usually dry.",
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Solan",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "July is the busy month",
              text: "The academic year and the monsoon start together. If you are joining a university in Solan, book early and keep a day free in case the highway is closed.",
            },
            {
              title: "Student moves are small, not simple",
              text: "A hostel or PG room is a few cartons, but it can be on an upper floor with no lift. Tell us the floor so the right crew comes.",
            },
            {
              title: "Your bike from home",
              text: (
                <>
                  Students often want their scooter or bike in Solan.{" "}
                  <A href="/bike-transportation-services">Two-wheeler shifting to Solan</A> can go on the same booking
                  as the room.
                </>
              ),
            },
            {
              title: "Army postings",
              text: (
                <>
                  For a move to Dagshai, Sabathu or Kasauli, share the posting order date. See{" "}
                  <A href="/household-shifting-services">how a full household move is planned</A>.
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
      title: "Planning your move in Solan",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us the ward or the university, and the floor at both ends.",
            "Count the steps between the house and the road, if any.",
            "For a July or August move, keep a spare day for the monsoon.",
            "Check whether your hostel or society has fixed moving hours.",
            "If you drive your own car up, keep FASTag ready for the Sanwara toll.",
            "Carry documents and valuables with you, not in the truck.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a move within Solan, and 1 to 2 weeks ahead for July, when students, faculty and the monsoon all arrive at once.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available in Solan and the university and cantonment towns around it.",

  faqTitle: "Questions about packers and movers in Solan",
  faqs: [
    {
      q: "How much do packers and movers charge in Solan?",
      a: "Within Solan, room shifting costs about ₹2,500 to ₹6,000, a 1 BHK home ₹4,000 to ₹9,000 and a 2 BHK home ₹7,000 to ₹15,000. Moves between Solan and Chandigarh or other cities are quoted for the distance and the volume of goods.",
    },
    {
      q: "How far is Solan from Chandigarh?",
      a: "About 69 km by road on NH-5, through Pinjore, Parwanoo and Dharampur. The climb from Parwanoo to Solan has been four-lane since June 2021, so it is the quickest hill town to reach from the tricity.",
    },
    {
      q: "Do you shift student rooms near Shoolini, Nauni, JUIT and MMU?",
      a: "Yes. Student rooms, PGs and faculty homes near all four universities are covered, at Solan, Nauni, Waknaghat and Kumarhatti. A bike or scooter can travel on the same booking.",
    },
    {
      q: "What is the best time to move to Solan?",
      a: "October and November are the driest months, with under 15 mm of rain each. July and August bring over 200 mm each, when landslides at Chakki Mor and Datiyar can close NH-5. If you must move then, keep a spare day.",
    },
    {
      q: "Do you move army families to Dagshai, Sabathu and Kasauli?",
      a: "Yes. Moves to and from the cantonments near Solan are planned around the posting date. Share the date and both addresses when you ask for a quote.",
    },
    {
      q: "Does it snow in Solan?",
      a: "Only occasionally. Winter nights average about 2°C in December and January, but snow in the town itself is rare compared with Shimla. Winter moves are cold but usually dry.",
    },
  ],
};
