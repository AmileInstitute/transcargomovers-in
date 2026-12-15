import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO } from "../cities/images";
import type { RouteContent } from "./types";

/*
 * Primary keyword: "packers and movers Chandigarh to Dera Bassi" (title, H1, lead, first H2, FAQ).
 * Variants used in the copy: Chandigarh to Dera Bassi packers and movers, shifting / house shifting from
 * Chandigarh to Dera Bassi, Chandigarh to Dera Bassi charges, Dera Bassi to Chandigarh.
 *
 * Sources (checked 2026-11-26):
 * - Distance: about 22 km from our Chandigarh base (src/lib/cities.ts, as on /dera-bassi); Zirakpur to Dera Bassi
 *   8.7 km by road, about 8 minutes (Rome2rio); Dera Bassi on the Chandigarh-Delhi highway (Wikipedia).
 * - Feb 2025: NHAI opened flyovers at the Singhpura and McD crossings on the Chandigarh-Zirakpur-Derabassi highway;
 *   a Bankarpur flyover was about 70% complete (Projects Today). Service-road snarls, potholes and a narrow stretch
 *   near Bhankharpur bridge (The Tribune). A July monsoon jam on the waterlogged Zirakpur stretch lasted about
 *   three hours, with traffic held up to Dera Bassi (The Tribune).
 * - July 2023: the Ghaggar flooded the Mubarikpur causeway, houses at Haripur Kuran and a low-lying colony in
 *   Dera Bassi; around 50 villages in the Dera Bassi area affected (The Tribune; 5 Dariya News).
 * - 2020 UT notification: heavy vehicles barred on internal V-2 to V-6 roads in Sectors 1 to 56 from 6 am to 11 pm,
 *   and at city entry points at peak hours (Daily Pioneer). Check that it is still in force before quoting it.
 * - E-way bill: used household effects exempt under CGST Rule 138(14) (as in the e-way bill post).
 * - Vehicle registration: section 47 MV Act, 12 months, NOC in Form 28 (as in the Dera Bassi bike post).
 * - Prices: the site's published tricity figures (TRICITY_PRICES in src/content/cities/pricing.ts, used on
 *   /dera-bassi) and the homepage BHK table (PRICING in src/lib/site.ts). No new figures.
 */

