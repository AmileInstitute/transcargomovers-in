import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { HERO, TOWN } from "../cities/images";
import type { RouteContent } from "./types";

/*
 * Primary keyword: "packers and movers Chandigarh to Kangra" (title, H1, lead, first H2, FAQ).
 * Variants used in the copy: Chandigarh to Kangra packers and movers, shifting / house shifting
 * from Chandigarh to Kangra, Chandigarh to Kangra charges, Kangra to Chandigarh.
 *
 * Sources (checked 2026-11-26):
 * - Route Chandigarh, Ropar, Nangal, Una, Mubarakpur, Dehra, Kangra; NH-503 in good condition; road distance
 *   223 to 234 km by route, about 4 h 45 min by car (Holidify). Cab about 224 km and 5 h (Uber); bus about 233 km
 *   and 6.5 h (redBus, Uber). The site uses about 237 km everywhere (src/lib/cities.ts), kept here for consistency.
 * - NH-503 Mubarakpur-Ranital bottlenecks at Dehra Gopipur, Bharwain, Mubarakpur, Ranital (The Tribune, as cited on /kangra).
 * - Kangra about 733 m, no snow; Gaggal airport about 8 km; Tanda medical college; Bajreshwari temple and Navratri
 *   crowds; Tehsil Chowk jams; slides near the airport (Sep 2025) and Purana Kangra (Jul 2025). All as cited on /kangra.
 * - Rain: IMD normals 1991-2020, Kangra Airport (Gaggal): Oct 11.4, Nov 11.3, Jul 611.5, Aug 817.5 mm (as on /kangra).
 * - E-way bill: used personal and household effects exempt under CGST Rule 138(14) (as cited in the e-way bill post).
 * - Price band check: AssureShift's 2026 Chandigarh guide prices a 2 BHK on a 0-500 km move at ₹10,200-₹23,500.
 *
 * PRICES: indicative ranges set inside the site's own published intercity figures (house move within Himachal
 * ₹9,000-₹24,000 on the tricity pages; Palampur to another city ₹10,000-₹40,000+; car ₹4,500-₹16,000; bike
 * ₹1,500-₹7,000). The live site never published a Chandigarh-Kangra table. CONFIRM WITH THE OWNER.
 */

