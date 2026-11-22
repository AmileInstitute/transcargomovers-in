import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - City plan: Phase I, Sectors 1 to 30, planned at low density; Phase II, Sectors 31 to 47, planned denser;
 *   no Sector 13 in the original plan (Housing.com, "All about Chandigarh Master Plan").
 * - Panjab University, Sector 14 (GMCH information proforma, gmch.gov.in). PU Girls Hostel No. 11 on the Sector 25
 *   campus (The Tribune). PGIMER, Madhya Marg, Sector 12 (rarediseases.mohfw.gov.in hospital listing).
 *   GMCH, Sector 32 A (gmch.gov.in). Punjab Engineering College, Sector 12, a few minutes' walk from PU and PGI
 *   (pec.ac.in/location). Post Graduate Government College, Sector 11, with a hostel in Sector 15-B (GC-11 hostel
 *   prospectus 2025-26).
 * - Schools: St. John's High School, Sacred Heart Sr. Sec. School, St. Kabir Public School and Strawberry Fields
 *   High School, all Sector 26; Carmel Convent, Sector 9B (UT Education Department list of recognised private
 *   schools, chdeducation.gov.in; Carmel Convent nursery schedule 2026-27). Entry-class admissions in private
 *   schools from 8 December for the 2026-27 session (The Tribune).
 * - Rose Garden, Jan Marg, Sector 16, set up 1967 (Chandigarh Tourism). Sector 17 plaza as the city centre and
 *   Shastri Market, Sector 22 (Chandigarh Tourism shopping page; travel guides). ISBT Sector 17 and ISBT Sector 43
 *   (CTU listings). IT Park (Rajiv Gandhi Chandigarh Technology Park) beside Sukhna Lake in the east, reached from
 *   Panchkula (DLF Techpark page; travel listings).
 * - PG rents and sectors: The Tribune, 24 Feb 2020, "Students packed like sardines in dingy PGs of Chandigarh":
 *   Sector 15 PGs Rs 7,500 to Rs 15,000 a bed, the costliest in the city; Sector 21 Rs 5,000 to 7,000 a bed without
 *   food; many PGs in Sectors 22, 32, 34, 35 and 36. Fire at a Sector 32 PG and raids on unregistered PGs (The Tribune).
 * - Upper floors by stairs in older sectors: site copy (cost guide, /mohali).
 * - SERP check, "best sectors in Chandigarh for families and students" (US-based search tool): results are real
 *   estate blogs (MyGate, Houssed, Aditya Birla Capital) listing posh sectors and property prices. None sorts
 *   sectors by the institutions people actually commute to, gives a dated PG rent, mentions the school admission
 *   calendar or PG safety, or says what moving into an older sector house involves. This post does.
 */

