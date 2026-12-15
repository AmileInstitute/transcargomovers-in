import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "./images";
import { priceBlock } from "./pricing";
import type { CityContent } from "./types";

export const pinjore: CityContent = {
  slug: "/pinjore",
  metaTitle: "Packers and Movers in Pinjore & Kalka | Trans Cargo",
  metaDescription:
    "Packers and movers in Pinjore and Kalka for homes near the gardens, HMT, Amravati Enclave and DLF Valley. 1 BHK from ₹3,500, hill-route moves. Free quote.",
  h1: "Packers and movers in Pinjore",
  lead: "Trans Cargo moves homes and offices in Pinjore and Kalka, the last towns of the plains on the Chandigarh–Shimla road. A 1 BHK move costs about ₹3,500 to ₹8,000 and a 2 or 3 BHK ₹6,500 to ₹15,000, and moves onward into Himachal are packed and loaded for hill roads.",
  points: ["Pinjore, Kalka and nearby townships", "Starting point for hill moves", "About 22 km from our Chandigarh base"],
  image: HERO.highway,
  priceRange: { low: 1500, high: 24000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Moving in Pinjore: where the plains end and the hill road begins",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Pinjore lies beyond Panchkula on the road to Shimla, with Kalka just after it and the Himachal border
              a little further on. It is known for its Mughal gardens, but for a mover it is two things at once: a
              quiet residential town with newer townships on the Panchkula side, and the place where every move into
              the hills begins.
            </>,
            <>
              So moves here point in two directions. Some go down the road to Panchkula, Chandigarh and Zirakpur, an
              easy local run. Others go up towards Parwanoo, Dharampur and Solan, or across to the Baddi industrial
              belt, where the load has to be packed tighter and the vehicle chosen for the climb. We tell you which
              kind yours is when we quote, because it changes the plan—and if you are heading uphill, check our{" "}
              <A href={blogHref("pinjore-se-solan-shimla")}>
                Pinjore to Parwanoo, Solan and Shimla hill moving guide
              </A>
              .
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Moves we do most often in Pinjore",
          items: [
            "House shifting within Pinjore and Kalka",
            "Pinjore to Panchkula and Chandigarh",
            "Moves into the townships near Pinjore",
            "Pinjore or Kalka to Baddi for work",
            "Moves up to Parwanoo, Dharampur and Solan",
            "Long-distance moves on transfer",
          ],
        },
      ],
    },
    {
      id: "localities",
      nav: "Areas",
      title: "Areas of Pinjore and Kalka we cover",
      intro: "The whole Pinjore–Kalka belt is covered, up to the Himachal border.",
      blocks: [
        {
          kind: "table",
          caption: "Pinjore and Kalka localities and what a move there involves",
          head: ["Area", "What a move here usually involves"],
          rows: [
            [
              "Pinjore town",
              "Independent houses and colonies around the bazaar and the gardens. Some lanes are too narrow for a large truck.",
            ],
            [
              "HMT area",
              "The old factory township and the colonies that grew around it, mostly low-rise houses.",
            ],
            [
              "Amravati Enclave and DLF Valley",
              "Planned townships on the Panchkula side, with gated entry, wider roads and rules for moving hours.",
            ],
            [
              "Kalka",
              "An older railway town on sloping ground. Many houses are reached by steps or steep, narrow streets.",
            ],
            [
              "Towards Parwanoo and the Baddi road",
              "The two routes out: up the hill highway into Himachal, or across to the Baddi industrial area.",
            ],
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Packers and movers charges in Pinjore",
      intro: "Typical prices for moves that start or end in Pinjore or Kalka, including packing, loading, transport and unloading.",
      blocks: [
        priceBlock("Pinjore"),
        {
          kind: "text",
          body: [
            <>
              A move down to Panchkula or Chandigarh is priced like any local tricity move. A move up the hill costs
              more for the same distance: the drive is slower, the vehicle has to suit the road, and at the other end
              goods are often carried by hand from the nearest point a truck can reach. Tell us the exact delivery
              address and how close a vehicle can get, and the quote will cover it. Read our{" "}
              <A href={blogHref("packers-and-movers-cost-in-pinjore")}>
                2026 Pinjore and Kalka shifting cost breakdown
              </A>{" "}
              or <A href="/request-quote">get a quote for your Pinjore or Kalka move</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "local",
      nav: "Local know-how",
      title: "What to know before shifting in Pinjore and Kalka",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Steps and slopes in Kalka",
              text: "Where a house is reached by steps or a steep lane, goods are carried by hand to the vehicle. Tell us how far that is, so enough people are sent.",
            },
            {
              title: "Packed for a hill drive",
              text: "On a winding road a load shifts more than on a highway. For moves going up, cartons are filled tight and furniture is tied down for the turns.",
            },
            {
              title: "Weather on the hill road",
              text: "Heavy monsoon rain can slow or block the road above Kalka. For moves into Himachal in those months, keep a day of flexibility in your plan.",
            },
            {
              title: "Working in Baddi",
              text: (
                <>
                  Many people who work in the Baddi industrial area live on this side. If your job is taking you
                  there, see <A href="/household-shifting-services">how our home shifting service works</A> and tell
                  us your joining date.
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
      title: "Planning your move in Pinjore",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Tell us how close a truck can get to both addresses, and whether there are steps.",
            "For a move into the hills, share the full delivery address and a contact who knows the road.",
            "In a township, ask the office for move-in rules and permitted hours.",
            "Wrap up early in the day. Hill moves are best started in the morning.",
            "Defrost the fridge and drain the washing machine a day before.",
            "Carry valuables, documents and a day-one bag with you, not in the truck.",
          ],
        },
        {
          kind: "note",
          title: "When to book",
          body: (
            <>
              Book 3 to 7 days ahead for a local move, and one to two weeks ahead in the peak months of March to May
              and October to November. For township gate passes and narrow-lane prep, follow our{" "}
              <A href={blogHref("pinjore-kalka-townships")}>
                Pinjore, Kalka, Amravati Enclave and DLF Valley moving checklist
              </A>
              .
            </>
          ),
        },
      ],
    },
  ],

  servicesIntro:
    "All seven services are available at any address in Pinjore and Kalka, on their own or combined in one booking.",

  faqTitle: "Questions about packers and movers in Pinjore",
  faqs: [
    {
      q: "How much do packers and movers charge in Pinjore?",
      a: "In Pinjore and Kalka, local room shifting costs about ₹1,500 to ₹4,000, a 1 BHK home ₹3,500 to ₹8,000 and a 2 or 3 BHK home ₹6,500 to ₹15,000. A household move to another city in the region costs about ₹9,000 to ₹24,000. Moves into the hills cost more than the same distance on plain roads.",
    },
    {
      q: "Do you cover Kalka as well as Pinjore?",
      a: "Yes. Trans Cargo covers the whole Pinjore–Kalka belt, including Pinjore town, the HMT area, Amravati Enclave, DLF Valley and Kalka, up to the Himachal border, along with nearby Panchkula.",
    },
    {
      q: "Can you move my home from Pinjore up to Solan or Shimla?",
      a: "Yes. Moves from Pinjore and Kalka into Himachal, including Parwanoo, Dharampur, Solan and Shimla, are packed and loaded for hill roads. Share the exact delivery address, so access at the other end is planned.",
    },
    {
      q: "What if a truck cannot reach my house in Kalka?",
      a: "Where a house is reached by steps or a narrow, steep lane, the vehicle is parked at the nearest point it can reach and our team carries the goods by hand. Tell us the distance when you ask for the quote.",
    },
    {
      q: "How long does a move from Pinjore to Chandigarh take?",
      a: "Pinjore is about 22 km from Chandigarh, so it is a local move. A home is normally packed, moved and unloaded on the same day.",
    },
    {
      q: "How early should I book packers and movers in Pinjore?",
      a: "Book 3 to 7 days ahead for a local move, and one to two weeks ahead in the peak months of March to May and October to November. For a move into the hills during the monsoon, keep a spare day in your plan.",
    },
  ],
};