export const chandigarhToDeraBassi: RouteContent = {
  slug: "/packers-and-movers-chandigarh-to-dera-bassi",
  from: "Chandigarh",
  to: "/dera-bassi",
  km: 22,
  updated: "2026-11-26",
  metaTitle: "Packers and Movers Chandigarh to Dera Bassi | Same Day",
  metaDescription:
    "Packers and movers from Chandigarh to Dera Bassi: 22 km, packed, moved and unloaded the same day. 1 BHK ₹3,500 to ₹8,000. Written quote, insured.",
  h1: "Packers and movers Chandigarh to Dera Bassi",
  lead: "Trans Cargo packers and movers shift homes and offices from Chandigarh to Dera Bassi in a single day: about 22 km down the Zirakpur highway, usually under an hour on the road. A 1 BHK costs about ₹3,500 to ₹8,000 and a 2 BHK about ₹7,000 to ₹12,000, packed in the morning and unloaded in Dera Bassi the same afternoon, with a written quote before you book.",
  points: ["About 22 km, done the same day", "1 BHK from about ₹3,500", "Written quote and transit insurance"],
  image: HERO.loading,
  priceRange: { low: 1500, high: 22000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Packers and movers from Chandigarh to Dera Bassi, in one day",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A move from Chandigarh to Dera Bassi is short, but it is not a move across the street. You leave the
              sectors of a Union Territory for a Punjab town on the Ambala highway, and the 22 km in between run
              through Zirakpur, one of the busiest stretches of road in the tricity. Most of the people we move on
              this route are families leaving a rented sector house for a larger flat in a society on Barwala Road
              or along the highway, staff joining the factories and offices around Dera Bassi, and people who still
              work in Chandigarh but want more space for the same rent.
            </>,
            <>
              Because the distance is short, the whole job fits in one working day: packing at your Chandigarh home
              in the morning, the drive at midday and unloading in Dera Bassi in the afternoon. The planning that
              makes that work starts from our head office in Manimajra; read how we work as{" "}
              <A href="/">a Chandigarh packers and movers company since 2018</A>. This page covers what is specific
              to the Dera Bassi run: the charges, the road, society rules at the new address and the paperwork of
              moving from the UT into Punjab.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Included in every Chandigarh to Dera Bassi move",
          items: [
            "A free survey and a written, itemised quote",
            "Packing with cartons, bubble wrap and stretch film",
            "Dismantling and refitting of beds, wardrobes and tables",
            "Loading, the drive and unloading on the same day",
            "Carrying goods up to your flat by lift or stairs",
            "Transit insurance on request, with an inventory list",
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Chandigarh to Dera Bassi packers and movers charges",
      intro: "Our published prices for local and tricity moves, which include Dera Bassi. Packing, loading, transport and unloading are all included.",
      blocks: [
        {
          kind: "price",
          caption: "Packers and movers charges from Chandigarh to Dera Bassi",
          labelHeading: "Type of move",
          rows: [
            { label: "Room or PG shifting", price: "₹1,500 – ₹4,000", note: "A few items or one room" },
            { label: "1 BHK flat", price: "₹3,500 – ₹8,000", note: "One small truck, two or three packers" },
            { label: "2 BHK flat", price: "₹7,000 – ₹12,000", note: "The most common move on this route" },
            { label: "3 BHK flat or house", price: "₹10,000 – ₹16,000", note: "Full household with appliances" },
            { label: "4 BHK or kothi", price: "₹15,000 – ₹22,000", note: "Large homes and heavy furniture" },
            { label: "Office or shop", price: "₹12,000 – ₹42,000", note: "By the size of the office" },
          ],
          footnote:
            "Indicative 2026 prices for a move from anywhere in Chandigarh to Dera Bassi. The exact cost is confirmed in a written quote after a free survey.",
        },
        {
          kind: "text",
          body: [
            <>
              On a 22 km move, distance hardly changes the price. What does is the volume of goods, which decides
              the size of the truck and the number of packers, and the floors at both ends. A third-floor sector
              house with a narrow staircase and a tower flat with a booked service lift are very different days of
              work. Fragile items such as glass tables, a large TV or a crockery cabinet add packing material and
              time, and a bike or scooter on the same truck is added as its own line on the quote.
            </>,
            <>
              The cheapest way to move on this route is to pack the light things yourself, such as books, clothes
              and kitchen boxes, and leave furniture, appliances and anything fragile to the crew. There is no
              paperwork cost either: used household goods need no e-way bill when they cross from Chandigarh into
              Punjab, as our note on{" "}
              <A href={blogHref("e-way-bill")}>e-way bill rules for household shifting in the tricity</A> explains.
            </>,
          ],
        },
        {
          kind: "note",
          title: "One price, in writing",
          body: "The quote names the price, the truck, the number of packers and the moving date. The figure on it is what you pay, unless you add goods or services on the day.",
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Dera Bassi",
      intro: "Out of the sectors to Zirakpur, over the flyovers, then down the Chandigarh–Ambala highway past Singhpura and Bhankharpur to Dera Bassi.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Dera Bassi by road",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Zirakpur", km: 12, note: "Flyover junction" },
            { name: "Singhpura", km: 14, note: "Flyover since 2025" },
            { name: "Bhankharpur", km: 18, note: "Narrow near the bridge" },
            { name: "Dera Bassi", km: 22 },
          ],
          footnote: "Approximate road kilometres from central Chandigarh. From Manimajra or the southern sectors the figure is a few km either way.",
        },
        {
          kind: "table",
          caption: "Distance and time from Chandigarh to Dera Bassi",
          head: ["What", "Chandigarh to Dera Bassi"],
          rows: [
            ["Road distance", "About 22 km via Zirakpur"],
            ["Time by car", "About 35 to 50 minutes, longer at rush hour"],
            ["Time for a loaded truck", "About 45 minutes to 1 hour 15 minutes"],
            ["Whole move, door to door", "One day for most homes up to 3 BHK"],
            ["Crossing", "From the UT of Chandigarh into Mohali district, Punjab"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The highway between Zirakpur and Dera Bassi has been easier since February 2025, when NHAI opened the
              flyovers at the Singhpura and McD crossings. The service roads under them still jam, and there is a
              narrow stretch near the Bhankharpur bridge, so a truck that has to turn off into a colony or a
              society gate loses most of its time there rather than on the highway. We start packing early and aim
              to have the truck on this stretch between the morning and evening rush.
            </>,
            <>
              At the Chandigarh end, the UT has restricted heavy trucks on its internal sector roads during the day
              (a 2020 notification), which is one reason house moves here use a light truck sized to the job rather
              than a large lorry. At the Dera Bassi end, the last few hundred metres matter most: read our guide to{" "}
              <A href="/dera-bassi">packers and movers in Dera Bassi</A> for how we handle Barwala Road societies,
              the highway colonies and the old town lanes.
            </>,
          ],
        },
      ],
    },
    {
      id: "day",
      nav: "Moving day",
      title: "A same-day move, step by step",
      intro: (
        <>
          A typical 2 BHK from a Chandigarh sector to a Dera Bassi society. Larger homes follow the same{" "}
          <A href="/working-process">four-step moving process</A>, with packing started a day earlier.
        </>
      ),
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Morning: packing in Chandigarh",
              text: "The crew arrives early, wraps furniture and appliances, packs the kitchen and fragile items, labels every carton by room and dismantles the beds and wardrobes.",
            },
            {
              title: "Midday: loading and the drive",
              text: "Heavy items go in first and are tied down. The truck leaves after the morning rush and reaches Dera Bassi in under an hour on a normal day.",
            },
            {
              title: "Afternoon: unloading at the new home",
              text: "Goods go up by the society's service lift or the stairs, room by room, following the labels. You tick off the inventory as it comes in.",
            },
            {
              title: "Evening: refitting and unpacking",
              text: "Beds and wardrobes are refitted, the fridge and washing machine placed, and the cartons you choose are unpacked, so you sleep in a set-up bedroom that night.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For a bigger house, see how{" "}
              <A href={blogHref("we-moved-a-3bhk")}>a full 3 BHK was moved in Chandigarh in a single day</A>; the
              same plan works on the Dera Bassi run when the packing starts early.
            </>,
          ],
        },
      ],
    },
    {
      id: "delivery",
      nav: "Delivery areas",
      title: "Moving into Dera Bassi: what to sort out at the new address",
      intro: "Most delays on this route happen at the gate, not on the road. Sort these out before moving day.",
      blocks: [
        {
          kind: "table",
          caption: "Where we deliver in Dera Bassi from Chandigarh",
          head: ["Destination", "What to arrange before the truck arrives"],
          rows: [
            ["Societies on Barwala Road", "Book the service lift and a parking slot for the truck, and send the society's move-in form or NOC a day ahead."],
            ["Flats and colonies along the highway", "Tell us which service-road entry the truck should take, so it does not have to turn back at a flyover."],
            ["Mubarakpur and the industrial area", "For staff quarters or a unit, share the gate timings and any pass needed for the truck."],
            ["Old town and bazaar", "Lanes may be too narrow for the truck. Goods are carried in from the nearest wide road; mention it at the survey so it is in the quote."],
            ["Lalru and the Banur side", "A few km further on the highway or the Banur road. Same-day delivery still holds."],
          ],
        },
        {
          kind: "note",
          title: "Check the house in the rains",
          body: (
            <>
              In July 2023 the Ghaggar flooded the Mubarakpur causeway and low-lying colonies and villages around Dera
              Bassi. If you are renting near the river, ask the neighbours how the street fared, and keep a monsoon move
              flexible by a day. Heading across toward Chitkara or Banur instead? See our dedicated{" "}
              <A href="/packers-and-movers-chandigarh-to-banur">Chandigarh to Banur moving route and 2026 rates</A>.
              Carrying on past Lalru into Haryana? Read about{" "}
              <A href="/packers-and-movers-chandigarh-to-ambala-city">Chandigarh to Ambala City shifting charges</A>.
            </>
          ),
        },
      ],
    },
    {
      id: "paperwork",
      nav: "Paperwork",
      title: "Moving from Chandigarh into Punjab: the paperwork",
      intro: "A short move, but you change state. These are the things to update after you shift.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "No e-way bill for used household goods; keep the packing list and our consignment note",
            "Settle the final electricity and water bills at the Chandigarh house; Dera Bassi is supplied by PSPCL",
            "Update the address on Aadhaar first, then with your bank, employer and insurer",
            "Transfer the gas connection to a distributor that serves your new address",
            "Ask your children's school for transfer certificates if they are changing schools",
            "Plan the re-registration of a Chandigarh car or bike if it stays in Punjab beyond a year",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The vehicle rule catches people out because the move feels local. Under section 47 of the Motor
              Vehicles Act, a vehicle kept in another state for more than twelve months needs a new registration
              there, and Chandigarh counts as a separate territory from Punjab. The steps, including the NOC, are in
              our guide to{" "}
              <A href={blogHref("why-bike-transportation-in-dera-bassi")}>moving a bike in and out of Dera Bassi</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "why",
      nav: "Why us",
      title: "Why book Trans Cargo from Chandigarh to Dera Bassi",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Offices at both ends of the road",
              text: (
                <>
                  Our head office is in Manimajra, and{" "}
                  <A href="/zirakpur">our Zirakpur branch at Dhakoli</A> sits between Chandigarh and Dera Bassi.
                </>
              ),
            },
            {
              title: "A written quote, no surprises",
              text: "The price, truck, crew and date are in writing before you book, with no hidden charges.",
            },
            {
              title: "Insured and tracked",
              text: "Transit insurance is available on every move, goods travel in GPS-enabled vehicles, and you can call or WhatsApp us 24/7.",
            },
            {
              title: "2,500+ moves since 2018",
              text: "Sector houses, society flats, offices and shops across the tricity, with the same trained packers and the same process.",
            },
          ],
        },
      ],
    },
  ],

  servicesIntro: "Every service can be booked for a Chandigarh to Dera Bassi move, on its own or combined in one booking.",

  faqTitle: "Questions about packers and movers from Chandigarh to Dera Bassi",
  faqs: [
    {
      q: "How much do packers and movers charge from Chandigarh to Dera Bassi?",
      a: "Room or PG shifting costs about ₹1,500 to ₹4,000, a 1 BHK ₹3,500 to ₹8,000, a 2 BHK ₹7,000 to ₹12,000, a 3 BHK ₹10,000 to ₹16,000 and a 4 BHK or kothi ₹15,000 to ₹22,000. The price depends on volume and floors at both ends, and is fixed in a written quote.",
    },
    {
      q: "Can you shift a house from Chandigarh to Dera Bassi in one day?",
      a: "Yes. Dera Bassi is about 22 km away, so a home up to 3 BHK is normally packed in the morning, driven down at midday and unloaded and set up the same afternoon. For a 4 BHK or a kothi, packing usually starts a day earlier.",
    },
    {
      q: "How far is Dera Bassi from Chandigarh?",
      a: "About 22 km by road from central Chandigarh, through Zirakpur and down the Chandigarh–Ambala highway. It takes about 35 to 50 minutes by car, and a loaded truck takes up to about an hour and a quarter, longer during the morning and evening rush.",
    },
    {
      q: "Do I need an e-way bill to move household goods from Chandigarh to Dera Bassi?",
      a: "No. Used personal and household effects are exempt from the e-way bill under GST Rule 138(14), even though the move crosses from Chandigarh into Punjab. The truck carries a packing list, our consignment note and your signed self-declaration. New goods with a shop invoice follow the normal rules.",
    },
    {
      q: "Do I need to re-register my Chandigarh car after moving to Dera Bassi?",
      a: "Only if it stays in Punjab for more than twelve months. Under section 47 of the Motor Vehicles Act, a vehicle kept in another state beyond that needs a new registration there, which starts with an NOC from the Chandigarh registering authority. Moving the vehicle itself needs no permit.",
    },
    {
      q: "Do you also shift from Dera Bassi to Chandigarh?",
      a: "Yes. We move households and offices both ways on this route, at the same prices and with the same one-day plan. Share both addresses, the floors and a few photos of each room, and we send a written quote.",
    },
    {
      q: "Do you move offices and factory goods from Chandigarh to Dera Bassi?",
      a: "Yes. We shift offices, shops and commercial goods to units in and around Dera Bassi, including furniture, files and IT equipment, and relocate staff households too. Office moves cost about ₹12,000 to ₹42,000 by size, and each part is listed separately in the quote.",
    },
  ],
};
