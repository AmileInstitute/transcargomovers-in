import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const zirakpur: CityContent = {
  slug: "/zirakpur",
  metaTitle: "Packers and Movers Zirakpur | 1 BHK ₹3,500+ | Trans Cargo",
  metaDescription:
    "Packers and movers in Zirakpur for VIP Road, Patiala Road, Baltana, Lohgarh and Peer Muchalla societies. Rooms from ₹1,500, 1 BHK from ₹3,500. Free quote.",
  h1: "Packers and movers in Zirakpur",
  lead: "Trans Cargo shifts flats, houses and offices across Zirakpur, from the towers on VIP Road and Patiala Road to Baltana, Lohgarh and Peer Muchalla. Room shifting starts at about ₹1,500 and a 1 BHK flat costs ₹3,500 to ₹8,000, with society permissions and lift timings planned in advance.",
  points: ["High-rise society moves", "Lift and gate permissions planned", "Local office in Dhakoli, Zirakpur"],
  image: HERO.doorstep,
  priceRange: { low: 1500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Moving in Zirakpur: apartment towers where the lift sets the schedule",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Zirakpur has grown from a highway junction into one of the densest apartment markets around Chandigarh.
              New towers keep opening along VIP Road and Patiala Road, and families move constantly between societies
              here and in Dhakoli and Baltana. Most moves are flat to flat, and most flats are several floors up.
            </>,
            <>
              That makes a Zirakpur move less about distance and more about access: the society&rsquo;s entry rules,
              the size of the lift, where a truck is allowed to stand, and the traffic on the highway crossings. We
              sort those out before moving day, so the day itself is only packing, loading and unloading.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we do most often in Zirakpur",
          items: [
            "Flat to flat between Zirakpur societies",
            "Zirakpur to Chandigarh, Panchkula and Mohali",
            "First move-ins into newly handed-over flats",
            "PG and single-room shifting",
            "Shop and office shifting near the highway",
            "Long-distance moves towards Ambala, Patiala and Delhi",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Areas of Zirakpur we cover",
      intro: "All of Zirakpur is covered, including societies that have only just been handed over.",
      blocks: [
        {
          kind: "table",
          caption: "Zirakpur localities and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "VIP Road",
              "Tall apartment societies with gated entry. Truck entry and the service lift have to be booked with the society office.",
            ],
            [
              "Patiala Road",
              "Societies and builder floors along a busy road. Loading is timed to avoid peak traffic.",
            ],
            [
              "Ambala highway side",
              "Flats, shops and offices close to the highway and its crossings, where a truck cannot wait for long.",
            ],
            [
              "Baltana and Lohgarh",
              "Older colonies and newer flats on narrower internal roads. A smaller vehicle is often the better choice.",
            ],
            [
              "Peer Muchalla and Gazipur",
              "Large clusters of newer societies towards Panchkula, with a lot of first-time move-ins.",
            ],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Dhakoli, just up the road towards Panchkula, has its own page:{" "}
              <A href="/dhakoli">shifting in Dhakoli&rsquo;s societies</A>. For households moving down Patiala Road
              past Azizpur toll plaza, see{" "}
              <A href="/packers-and-movers-chandigarh-to-banur">Chandigarh to Banur house and office shifting</A>.
              Heading the other way, down the Ambala highway? See{" "}
              <A href="/packers-and-movers-chandigarh-to-ambala-city">packers and movers from Chandigarh to Ambala City</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Zirakpur",
      intro: "Typical prices for moves that start or end in Zirakpur, including packing, loading, transport and unloading.",
      blocks: [
        priceBlock("Zirakpur"),
        {
          kind: "text",
          body: [
            <>
              In Zirakpur the floor and the lift change a quote more than the kilometres do. A flat on the ninth floor
              with a working service lift is quick to clear. The same flat with a lift too small for a wardrobe, or
              with stairs only, needs more people and more time. For a fuller breakdown see our guide to{" "}
              <A href={blogHref("packers-and-movers-price-in-zirakpur")}>packers and movers prices in Zirakpur</A>, or{" "}
              <A href="/request-quote">send us your floor and lift details for a fixed price</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Zirakpur",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Society NOC and gate pass",
              text: "Most societies want a no-objection note or gate pass before goods leave or enter. Arrange it with the office a day or two ahead: delays on moving day usually come from paperwork, not packing.",
            },
            {
              title: "Lift size and lift slots",
              text: "Some lifts are too small for a wardrobe or a double-bed frame. We check the lift in advance and come prepared to dismantle furniture or use the stairs.",
            },
            {
              title: "Parking and evening traffic",
              text: "Service lanes fill with parked cars in the evening, and the highway crossings get slow. We prefer an early start, so the truck is loaded and away before the rush.",
            },
            {
              title: "New flat not ready yet?",
              text: (
                <>
                  Possession dates slip. If the old flat has to be vacated first, your goods can wait in{" "}
                  <A href="/warehousing-services">our storage facility</A> and be delivered when the new one is ready.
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
      title: "Planning your move in Zirakpur",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Get truck-entry and lift permissions from both societies one or two days ahead.",
            "Measure the lift door if you have a large wardrobe, sofa or fridge.",
            "Ask security where the truck may stand and for how long.",
            "Tell us about oversized items in advance: a treadmill, an aquarium, a large glass-top table.",
            "Clear maintenance dues, so the society issues the gate pass without delay.",
            "Pack a day-one bag with chargers, medicines, a change of clothes and documents.",
            <>
              Using a large shifting truck across PR-7 or Chandigarh borders? Check{" "}
              <A href={blogHref("truck-no-entry-timings")}>
                Zirakpur and Airport Road truck entry timings
              </A>{" "}
              before fixing your loading slot.
            </>,
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: "Book 3 to 7 days ahead for a local move. March to May and October to November are the busiest relocation months in Zirakpur, so 10 to 15 days ahead is safer then. For an urgent move, call us and we will check what is possible.",
        },
      ],
    },
  ],

  servicesIntro:
    "All seven services are available at any address in Zirakpur, on their own or combined in one booking.",

  faqTitle: "Questions about packers and movers in Zirakpur",
  faqs: [
    {
      q: "How much do packers and movers charge in Zirakpur?",
      a: "In Zirakpur, local room shifting costs about ₹1,500 to ₹4,000, a 1 BHK flat ₹3,500 to ₹8,000 and a 2 or 3 BHK flat ₹6,500 to ₹15,000. A full house move to another city in the region costs about ₹9,000 to ₹24,000. The price depends on volume, distance, floor and lift access.",
    },
    {
      q: "How do you manage moves in Zirakpur's high-rise societies?",
      a: "We coordinate truck entry and lift booking with the society management in advance, check whether large furniture fits in the lift, and come prepared to dismantle it or use the stairs if it does not.",
    },
    {
      q: "Which areas of Zirakpur do you cover?",
      a: "We cover VIP Road, Patiala Road, the Ambala highway side, Baltana, Lohgarh, Gazipur and Peer Muchalla, along with nearby Dhakoli, Dera Bassi, Panchkula, Mohali and Chandigarh.",
    },
    {
      q: "How early should I book packers and movers in Zirakpur?",
      a: "Book 3 to 7 days ahead for a local move. In the peak months of March to May and October to November, 10 to 15 days ahead is safer. For urgent moves, call Trans Cargo directly to check same-day or next-day availability.",
    },
    {
      q: "Do you provide storage if my new flat in Zirakpur is not ready?",
      a: "Yes. Goods can be kept in our storage facility, which has 24/7 CCTV surveillance, for a few days or several months, and delivered to your new flat when you get possession.",
    },
    {
      q: "Do you shift a single room or PG in Zirakpur?",
      a: "Yes. Room and PG shifting within Zirakpur starts at about ₹1,500, depending on the number of items and the floor.",
    },
  ],
};
