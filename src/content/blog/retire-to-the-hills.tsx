import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PALAMPUR_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-12-03):
 * - Section 118: HP Tenancy and Land Reforms Act, 1972 (Act 8 of 1974), India Code record (linked). Plain-words summary
 *   of the permission route (Form LR-XIV through the Deputy Commissioner, SDM -> DC -> Revenue Department, six months
 *   to a year common, generally up to 500 sq m for a house, land to be used within two years, extendable by one,
 *   or it can vest in the government; urban building lease needs no permission, rural lease does under current
 *   law; "being a resident of Himachal is not enough"): TAXAJ guide, last updated 16 Oct 2026. Secondary source,
 *   not statute text. Whether a built-up flat in a municipal area is exempt is disputed between sources (TAXAJ says
 *   yes; The Tribune, 3 Dec 2025, says buying from private developers was not allowed), so the post tells readers
 *   to have the specific property checked rather than stating either.
 * - 2025 amendment: HP Tenancy and Land Reforms (Amendment) Bill, 2025 (Bill 25 of 2025): proposes exempting
 *   building leases of up to 10 years; referred to a Select Committee on 5 Dec 2025 (The Tribune, 16 Dec 2025;
 *   TeamLease RegTech, 8 Dec 2025). No record found of it being passed as of Oct 2026 (TAXAJ).
 * - LEGAL REVIEW: the Section 118 section must be read by a local lawyer or property adviser before publishing.
 * - Towns: heights, distances and climate copied from our own city pages (/solan, /shimla, /palampur,
 *   /dharamshala, /manali), which cite Wikipedia and IMD normals 1991-2020. Hospitals: IGMC Shimla (/shimla),
 *   Dr Rajendra Prasad GMC at Tanda near Kangra (/kangra), SLBS GMC at Ner Chowk near Mandi (/mandi), PGIMER
 *   Sector 12 Chandigarh (sectors post).
 * - Prices: PALAMPUR_PRICES only (published on /palampur). Storage is not priced on the site, so no figure.
 * - LPG Transfer Termination Voucher and digital life certificate (Jeevan Pramaan): general knowledge.
 * - SERP check from the brief: Google India, 16 Nov 2026, "moving to Himachal after retirement from Chandigarh":
 *   page one is Section 118 property explainers; nothing on the move itself.
 * - Length: about 2,000 words of article and FAQ, on request.
 */
const SECTION_118_ACT = "https://www.indiacode.nic.in/handle/123456789/5723?view_type=browse";

const pal = (label: string) => PALAMPUR_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");
const TO_PALAMPUR = words(pal("Household, to another city"));

