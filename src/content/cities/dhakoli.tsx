import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const dhakoli: CityContent = {
  slug: "/dhakoli",
  metaTitle: "Packers and Movers in Dhakoli, Zirakpur | Trans Cargo",
  metaDescription:
    "Packers and movers in Dhakoli for society flats on Old Ambala Road and towards Peer Muchalla. Rooms from ₹1,500, 1 BHK from ₹3,500. Free written quote.",
  h1: "Packers and movers in Dhakoli",
  lead: "Trans Cargo shifts flats and houses in Dhakoli, the stretch of Zirakpur along Old Ambala Road next to Panchkula. Room shifting starts at about ₹1,500, a 1 BHK flat costs ₹3,500 to ₹8,000 and a 2 or 3 BHK ₹6,500 to ₹15,000, usually done in a day.",
  points: ["Old Ambala Road societies", "Short runs to Panchkula and Chandigarh", "Local office in Dhakoli"],
  updated: "2026-12-26",
  image: HERO.sofa,
  priceRange: { low: 1500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "House shifting in Dhakoli, on the Zirakpur–Panchkula border",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Dhakoli is the part of Zirakpur that runs along Old Ambala Road, right where Punjab meets Panchkula.
              It is almost entirely residential: mid-sized apartment societies and builder floors, packed close
              together, with a large share of tenants. People choose it for the rents and for being a few minutes from
              Panchkula, so flats change hands often and month-ends are busy.
            </>,
            <>
              Moves here are usually short. Many are within Dhakoli itself, or across to Panchkula, Chandigarh or the
              rest of Zirakpur. The work is in the details: a truck that fits the society&rsquo;s internal road, a
              lift that takes the fridge, and a start early enough to be loaded before the road gets busy.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we do most often in Dhakoli",
          items: [
            "Flat to flat within Dhakoli",
            "Dhakoli to Panchkula and Chandigarh",
            "Dhakoli to VIP Road and Patiala Road societies",
            "Tenant moves at the end of a lease",
            "Single-room and PG shifting",
            "Bike and car transport on transfer",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Areas of Dhakoli we cover",
      intro: "All of Dhakoli is covered, along with the societies that continue into Peer Muchalla.",
      blocks: [
        {
          kind: "table",
          caption: "Dhakoli localities and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "Old Ambala Road",
              "Apartment societies facing the main road. Easy for a truck to reach, but it cannot stand on the road for long.",
            ],
            [
              "Inner societies off the main road",
              "Reached by narrower internal roads with limited parking. A mid-sized vehicle is usually the right choice.",
            ],
            [
              "Builder floors and older houses",
              "Two and three-storey buildings, mostly without a lift. Furniture is dismantled and carried by stairs.",
            ],
            [
              "Towards Peer Muchalla",
              "Newer and larger societies with gated entry, lift booking and fixed moving hours.",
            ],
            [
              "Panchkula border side",
              "The closest part to Panchkula's Sector 20, where many moves cross over to the Haryana side.",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For VIP Road, Patiala Road and Baltana, see our page on{" "}
              <A href="/zirakpur">packing and moving in the rest of Zirakpur</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Dhakoli",
      intro: "Typical prices for moves that start or end in Dhakoli, including packing, loading, transport and unloading.",
      blocks: [
        priceBlock("Dhakoli"),
        {
          kind: "text",
          body: [
            <>
              Because most Dhakoli moves cover only a few kilometres, transport is a small part of the bill. What you
              pay for is packing material and labour, and both depend on how much you own and which floor it is on.
              Our guide on{" "}
              <A href={blogHref("how-much-do-packers-and-movers-charge-in-dhakoli")}>
                how much packers and movers charge in Dhakoli
              </A>{" "}
              goes through it line by line. For your own figure,{" "}
              <A href="/request-quote">share your list of items and get a fixed quote</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "routes",
      nav: "Routes",
      title: "Dhakoli to Panchkula, Chandigarh, Mohali and Zirakpur",
      intro: "These are all local moves at the rates above, usually finished in one day.",
      blocks: [
        {
          kind: "table",
          caption: "Common routes from Dhakoli",
          head: ["Route", "What to plan for"],
          rows: [
            ["Within Dhakoli", "Often a few hundred metres. The rules of the two societies take more time than the drive."],
            ["Dhakoli to Peer Muchalla or VIP Road", "Larger gated societies, so book the lift and ask for the permitted hours."],
            ["Dhakoli to Panchkula", "Across the border into Haryana, where heavy trucks are restricted from 8 am to 8 pm. A lighter vehicle avoids the problem."],
            ["Dhakoli to Chandigarh", "About 14 km. Leave before 8:30 am or after 10:30 am, because heavy vehicles are stopped at the border in between."],
            ["Dhakoli to Mohali", "The longest local run, through Zirakpur traffic and along Airport Road, which heavy trucks can use from 11 am to 5 pm."],
            ["Dhakoli to another city", "About ₹9,000 to ₹24,000 within Punjab, Haryana or Himachal, by distance and volume."],
          ],
        },
        {
          kind: "note",
          title: "Railway crossing on the Dhakoli road",
          body: "The level crossing backs up in the morning and evening. If your route uses it, a mid-morning start avoids the longest waits. We check the route with you when the date is fixed.",
        },
      ],
    },
    {
      id: "flat-or-floor",
      nav: "Flat or floor",
      title: "Society flat or builder floor: how each one is shifted",
      blocks: [
        {
          kind: "table",
          caption: "Society flat compared with a builder floor in Dhakoli",
          head: ["", "Society flat", "Builder floor"],
          rows: [
            ["Way out", "By lift, if it is large enough for the furniture.", "By the stairs, for every piece."],
            ["Truck", "Has to fit the internal road and a parking slot.", "Stands in the street, so neighbours need a clear way past."],
            ["Permission", "Gate pass, permitted hours and sometimes a lift fee.", "Usually only the landlord and the other floors."],
            ["Furniture", "Taken apart only where the lift is too small.", "Beds and wardrobes are nearly always taken apart."],
            ["Effect on the price", "Lower in the range when the lift is free.", "Higher in the range from the second floor up."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              A smaller vehicle can reach most blocks here, though a full 3 BHK may then need two trips. We tell you which
              it will be in the quote. If you only have one room of goods, see{" "}
              <A href="/room-shifting-in-chandigarh">what room shifting costs</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Dhakoli",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Month-end rush",
              text: "With so many rented flats, the last and first days of the month are the busiest. A mid-month date is easier to get and gives more choice of timing.",
            },
            {
              title: "Tight internal roads",
              text: "Not every society road takes a large truck. We check access first and send a vehicle that can reach your block, so goods are not carried a long way by hand.",
            },
            {
              title: "Small lifts",
              text: "In many mid-sized societies the lift is built for people, not furniture. Tell us if a wardrobe, sofa or fridge may not fit, and we plan for the stairs.",
            },
            {
              title: "Handing back a rented flat",
              text: "Landlords check walls and fittings before returning a deposit. Furniture is dismantled and carried out with care, to avoid marks on walls and door frames.",
            },
          ],
        },
      ],
    },
    {
      id: "tenants",
      nav: "For tenants",
      title: "Leaving a rented flat in Dhakoli: costs to plan for",
      intro: "Most people who shift here are tenants. These costs come from the landlord or the society and are not part of the mover's bill.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Notice period",
              text: "Give notice in writing for the full period in your agreement. Leaving early can cost an extra month of rent.",
            },
            {
              title: "Society shifting fee",
              text: "Some societies charge for the lift or for goods movement. Check your agreement to see whether you or the owner pays it.",
            },
            {
              title: "Painting and repairs",
              text: "Some landlords deduct painting from the deposit. Read that clause before you hand back the keys, and take photos of every room once it is empty.",
            },
            {
              title: "A gap between two flats",
              text: (
                <>
                  If the new flat is ready later than the old one has to be empty, your goods can stay in{" "}
                  <A href="/warehousing-services">storage</A> and be delivered on the new date.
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
      title: "Planning your move in Dhakoli",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Give your landlord the notice your rent agreement asks for, and fix the handover time.",
            "Ask the society office for a gate pass and for the hours when goods may be moved.",
            "Find out where a truck can stand inside the society, and for how long.",
            "Measure the lift door against your largest furniture.",
            "Photograph the empty flat after loading, as a record for your deposit.",
            "Carry valuables, documents and a day-one bag with you, not in the truck.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a local move. March to May and October to November are the busiest months in Dhakoli and Zirakpur, so 10 to 14 days ahead is safer then, especially for a month-end date.",
        },
      ],
    },
  ],

  servicesIntro: "All six services are available at any address in Dhakoli, on their own or combined in one booking.",

  faqTitle: "Questions about packers and movers in Dhakoli",
  faqs: [
    {
      q: "How much do packers and movers charge in Dhakoli?",
      a: "In Dhakoli, local room shifting costs about ₹1,500 to ₹4,000, a 1 BHK flat ₹3,500 to ₹8,000 and a 2 or 3 BHK flat ₹6,500 to ₹15,000. A household move to another city in the region costs about ₹9,000 to ₹24,000. Trans Cargo gives a written quote based on your items and floor.",
    },
    {
      q: "Is Dhakoli part of Zirakpur or Panchkula?",
      a: "Dhakoli is part of Zirakpur, in Mohali district of Punjab, and lies along Old Ambala Road right next to Panchkula. We cover Dhakoli along with the rest of Zirakpur, Peer Muchalla and Panchkula.",
    },
    {
      q: "Can you move me from Dhakoli to Panchkula or Chandigarh the same day?",
      a: "Yes. Panchkula and Chandigarh are a short drive from Dhakoli, so a flat is normally packed, moved and unloaded on the same day.",
    },
    {
      q: "What if my society's lift is too small for my furniture?",
      a: "Tell us in advance. Our team dismantles wardrobes, beds and other large pieces inside the flat and carries them by the stairs if the lift cannot take them, then reassembles them at the new address.",
    },
    {
      q: "When is the best time to shift in Dhakoli?",
      a: "Mid-month and mid-week dates are the easiest to book. Month-ends and weekends are the busiest because most tenants move then, and March to May and October to November are peak months for relocation.",
    },
    {
      q: "Do you shift a single room or a few items in Dhakoli?",
      a: "Yes. Room and PG shifting in Dhakoli starts at about ₹1,500, depending on the number of items and the floor.",
    },
    {
      q: "Is moving from Dhakoli to Panchkula charged as a local move?",
      a: "Yes. It costs the same as a move within Dhakoli: about ₹3,500 to ₹8,000 for a 1 BHK and ₹6,500 to ₹15,000 for a 2 or 3 BHK, even though you cross from Punjab into Haryana. No e-way bill is needed for used household goods.",
    },
    {
      q: "Do packers and movers in Dhakoli bring the packing material?",
      a: "Yes. Trans Cargo brings cartons, bubble wrap, foam sheets, corrugated rolls and tape, and the cost is part of the written quote. You can pack clothes and books yourself if you want to bring the price down.",
    },
  ],
};
