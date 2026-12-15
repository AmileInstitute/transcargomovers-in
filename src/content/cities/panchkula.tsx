import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const panchkula: CityContent = {
  slug: "/panchkula",
  metaTitle: "Packers and Movers Panchkula | 1 BHK ₹3,500+ | Trans Cargo",
  metaDescription:
    "Packers and movers in Panchkula for every sector, MDC and trans-Ghaggar. 1 BHK shifting from ₹3,500, kothi and society moves, office shifting. Free quote.",
  h1: "Packers and movers in Panchkula",
  lead: "Trans Cargo moves homes and offices across Panchkula's sectors, Mansa Devi Complex and the sectors beyond the Ghaggar, and between Panchkula, Chandigarh and Mohali. A local 1 BHK move costs about ₹3,500 to ₹8,000 and a 2 or 3 BHK ₹6,500 to ₹15,000, usually completed the same day.",
  points: ["All sectors, MDC and trans-Ghaggar", "Kothi floors and society flats", "About 12 km from our Chandigarh base"],
  image: HERO.cartons,
  priceRange: { low: 1500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Moving in Panchkula: a city of sectors, kothis and society flats",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Panchkula is a planned Haryana city laid out in numbered sectors, a short drive from Chandigarh. Most
              homes here are one of two kinds. There are kothis, where each floor is often a separate household
              reached by its own staircase. And there are flats in group-housing societies, concentrated in Sector 20
              and in the newer sectors across the Ghaggar.
            </>,
            <>
              The two are packed the same way but moved differently. A first-floor kothi set comes down the stairs
              piece by piece, while a society flat depends on the lift and the hours the society allows. Army families
              posted at Chandimandir, and staff of the Industrial Area and the IT Park, add a steady flow of transfers
              in and out of the city.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we do most often in Panchkula",
          items: [
            "Sector to sector within Panchkula",
            "Panchkula to Chandigarh or Mohali, and back",
            "Flat shifting in Sector 20 societies",
            "Kothi floors, ground to second floor",
            "Office and shop shifting in the Industrial Area",
            "Long-distance moves on transfer or posting",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Areas of Panchkula we cover",
      intro: "Every sector of Panchkula is covered, on both sides of the Ghaggar.",
      blocks: [
        {
          kind: "table",
          caption: "Panchkula localities and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "Sectors 2 to 12A and 15 to 17",
              "Plotted kothis, often let out floor by floor. Upper floors are reached by stairs, so large furniture is dismantled first.",
            ],
            [
              "Sector 20",
              "The city's main cluster of group-housing societies. Lifts, gate passes and fixed moving hours decide the schedule.",
            ],
            [
              "Mansa Devi Complex, Sectors 4 to 6",
              "Larger houses and newer apartments near the Mansa Devi temple, often with more furniture per home.",
            ],
            [
              "Sectors 23 to 28, across the Ghaggar",
              "Newer sectors with both societies and plotted houses. A slightly longer run to Chandigarh and Mohali.",
            ],
            [
              "Industrial Area and IT Park, Sector 22",
              "Offices, showrooms and commercial units. Moves are planned outside working hours.",
            ],
            [
              "Chandimandir side",
              "Defence families moving on posting, usually a long-distance move tied to a reporting date.",
            ],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Panchkula",
      intro: "Typical prices for moves that start or end in Panchkula, including packing, loading, transport and unloading.",
      blocks: [
        priceBlock("Panchkula"),
        {
          kind: "text",
          body: [
            <>
              For a kothi, the floor matters more than the distance. Bringing a full household down from a second
              floor by staircase takes more people and more time than loading from the ground floor, and that shows in
              the quote. For a society flat, check whether the service lift is free on your date. To compare movers
              fairly, read our guide to{" "}
              <A href={blogHref("packers-and-movers-panchkula-reviews")}>
                Panchkula moving charges and how to read reviews
              </A>
              , then <A href="/request-quote">ask us for a fixed price</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Panchkula",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Kothi floors",
              text: "If you rent one floor of a kothi, tell us which floor and how wide the staircase is. It decides the crew size and whether wardrobes and beds are taken apart inside.",
            },
            {
              title: "Sector 20 societies",
              text: "Most societies want the resident to inform the office in advance and allow goods movement only in set hours. We plan loading and unloading inside that window.",
            },
            {
              title: "Postings and transfers",
              text: "A posting usually comes with a fixed date for vacating the old home and reporting at the new one. Book as soon as the orders arrive, and tell us both dates.",
            },
            {
              title: "First stop for the hills",
              text: (
                <>
                  Panchkula is where the plains end. Moves to Pinjore, Kalka, Solan and Shimla start on this road, and
                  they are loaded and packed for a hill drive—compare{" "}
                  <A href={blogHref("packers-and-movers-cost-in-pinjore")}>
                    Pinjore, Kalka and Panchkula shifting rates
                  </A>{" "}
                  before you book, or see how our <A href="/pinjore">movers for Pinjore and Kalka</A> plan a move
                  there.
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
      title: "Planning your move in Panchkula",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell your landlord or society office the moving date a few days ahead.",
            "Note the floor, the staircase width and the lift size at both addresses.",
            "Ask where the truck may stand: inside the society, or on the sector road outside the house.",
            "Settle electricity, water and society dues, and collect a clearance if your society issues one.",
            "Defrost the fridge and drain the washing machine a day before.",
            "Carry valuables, documents and a day-one bag with you, not in the truck.",
            <>
              Bringing a full-size truck into Panchkula or Chandigarh sectors? Check{" "}
              <A href={blogHref("truck-no-entry-timings")}>
                Panchkula and Chandigarh heavy truck no-entry hours
              </A>{" "}
              before booking your start time.
            </>,
            <>
              Coming from Chandigarh or Mohali? Keep the packing list and your self-declaration with the driver: see{" "}
              <A href={blogHref("e-way-bill-household")}>why used household goods need no e-way bill</A>.
            </>,
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a local move. March to May and October to November are the busiest months for relocation in the tricity, so 10 to 15 days ahead is safer then.",
        },
      ],
    },
  ],

  servicesIntro:
    "All seven services are available at any address in Panchkula, on their own or combined in one booking.",

  faqTitle: "Questions about packers and movers in Panchkula",
  faqs: [
    {
      q: "How much do packers and movers charge in Panchkula?",
      a: "For a local move in Panchkula or within the tricity, room shifting costs about ₹1,500 to ₹4,000, a 1 BHK flat ₹3,500 to ₹8,000 and a 2 or 3 BHK home ₹6,500 to ₹15,000. A household move to another city in the region costs about ₹9,000 to ₹24,000. The exact price depends on volume, floor and distance.",
    },
    {
      q: "Which areas of Panchkula do you cover?",
      a: "We cover every sector of Panchkula, including Mansa Devi Complex, Sector 20, the sectors across the Ghaggar, the Industrial Area and the IT Park, as well as nearby Pinjore, Kalka and Zirakpur.",
    },
    {
      q: "Can you shift me from Panchkula to Chandigarh or Mohali in one day?",
      a: "Yes. Moves between Panchkula, Chandigarh and Mohali are short tricity runs, and a home is normally packed, moved and unloaded on the same day.",
    },
    {
      q: "Do you move goods from upper floors of a kothi without a lift?",
      a: "Yes. Our team carries goods down the staircase and dismantles beds, wardrobes and other large furniture inside the house first. Tell us the floor and the staircase width when you ask for the quote, so the right crew size is planned.",
    },
    {
      q: "How early should I book packers and movers in Panchkula?",
      a: "Book 3 to 7 days ahead for a local move and about 2 weeks ahead for a long-distance one. In the peak months of March to May and October to November, book 10 to 15 days ahead.",
    },
    {
      q: "Do you handle long-distance moves from Panchkula?",
      a: "Yes. Trans Cargo moves households from Panchkula to cities across India, including Delhi, Gurgaon, Noida, Jaipur, Mumbai, Pune, Bengaluru and Hyderabad, with packing, transport, unloading and unpacking included.",
    },
  ],
};