export const chandigarhToKangra: RouteContent = {
  slug: "/packers-and-movers-chandigarh-to-kangra",
  from: "Chandigarh",
  to: "/kangra",
  km: 237,
  updated: "2026-11-26",
  metaTitle: "Packers and Movers Chandigarh to Kangra | Charges 2026",
  metaDescription:
    "Packers and movers from Chandigarh to Kangra: 237 km, door to door in 1 to 2 days. 1 BHK from ₹9,000, car transport, insurance. Free written quote.",
  h1: "Packers and movers Chandigarh to Kangra",
  lead: "Trans Cargo packers and movers shift homes from Chandigarh to Kangra door to door, about 237 km by road through Ropar, Una and Dehra on NH-503. A full house is usually packed and loaded in Chandigarh on day one and unloaded in Kangra on day two. Indicative charges start at about ₹9,000 for a 1 BHK, and every price is fixed in a written quote after a free survey.",
  points: ["About 237 km, delivered in 1 to 2 days", "1 BHK from about ₹9,000", "Written quote and transit insurance"],
  image: HERO.highway,
  priceRange: { low: 6000, high: 40000 },

  sections: [
    {
      id: "overview",
      nav: "Overview",
      title: "Packers and movers from Chandigarh to Kangra, door to door",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Most people looking for packers and movers from Chandigarh to Kangra are making one of a few moves: a
              doctor, nurse or student joining the Dr Rajendra Prasad Government Medical College at Tanda, airport
              staff posted to Gaggal, a government employee transferred into Kangra district, or a family going home
              to the valley after years in the tricity. The goods are the same as in any house move. What changes is
              the road: a fast run across Punjab, then a two-lane hill highway that slows in every town, and a
              delivery in a busy temple town at the end.
            </>,
            <>
              The survey, packing and loading all happen in Chandigarh, Mohali or Panchkula, planned from our head
              office in Manimajra. If you are still choosing a mover, read how we work as{" "}
              <A href="/">movers and packers in Chandigarh since 2018</A>. This page covers everything that is
              specific to the Kangra route: the charges, the transit time, the road, the packing and the best months
              to go.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Included in every Chandigarh to Kangra move",
          items: [
            "A free survey at your home before the quote",
            "Packing with cartons, bubble wrap, foam and stretch film",
            "Dismantling and refitting of beds, wardrobes and tables",
            "Loading, a closed truck for the trip, and unloading in Kangra",
            "An itemised inventory, with transit insurance on request",
            "Unpacking and placing furniture in the rooms you choose",
          ],
        },
      ],
    },
    {
      id: "charges",
      nav: "Charges",
      title: "Chandigarh to Kangra packers and movers charges",
      intro: "Indicative 2026 prices for a door-to-door move of about 237 km, with packing, loading, transport and unloading included.",
      blocks: [
        {
          kind: "price",
          caption: "Packers and movers charges from Chandigarh to Kangra",
          labelHeading: "Type of move",
          rows: [
            { label: "One room or a few items", price: "₹6,000 – ₹10,000", note: "Part load, can share a truck" },
            { label: "1 BHK", price: "₹9,000 – ₹15,000", note: "Small truck, two or three packers" },
            { label: "2 BHK", price: "₹13,000 – ₹22,000", note: "The most common move on this route" },
            { label: "3 BHK", price: "₹18,000 – ₹30,000", note: "Full household with appliances" },
            { label: "4 BHK or independent house", price: "₹25,000 – ₹40,000+", note: "Large truck or two vehicles" },
            { label: "Car transport", price: "₹6,000 – ₹12,000", note: "On a carrier, door to door" },
            { label: "Bike or scooter", price: "₹2,500 – ₹5,000", note: "Packed and loaded with your goods" },
          ],
          footnote:
            "Indicative 2026 prices from Chandigarh, Mohali or Panchkula to Kangra town. The written quote lists every charge, including GST and tolls, before you book.",
        },
        {
          kind: "text",
          body: [
            <>
              Three things move the price more than anything else. The first is volume: a 2 BHK with a full kitchen
              and two steel almirahs fills far more of the truck than a 2 BHK with built-in storage, which is why the
              quote follows a survey rather than a guess over the phone. The second is access in Kangra. Houses near
              the Bajreshwari temple bazaar and in some of the newer colonies cannot be reached by a large truck, so
              the goods go the last stretch in a smaller vehicle or by hand. The third is the date: a move in July or
              August may need a spare day in the plan.
            </>,
            <>
              The simplest saving is to send only what you will use. Old furniture that costs more to move than to
              replace, and a second fridge, are the usual candidates. Used household goods need no e-way bill on this
              interstate move, so there is no paperwork cost either; here is{" "}
              <A href={blogHref("e-way-bill")}>why household effects are exempt from the e-way bill</A>.
            </>,
          ],
        },
        {
          kind: "note",
          title: "How the quote is built",
          body: "We see the goods first, on a free survey, then send a written quote with the price, the vehicle, the loading date and the delivery date. The figure on the quote is what you pay, unless you add goods or services later.",
        },
      ],
    },
    {
      id: "route",
      nav: "Route",
      title: "The road from Chandigarh to Kangra",
      intro: "Through Kharar and Ropar, along the Sutlej to Nangal, into Himachal at Una, then NH-503 through Amb, Mubarakpur, Dehra and Ranital to Kangra.",
      blocks: [
        {
          kind: "route",
          caption: "Chandigarh to Kangra by road",
          stops: [
            { name: "Chandigarh", km: 0 },
            { name: "Ropar", km: 45 },
            { name: "Una", km: 110 },
            { name: "Mubarakpur", km: 160 },
            { name: "Dehra", km: 190, note: "Bottleneck" },
            { name: "Ranital", km: 215 },
            { name: "Kangra", km: 237 },
          ],
          footnote: "Approximate road kilometres. Dharamshala is about 15 km beyond Kangra, and Palampur about 36 km.",
        },
        {
          kind: "table",
          caption: "Distance and transit time from Chandigarh to Kangra",
          head: ["What", "Chandigarh to Kangra"],
          rows: [
            ["Road distance", "About 237 km via Ropar, Una and Dehra"],
            ["Time by car", "About 5 to 6.5 hours"],
            ["Time for a loaded truck", "About 7 to 9 hours, slower on the hill section after Una"],
            ["Door-to-door delivery", "Next day for most homes; the same day for a small load packed early"],
            ["Nearest airport", "Kangra airport at Gaggal, about 8 km from Kangra town"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The first half of the trip is fast plains road. After{" "}
              <A href="/packers-and-movers-chandigarh-to-una">Una (110 km from Chandigarh)</A>, the highway climbs into
              the low hills and narrows to two lanes, and it slows through Amb, Mubarakpur, Bharwain, Dehra and
              Ranital, the bottlenecks local papers have reported for years. Bharwain is also the turn for the Chintpurni temple, so Navratri
              and fair days bring heavy pilgrim traffic to this stretch. In the monsoon, a slip near Kangra airport
              closed NH-154 for more than three hours in September 2025, which is why a rainy-season move always
              carries a spare day.
            </>,
            <>
              Once the truck reaches Kangra, the last kilometre decides the day. Our page on{" "}
              <A href="/kangra">packers and movers in Kangra</A> covers the bazaar streets, the jams at Tehsil Chowk
              and the colonies around town, and how we time a delivery around them.
            </>,
          ],
        },
      ],
    },
    {
      id: "process",
      nav: "How it works",
      title: "How a Chandigarh to Kangra move works",
      intro: (
        <>
          Four steps, the same as every long-distance move in our{" "}
          <A href="/working-process">step-by-step moving process</A>, planned around the hill road.
        </>
      ),
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Survey and written quote",
              text: "We look at your home in the tricity, list the goods and agree the dates. Photos or a short video of each room help. The quote names the vehicle, the price and the delivery day.",
            },
            {
              title: "Packing on moving day",
              text: "Packers wrap furniture, appliances and crockery, label every carton by room, and dismantle beds and wardrobes. A 2 BHK takes most of a day.",
            },
            {
              title: "Loading and the drive",
              text: "Heavy items go in first and are tied to the truck body, so nothing shifts on the bends after Una. A full household normally travels in its own truck, straight to Kangra, without being unloaded at a depot.",
            },
            {
              title: "Delivery in Kangra",
              text: "The crew unloads, carries everything in, refits the furniture and unpacks the cartons you choose. You check the inventory before you sign.",
            },
          ],
        },
      ],
    },
    {
      id: "packing",
      nav: "Packing",
      title: "Packing for the hill road",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Appliances tied upright",
              text: "Fridges travel upright and washing-machine drums are locked or padded, because the bends after Una shake a load far more than the plains do.",
            },
            {
              title: "Rain-proof wrapping",
              text: "Mattresses, sofas and cartons are sealed in stretch film inside a closed truck. From June to September that matters as much as the bubble wrap.",
            },
            {
              title: "Glass, mirrors and TVs",
              text: "TV screens get padded cases of their own, and mirrors and glass tops go in corrugated sheet with corner guards.",
            },
            {
              title: "Flying in, car on a carrier",
              text: (
                <>
                  If you fly into Gaggal while the goods come by road, send the car up too. See{" "}
                  <A href="/car-transportation-services">car shifting from Chandigarh to Kangra on a carrier</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "best-time",
      nav: "Best time",
      title: "Best time to shift from Chandigarh to Kangra",
      intro: "Rainfall at the Kangra airport weather station decides the calendar more than anything else.",
      blocks: [
        {
          kind: "table",
          caption: "Shifting from Chandigarh to Kangra through the year",
          head: ["Months", "Conditions in Kangra", "What it means for the move"],
          rows: [
            ["October to November", "The driest months, about 11 mm of rain each", "The best window. Roads are dry and repaired after the monsoon."],
            ["December to March", "Cool, nights near 5°C, no snow in Kangra", "A good second choice. Keep heaters and blankets in your own bag."],
            ["April to June", "Hot, 31 to 35°C by day", "Workable. Load early so fridges and electronics are not in a hot truck all day."],
            ["July to September", "Monsoon, over 600 mm in July and 800 mm in August", "The hardest months. Book a spare day and wrap everything for rain."],
          ],
          footnote: "IMD climatological normals 1991 to 2020, Kangra Airport (Gaggal) station, about 8 km from Kangra town.",
        },
        {
          kind: "text",
          body: [
            <>
              Navratri, in spring and again in autumn, fills the roads around the Bajreshwari temple and the
              Chintpurni turn at Bharwain. If your date falls in Navratri week, tell us when you book. For a
              month-by-month plan, the documents to carry and how to time a flight into Gaggal with the truck, read{" "}
              <A href={blogHref("packers-and-movers-in-kangra")}>our complete guide to shifting house to Kangra</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "delivery",
      nav: "Delivery areas",
      title: "Delivering in Kangra, Gaggal, Tanda and the valley",
      intro: "The truck can stop anywhere on the way in, or carry on past Kangra to the towns up the valley.",
      blocks: [
        {
          kind: "table",
          caption: "Where we deliver on the Chandigarh to Kangra route",
          head: ["Drop point", "Distance", "What to expect"],
          rows: [
            ["Kangra town and the temple bazaar", "About 237 km", "Narrow, crowded streets. Large trucks stop at the nearest open road, and goods are shuttled or carried in."],
            ["Gaggal, near the airport", "About 8 km past Kangra", "Airport staff housing and homes along NH-154, the road to Dharamshala and Palampur."],
            ["Tanda medical college", "A short drive from Kangra", "Hostels and staff quarters. Share your joining date and any campus entry rules when you book."],
            ["Dharamshala", "About 15 km past Kangra", "An uphill delivery to the lower town, Sidhbari or McLeod Ganj."],
            ["Palampur and Nagrota Bagwan", "Up to about 36 km past Kangra", "On NH-154 up the valley, below the Dhauladhar range."],
            ["Dehra and Ranital", "Before Kangra", "On NH-503 itself, delivered on the way in."],
          ],
        },
        { kind: "figure", ...TOWN.kangra },
      ],
    },
    {
      id: "why",
      nav: "Why us",
      title: "Why book Trans Cargo from Chandigarh to Kangra",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Chandigarh-based, Himachal-wide",
              text: "Our head office is in Manimajra, and we move households to 12 towns across Himachal, from Shimla and Solan to Manali and the Kangra valley.",
            },
            {
              title: "A written quote, no surprises",
              text: "The price, the vehicle, the loading date and the delivery date are in writing before you book, with no hidden charges.",
            },
            {
              title: "Insured and tracked",
              text: "Transit insurance is available on every move, goods travel in GPS-enabled vehicles, and you can call or WhatsApp us 24/7 for an update.",
            },
            {
              title: "2,500+ moves since 2018",
              text: "From a single room to a full house or office, the same trained packers and the same process on every move.",
            },
          ],
        },
      ],
    },
  ],

  servicesIntro: "Every service can be booked for the Chandigarh to Kangra route, on its own or as part of one move.",

  faqTitle: "Questions about packers and movers from Chandigarh to Kangra",
  faqs: [
    {
      q: "How much do packers and movers charge from Chandigarh to Kangra?",
      a: "Indicative 2026 charges are about ₹9,000 to ₹15,000 for a 1 BHK, ₹13,000 to ₹22,000 for a 2 BHK, ₹18,000 to ₹30,000 for a 3 BHK, and ₹25,000 to ₹40,000 or more for a large house. The exact price depends on volume, floors and access in Kangra, and is fixed in a written quote.",
    },
    {
      q: "How many days does shifting from Chandigarh to Kangra take?",
      a: "Most full-house moves are packed and loaded in Chandigarh on day one and delivered in Kangra on day two. The drive is about 237 km and takes a loaded truck 7 to 9 hours. In July and August, plan a spare day in case a landslide closes the hill section.",
    },
    {
      q: "What is the road distance from Chandigarh to Kangra?",
      a: "About 237 km through Kharar, Ropar, Nangal and Una, then NH-503 through Amb, Mubarakpur, Dehra and Ranital. By car it takes about 5 to 6.5 hours. Dharamshala is about 15 km beyond Kangra, and Palampur about 36 km.",
    },
    {
      q: "Do I need an e-way bill to shift household goods from Chandigarh to Kangra?",
      a: "No. Used personal and household effects are exempt from the e-way bill under GST Rule 138(14), even on an interstate move from Chandigarh into Himachal. The truck still carries a packing list, the mover's consignment note and your signed self-declaration. New goods with a shop invoice follow the normal rules.",
    },
    {
      q: "Can you move my car or bike from Chandigarh to Kangra?",
      a: "Yes. Cars travel on a carrier, and bikes are packed and loaded with your household goods, both delivered to your door in Kangra. Indicative charges are about ₹6,000 to ₹12,000 for a car and ₹2,500 to ₹5,000 for a bike. Many customers fly to Gaggal while the car comes by road.",
    },
    {
      q: "Do you also shift from Kangra to Chandigarh?",
      a: "Yes. We move households both ways on this route, including families returning to the tricity and staff transferred out of Tanda or Gaggal. The distance, transit time and paperwork are the same as on the way up. Share both addresses and photos of each room for a quote.",
    },
    {
      q: "When is the best time to shift from Chandigarh to Kangra?",
      a: "October and November, the driest months in Kangra, with about 11 mm of rain each. Winter is also good, because Kangra gets no snow. Avoid July and August if you can: rain tops 600 to 800 mm a month, and slips can close the road for hours.",
    },
  ],
};