export const bestSectors: BlogContent = {
  slug: "best-sectors-in-chandigarh-for-families-students",
  metaTitle: "Best Sectors in Chandigarh for Families and Students",
  metaDescription:
    "Which Chandigarh sectors suit families and students: what is near PU, PGIMER, GMCH, the Sector 26 schools and the IT Park, PG rents, and moving tips.",
  h1: "Best sectors in Chandigarh for families and students",
  lead: "Pick a Chandigarh sector by what you will travel to every day. Students at Panjab University mostly live in and around Sectors 14 and 15, or in the PG-heavy Sectors 22 and 32 to 36. Families usually choose the low-density northern sectors near the school cluster in Sector 26, Carmel Convent in 9B and the hospitals in Sectors 12 and 32. This guide maps what is where, with a table to compare.",
  excerpt: "Which sectors are near Panjab University, PGIMER, GMCH, the big schools and the IT Park, and what moving into each one involves.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/doorstep.webp",
    alt: "Trans Cargo mover handing a sealed carton to a couple at the door of their new home",
  },

  sections: [
    {
      id: "layout",
      title: "How Chandigarh's sectors are laid out",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Chandigarh is a grid of numbered sectors, each roughly a self-contained neighbourhood with its own
              market, school and green belt. The original plan had two phases. Sectors 1 to 30 in the north were
              planned at low density, with larger plots and houses. Sectors 31 to 47 in the south were planned
              denser, which is why they hold more flats and smaller homes. There is no Sector 13 in the original
              plan.
            </>,
            <>
              That split still shapes everyday life. Northern sectors are quieter and greener and cost more to rent.
              Southern sectors are busier, cheaper and closer to the Mohali and Zirakpur borders. Either way, a move
              between them is short: our{" "}
              <A href="/">local shifting between Chandigarh sectors</A> is usually done in a day.
            </>,
          ],
        },
      ],
    },
    {
      id: "compare",
      title: "Chandigarh sectors compared",
      intro: "What each group of sectors is close to, who it suits, and what to expect on moving day.",
      blocks: [
        {
          kind: "table",
          caption: "Chandigarh sectors for families, students and working people",
          head: ["Sector", "What is close", "Suits", "Moving-day note"],
          rows: [
            ["14 and 15", "Panjab University main campus (14); Post Graduate Government College hostel (15-B)", "Students, university staff", "Older houses; PG rooms are often upper floors reached by stairs"],
            ["11 and 12", "PGIMER and Punjab Engineering College (12); Post Graduate Government College (11)", "Hospital staff, students, families", "Low-density houses; check where the truck can stand"],
            ["9 and 16", "Carmel Convent (9B); Rose Garden on Jan Marg (16)", "Families", "Mostly independent houses; upper floors usually by stairs"],
            ["26", "St. John's, Sacred Heart, St. Kabir and Strawberry Fields schools", "Families with school-age children", "School-hour traffic; avoid loading at opening and closing time"],
            ["17 and 22", "City centre plaza and ISBT-17 (17); Shastri Market and many PGs (22)", "Working people, students", "Busy markets; load early, before the shops open"],
            ["32 to 36", "GMCH (32); a large number of PGs (32, 34, 35, 36)", "Students, hospital staff, first jobs", "Denser Phase II housing with more flats"],
            ["43", "ISBT-43, the interstate bus terminus", "People who travel often", "Busy main roads; plan parking ahead"],
            ["IT Park, beside Sukhna Lake", "Chandigarh's technology park, reached from the Panchkula side", "IT staff", "Manimajra and Panchkula are closer than the southern sectors"],
          ],
          footnote: "Locations from the institutions' own listings and the UT Education Department. Check the exact distance from the house you are looking at.",
        },
      ],
    },
    {
      id: "families",
      title: "For families: schools, hospitals and green space",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "The Sector 26 school cluster",
              text: "Four well-known private schools stand in Sector 26: St. John's, Sacred Heart, St. Kabir and Strawberry Fields. Families with children in these schools often look at the sectors around 26 to cut the school run.",
            },
            {
              title: "Carmel Convent and the northern sectors",
              text: "Carmel Convent is in Sector 9B. The northern sectors around it, 8 to 11 and 16, have larger houses and the Rose Garden on Jan Marg in Sector 16, open daily from early morning.",
            },
            {
              title: "Two big hospitals",
              text: "PGIMER on Madhya Marg in Sector 12 and GMCH in Sector 32 A are the two large public hospitals. Families with an elderly parent or ongoing treatment often choose by distance to one of them.",
            },
            {
              title: "Time the move to the admission calendar",
              text: "Private schools in Chandigarh ran a common entry-class admission process from 8 December for the 2026-27 session. If you are moving with a small child, check the school's dates before you fix the moving month.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If a newer flat with a lift and a covered car park matters more than a Chandigarh address, many families
              look across the border at{" "}
              <A href="/mohali">flats in Mohali&apos;s newer high-rise sectors</A>, where the societies along Airport
              Road are a short drive from the southern sectors. For the practical differences, read{" "}
              <A href={blogHref("local-shifting-packers-and-movers-in-mohali-vs-chandigarh")}>
                how a move inside Mohali compares with one inside Chandigarh
              </A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "students",
      title: "For students: around Panjab University and the colleges",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Panjab University&apos;s main campus is in Sector 14, with more of the campus, including a girls&apos;
              hostel, in Sector 25. Punjab Engineering College and PGIMER are next door in Sector 12. Hostel seats run
              short, so most students rent a PG room. In February 2020 The Tribune found Sector 15 had the costliest
              PGs in the city, at ₹7,500 to ₹15,000 a bed, while beds in Sector 21 went for ₹5,000 to ₹7,000 without
              food. Sectors 22, 32, 34, 35 and 36 had a large number of PGs too. Rents will have moved since, so treat
              these as a guide to which sectors cost more, not as today&apos;s prices.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Before you take a PG room",
          items: [
            "Count the beds in the room and the flat. Overcrowding was the main complaint in The Tribune's survey.",
            "Look for a second way out and a working fire extinguisher. A fire at a PG in Sector 32 led the administration to raid unregistered PGs.",
            "Ask whether the PG is registered, and get the rent and the deposit in writing.",
            "Check the walk or bus ride to your department at the time your classes start.",
            "Ask whether the room is on an upper floor and whether your furniture will go up the stairs.",
          ],
        },
      ],
    },
    {
      id: "working",
      title: "For working people: Sector 17, 22 and the IT Park",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Sector 17 is the city centre, with the main shopping plaza, offices and the ISBT-17 bus stand. Sector 22
              next to it has Shastri Market and a lot of rented rooms, and suits people who want to walk to work and
              to buses. ISBT-43 in the south handles interstate buses, which helps anyone who travels to Delhi or
              Himachal often. The IT Park is at the other end of town, beside Sukhna Lake and reached from the
              Panchkula side, so people working there often live in Manimajra, Panchkula or the eastern sectors rather
              than the south. Moving a shop rather than a home in these markets? Follow{" "}
              <A href={blogHref("shifting-shop-showroom")}>the night-move plan for a Chandigarh sector market shop</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "moving-in",
      title: "Moving into an older sector house",
      intro: "Many homes in the older sectors are independent houses, and the upper floors are often let as separate units. That changes how a move is planned.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Expect stairs. Upper floors in older houses rarely have a lift, so beds and wardrobes are taken apart before they go up.",
            "Measure the staircase turn. A three-seater sofa or a double-door fridge may not make the corner.",
            "Check where the truck can stand. Inner roads are narrow, and a long carry from the truck adds time.",
            "Tell the landlord the date, and ask about the water and electricity meters before you move in.",
            "Plan the first night: beds, a fan or heater, the kitchen basics and the bathroom carton.",
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about choosing a sector in Chandigarh",
  faqs: [
    {
      q: "Which sector in Chandigarh is best for families?",
      a: "Families usually prefer the low-density northern sectors, from 8 to 11 and 15 to 16, and the area around Sector 26, which has four well-known schools. These sectors are quieter and greener and close to PGIMER in Sector 12. They also cost more to rent than the southern sectors from 31 onwards.",
    },
    {
      q: "Which sector is best for Panjab University students?",
      a: "Sector 15 is next to the main campus in Sector 14 and is the most convenient, but in 2020 it had the costliest PGs in the city, at ₹7,500 to ₹15,000 a bed. Sectors 21, 22 and 32 to 36 have many cheaper PGs and are a short bus ride from the university.",
    },
    {
      q: "Which sectors are close to PGIMER and GMCH?",
      a: "PGIMER is on Madhya Marg in Sector 12, a few minutes' walk from Panjab University and Punjab Engineering College. GMCH is in Sector 32 A, in the denser southern half of the city where PG rooms and flats are plentiful. Hospital staff and students often rent in the sectors bordering either campus.",
    },
    {
      q: "Where should I live if I work at Chandigarh IT Park?",
      a: "The IT Park sits beside Sukhna Lake on the eastern edge of Chandigarh and is reached from the Panchkula side. Manimajra, Panchkula and the eastern sectors are the shortest commutes. Living in the southern sectors or in Mohali means a cross-city drive every day.",
    },
    {
      q: "Is moving into an old sector house harder than moving into a flat?",
      a: "Usually a little. Upper floors in older sector houses rarely have a lift, so large furniture is dismantled and carried up the stairs. Inner roads are narrow, so the truck may stand some distance away. Tell your mover the floor and the parking situation when you ask for a quote.",
    },
  ],
};