export const retireToTheHills: BlogContent = {
  slug: "retiring-from-chandigarh-to-the-hills-renting-buying-moving",
  metaTitle: "Retiring From Chandigarh to Himachal: Rent, Buy and Move",
  metaDescription:
    "Retiring to Palampur, Dharamshala or Solan from Chandigarh: renting vs buying under Section 118, choosing a town by hospital and winter, and moving your goods.",
  h1: "Retiring From Chandigarh to the Hills: Renting, Buying and Moving Your Home",
  lead: "Anyone can rent a house in a Himachal town, but buying land or a house as a non-Himachali needs State Government permission under Section 118, which can take six months to a year. So most retirees from Chandigarh rent for a year first, in a town chosen by hospital access and winter, and keep the rest of their goods in storage until they are sure. Solan is the closest and easiest; Palampur and Dharamshala are milder than Shimla or Manali but farther from big hospitals.",
  excerpt:
    "Thinking of retiring from Chandigarh to Palampur, Dharamshala or Solan? Rent vs buy under Section 118 in plain words, how to pick a town, what a hill home needs, and a move-day plan for seniors.",
  updated: "2026-12-03T12:00:00+05:30",
  image: {
    src: "/images/household-shifting.webp",
    alt: "Packed cartons and wrapped furniture ready to load, the kind of household move a retired couple makes from Chandigarh to the hills",
  },

  sections: [
    {
      id: "rent-or-buy",
      title: "Rent first or buy? Section 118 in plain words",
      intro: (
        <>
          The usual plan is simple: a house among the tea gardens, cooler summers, and the Dhauladhar outside the
          window. Many couples from Chandigarh picture{" "}
          <A href="/palampur">a retirement home in Palampur</A>, and the first question they hit is whether they can
          own one at all.
        </>
      ),
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Himachal limits who can buy land. Section 118 of the{" "}
              <A href={SECTION_118_ACT} target="_blank" rel="noopener">
                Himachal Pradesh Tenancy and Land Reforms Act, 1972
              </A>{" "}
              bars the transfer of land to anyone who is not an agriculturist of Himachal, unless the State Government
              gives permission. &ldquo;Transfer&rdquo; covers sale, gift, exchange, lease and mortgage with
              possession. Being born elsewhere is not the test; owning farmland in Himachal is. Living in the state
              for years does not by itself make you an agriculturist.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "What a retiree from Chandigarh can do under Section 118 today",
          head: ["What you want to do", "Permission needed?", "In practice"],
          rows: [
            ["Rent a house or flat in a town", "No", "Sign a rent agreement and move in. This is how most retirees start."],
            ["Rent a house in a village", "Yes, under the current law", "A lease is a transfer. Landlords may offer only short, informal terms."],
            ["Buy a plot to build a house", "Yes", "Apply through the Deputy Commissioner; generally up to 500 sq m for a house."],
            ["Buy a built-up house or flat", "Check the specific property", "Sources differ on flats in municipal areas. A lawyer should check the land record first."],
            ["Take a HIMUDA allotment", "No", "Allotments in HIMUDA and development authority schemes are exempt."],
          ],
          footnote:
            "A plain summary as of December 2026, not legal advice. Have a local lawyer or property adviser check any purchase before you pay anything.",
        },
        {
          kind: "text",
          body: [
            <>
              If you do want to buy, the application goes in Form LR-XIV through the Deputy Commissioner of the
              district. It passes from the SDM and DC to the Revenue Department, and six months to a year is common.
              Once permission is granted, the land must be used for that purpose, usually within two years, or it can
              vest in the government. That is a long wait at 60, and a good reason to rent while it runs.
            </>,
            <>
              The law may change. In December 2025 the government brought an amendment bill that would, among other
              things, free leases of buildings of up to 10 years from Section 118. The Assembly sent it to a Select
              Committee, and as far as we could find it had not been passed by late 2026. Until it is, the current
              law applies.
            </>,
          ],
        },
      ],
    },
    {
      id: "choosing-a-town",
      title: "Choosing a hill town: hospitals, winter and altitude",
      intro:
        "For a retired couple, three things decide the town more than the view: how far the nearest big hospital is, how cold the winter gets, and how many steps stand between the road and the front door.",
      blocks: [
        {
          kind: "table",
          caption: "Hill towns retirees from Chandigarh choose, compared",
          head: ["Town", "Height and distance", "Winter", "Big hospital", "Watch out for"],
          rows: [
            ["Solan", "About 1,500 m; 69 km on four-lane NH-5", "January nights about 2 °C; snow rare", "PGIMER in Chandigarh is 69 km away", "Summer days still reach about 31 °C"],
            ["Shimla", "About 116 km on NH-5", "Snow in January and February", "IGMC in town", "Many homes reached only by steps"],
            ["Palampur", "About 1,250 m; 229 km", "January nights about 6 °C; snow rare", "Medical college at Tanda, near Kangra", "July and August bring over 850 mm of rain each"],
            ["Dharamshala", "1,200 m (lower town) to 1,830 m (McLeod Ganj); 252 km", "Mild below, colder above", "Medical college at Tanda, near Kangra", "Steep upper town; about 3,000 mm of rain a year"],
            ["Manali", "About 2,050 m; 270 km", "Nights below freezing; snow December to early March", "Medical college at Ner Chowk, near Mandi, a long drive", "Snow and monsoon can both cut the road"],
          ],
          footnote:
            "Heights and distances are approximate. Climate figures are IMD normals for 1991 to 2020; Palampur uses the Dharamshala station.",
        },
        {
          kind: "text",
          body: [
            <>
              If one of you has a heart or lung condition, ask your doctor about altitude before you choose. Palampur
              and lower Dharamshala sit around 1,200 m, lower than Solan, while Manali is above 2,000 m.
              Ask too about follow-ups: from <A href="/solan">Solan</A> you can be at PGIMER in a morning, while
              from Palampur or{" "}
              <A href="/dharamshala">Dharamshala</A> a check-up in Chandigarh is a full day&apos;s travel each way.
            </>,
            <>
              Then look at the house itself, not just the town. Many hill homes sit below or above the road, reached
              by a path or a flight of steps. That is charming at 60 and hard at 75. Ask how close a car and an
              ambulance can get, whether the bedroom and bathroom are on the entry floor, and whether the lane is
              cleared in snow.
            </>,
          ],
        },
      ],
    },
    {
      id: "try-before-you-move",
      title: "Try it for a year: store the Chandigarh home's goods",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A house you have lived in for 30 years holds far more than a two-bedroom hill rental will take. Rather
              than sell or give away furniture before you know the hills suit you, move a part load and keep the rest.
              The part load is what you need for daily life: beds, a sofa, the kitchen, woollens, the TV and your
              medicines cabinet. Everything else waits in{" "}
              <A href="/warehousing-services">storage in Chandigarh while you try the hills</A>.
            </>,
            <>
              After a full winter and a monsoon you will know. If the town works, the stored goods come up in a second
              trip to the house you have bought or settled on. If it does not, they come back to a flat in the
              tricity, and nothing is lost but a year&apos;s rent.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Before you sign a rent agreement in the hills",
          items: [
            "Visit in January or in the monsoon, not only in May. A house that is lovely in summer can be damp or freezing later.",
            "Check whether the water supply is daily and whether the pipes have frozen in past winters.",
            "Ask how long power cuts last in a storm, and whether there is a place for an inverter battery.",
            "Find the nearest chemist, clinic and taxi stand, and how long an ambulance takes to reach the gate.",
            "Get the agreement for at least 11 months in writing, with the rent, the deposit and who pays for repairs.",
          ],
        },
        {
          kind: "checklist",
          title: "Sorting the Chandigarh house into three piles",
          items: [
            "Up the hill now: beds and mattresses, quilts, woollens, kitchen, a small sofa, TV, inverter, medicines and documents.",
            "Into storage: the big dining set, extra beds, showcases, crockery for 20, books you will want later.",
            "Give away or sell: coolers, the second fridge, broken furniture, and anything nobody has used in five years.",
            "Photograph and list every stored item, so you can call for it by name a year from now.",
            "Keep family papers, jewellery and pension documents with you, never in storage or the truck.",
          ],
        },
      ],
    },
    {
      id: "hill-home-needs",
      title: "What a hill home needs that a Chandigarh house does not",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Heating, not cooling",
              text: "Winter is the long season in the hills. Plan for room heaters, a geyser in every bathroom, electric blankets and heavy curtains. Above Shimla's height an air conditioner is dead weight; in Solan or Palampur a fan covers the few hot weeks.",
            },
            {
              title: "Power backup",
              text: "Hill towns lose power in storms and snow. An inverter that can run a heater blanket, lights and a phone charger is worth bringing from Chandigarh.",
            },
            {
              title: "Damp control",
              text: "Palampur and Dharamshala are among the wettest towns in India. Keep cartons and wooden furniture off the floor, air the cupboards, and store woollens in sealed bags.",
            },
            {
              title: "Furniture that fits",
              text: "Hill houses have narrow stairs and small rooms. Measure doors and staircases before you send a heavy teak sofa or a king-size bed up the hill.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Two pieces of paperwork are easy to forget. Your LPG connection moves with a transfer voucher from your
              Chandigarh distributor, so get it before you leave. And your pension&apos;s annual life certificate can
              be given digitally through Jeevan Pramaan, so you need not travel down for it.
            </>,
          ],
        },
      ],
    },
    {
      id: "move-day",
      title: "A move-day plan for seniors",
      intro:
        "The move itself should be the easy part. Spread it over three days, let the crew do all the lifting, and travel by car on your own schedule, not in the truck.",
      blocks: [
        {
          kind: "table",
          caption: "Three-day plan for a Chandigarh to Palampur move",
          head: ["Day", "What happens", "What you do"],
          rows: [
            ["Day 1", "Packers pack and label everything, and the storage goods leave first", "Sit with the team supervisor and point; keep one room unpacked for the night"],
            ["Day 2", "The truck loads at dawn and leaves for the hills", "Drive up after breakfast with medicines, documents and an overnight bag"],
            ["Day 3", "The truck reaches the new house and unloads", "Say where each piece goes; have the beds and kitchen set up first"],
          ],
          footnote: "Allow a spare day between June and September, when rain can close the roads to Palampur and Dharamshala.",
        },
        {
          kind: "checklist",
          title: "Before the truck leaves",
          items: [
            "Pick October, November or spring. Avoid July and August in the Kangra valley.",
            "Ask a son, daughter or neighbour to be there on day 3, even if you are fit.",
            "Pack a first-night box: bedding, kettle, tea, two cups, torch, phone charger and a week of medicines.",
            "Drain the washing machine and RO, and defrost the fridge the day before.",
            "Tell the crew which cartons are fragile and which can wait unopened for a month.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you are moving to the Kullu valley instead, the season works differently; see{" "}
              <A href={blogHref("best-time-to-move-to-kullu")}>our month-by-month guide to moving to Kullu or Manali</A>.
              For Dharamshala&apos;s truck timings and the climb to McLeod Ganj, read{" "}
              <A href={blogHref("best-packers-and-movers-services-in-dharamshala")}>our Dharamshala moving guide</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "cost",
      title: "What the move costs",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A household move from Chandigarh to Palampur or another city in the Kangra valley costs about{" "}
              {TO_PALAMPUR}, depending on the volume of goods and the distance. A part load for a rented house sits
              at the lower end; a full 30-year household at the upper end. Storage for the goods you keep back is
              priced by space and months. Send us a list or photos of each room and{" "}
              <A href="/request-quote">ask for a written quote for your retirement move</A>, with the storage and any
              second trip written in.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about retiring from Chandigarh to Himachal",
  faqs: [
    {
      q: "Can a non-Himachali rent a house in Himachal?",
      a: "Yes. Renting a house or flat in a town needs no permission, and this is how most retirees from Chandigarh start. In villages, a lease counts as a transfer under Section 118 under the current law. A 2025 bill would free building leases of up to 10 years, but it was with a Select Committee and had not been passed as far as we could find in late 2026.",
    },
    {
      q: "Can I buy a house in Palampur or Dharamshala after retiring?",
      a: "Only with State Government permission under Section 118, unless you are an agriculturist of Himachal. You apply in Form LR-XIV through the Deputy Commissioner, and six months to a year is common. The land must then be used for the permitted purpose, usually within two years. Have a local lawyer check the property before you pay anything.",
    },
    {
      q: "Which hill town is best for retirees from Chandigarh?",
      a: "Solan if hospital access matters most: it is 69 km from PGIMER on a four-lane road, with mild winters. Palampur and lower Dharamshala are milder still and greener, but farther from big hospitals and very wet in the monsoon. Shimla and Manali bring real snow, which makes winter harder at an older age.",
    },
    {
      q: "What should I do with my Chandigarh furniture if I rent in the hills first?",
      a: "Move a part load of what you use every day and keep the rest in storage in Chandigarh. After a winter and a monsoon, have the stored goods sent up to your permanent home or brought back to the tricity. Sell or give away coolers and things nobody has used in years.",
    },
    {
      q: "How much does it cost to move from Chandigarh to Palampur?",
      a: `About ${TO_PALAMPUR} for a household, depending on volume and distance. A part load for a rented house costs less than a full household. Storage is extra and priced by space and months. The exact price is fixed in a written quote before the move.`,
    },
  ],
};
