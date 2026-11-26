import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Live version of this post (transcargomovers.in): intent (household shifting guide for Kangra); it advises starting
 *   2 to 3 weeks ahead and lists monsoon delays and narrow roads. No prices published, so none are given here.
 * - Kangra about 733 m, no snow; Gaggal airport about 8 km; about 237 km from Chandigarh on NH-503; Navratri crowds at
 *   the Bajreshwari temple; new colonies lacking services (The Tribune, 21 Aug 2025). All as cited on /kangra.
 * - Monthly figures: IMD climatological normals 1991-2020, Kangra Airport (Gaggal) station: rain Jan 72, Feb 78,
 *   Mar 86, Apr 57, May 76, Jun 202, Jul 612, Aug 818, Sep 205, Oct 11, Nov 11, Dec 40 mm; May-Jun max about 34-35°C;
 *   Dec-Jan min about 5°C (as charted on /kangra).
 * - 18 Sep 2025: Bhali landslide and Banoi slush near Kangra Airport blocked NH-154 for over 3 hours; 2 Jul 2025 road
 *   near Purana Kangra blocked (The Tribune, as cited on /kangra).
 * - Flights: Kangra (DHM) nonstop to Delhi on IndiGo and SpiceJet (FlightConnections, data dated May 2026); small
 *   ATR-type aircraft and seasonal changes to services (HappyFares Dharamshala flights guide 2026).
 * - IndiGo domestic checked baggage: 15 kg per person, one piece (goindigo.in fees and charges page).
 * - Aadhaar: online proof-of-identity and proof-of-address document update on myAadhaar free until 14 June 2027;
 *   about ₹75 for demographic changes at a centre (Business Today, 7 Nov 2026).
 * - LPG: moving to another city means surrendering the cylinder and regulator for a Transfer Termination Voucher,
 *   converted by the new distributor (BankBazaar guides to Indane and Bharat Gas transfers). Confirm with distributor.
 * - SERP check (US-based search tool), "packers and movers Kangra household shifting guide": no Kangra-specific guide;
 *   results were national checklists (NoBroker, ShiftingWale, Agarwal Packers). None covers hill-valley seasons,
 *   flying into Gaggal while goods go by road, or settling-in steps, which this post does.
 */

export const kangraGuide: BlogContent = {
  slug: "packers-and-movers-in-kangra-complete-guide-to-household-shifting-services",
  metaTitle: "Shifting House to Kangra: Dates, Flights and Settling In",
  metaDescription:
    "A household shifting guide for Kangra valley: best months around rain and heat, flying into Gaggal while goods go by road, papers to carry, settling in.",
  h1: "Shifting house to Kangra: a complete household moving guide",
  lead: "The best months for a household move to Kangra are October and November, when the Gaggal weather station records barely 11 mm of rain a month, against more than 600 mm in July and over 800 mm in August. Kangra gets no snow, so winter is a fair second choice. Many people fly into Gaggal airport while their goods come about 237 km by road from Chandigarh, which works well if the flight and the truck are timed together.",
  excerpt:
    "When to move to Kangra, how to fly in while your goods come by road, which papers to carry and what to sort out in the first week.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/doorstep.webp",
    alt: "Trans Cargo mover handing a sealed carton to a couple at the door of their new home",
  },

  sections: [
    {
      id: "valley",
      title: "What a Kangra move involves",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Kangra town sits at about 733 m, low enough to stay free of snow but high enough to take some of the
              heaviest monsoon rain in Himachal. People moving here are mostly doctors and students joining the
              medical college at Tanda, airport staff at Gaggal, and families moving between Kangra, Dharamshala
              and Palampur. The goods come up NH-503 from Una, and the final kilometres run through a busy temple
              town with an old bazaar.
            </>,
            <>
              This guide covers the parts people tend to leave late: the season, how you travel while the goods are
              on the road, and the paperwork at both ends. For the local side, including areas, access and how a
              quote is built, see{" "}
              <A href="/kangra">household moves into Kangra town, Gaggal and Tanda</A>. For the trip itself, with
              charges by home size and transit time, see{" "}
              <A href="/packers-and-movers-chandigarh-to-kangra">door-to-door shifting from Chandigarh to Kangra</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "dates",
      title: "Choosing dates around rain and winter",
      intro: "Figures from the IMD weather station at Kangra airport, Gaggal, about 8 km from town.",
      blocks: [
        {
          kind: "table",
          caption: "Moving conditions in Kangra through the year",
          head: ["Months", "Weather", "What it means for a move"],
          rows: [
            ["October to November", "About 11 mm of rain a month, mild days", "The best window. Roads are dry and repaired after the monsoon."],
            ["December to February", "Nights near 5°C, 40 to 80 mm of rain a month", "Good for a move. Pack heaters and blankets where you can reach them on the first night."],
            ["March to April", "Some showers, warming up", "A workable window. Book around Navratri if the house is near the temple."],
            ["May to June", "Days of 34 to 35°C, rain rising in June", "Load early in the morning. Fridges and electronics should not sit in a hot truck for hours."],
            ["July to August", "612 mm and 818 mm of rain", "The hardest months. Slides near the airport and Purana Kangra blocked roads in 2025."],
            ["September", "About 205 mm", "Better than August, but keep a spare day."],
          ],
          footnote: "Normals for 1991 to 2020. A single year can be wetter or drier.",
        },
        {
          kind: "text",
          body: [
            <>
              June is the month people most often get wrong. It starts hot and dry, and a move in the first half
              usually goes well, but rain climbs to about 200 mm over the month and the monsoon proper arrives in
              July. If your joining date is in late June or July, pack early, load at first light and keep the
              following day free. A transfer that lands in August is often better handled in two steps: move the
              essentials and keep the rest in storage until October.
            </>,
          ],
        },
        {
          kind: "note",
          title: "If the move goes on uphill",
          body: "Kangra itself gets no snow, but McLeod Ganj and the villages above Dharamshala do. If your new home is higher up the hill, a winter date needs more care than the Kangra figures suggest.",
        },
      ],
    },
    {
      id: "flying",
      title: "Flying into Gaggal while your goods come by road",
      intro: "Kangra airport at Gaggal has nonstop flights from Delhi on small aircraft, with schedules that change by season. Check the current timetable before you fix the moving date.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Fix the truck date first",
              text: "Agree the loading date and the expected arrival with the mover, then book the flight to land the same day or the day before. An empty house with no one to open it means a waiting truck.",
            },
            {
              title: "Pack a flight bag on purpose",
              text: "Checked baggage on a standard IndiGo domestic fare is 15 kg. Use it for documents, medicines, a laptop, chargers and clothes for three or four days, not for things the truck can carry.",
            },
            {
              title: "Leave a contact at the old house",
              text: "If you fly out before loading finishes, leave a family member or neighbour with the keys and the signed inventory.",
            },
            {
              title: "Send the car on a carrier",
              text: (
                <>
                  If you are flying, the car cannot drive itself up. See{" "}
                  <A href="/car-transportation-services">shipping your car to the Kangra valley while you fly</A>.
                </>
              ),
            },
            {
              title: "Allow for the weather",
              text: "Services at Gaggal are sometimes trimmed or rescheduled between seasons. In the monsoon, keep a day of margin between your flight and the truck's arrival.",
            },
          ],
        },
      ],
    },
    {
      id: "documents",
      title: "Documents to carry yourself",
      intro: "Nothing on this list goes in the truck.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Aadhaar, PAN and passport for every adult",
            "Joining letter, transfer order or hostel allotment, for entry at Tanda or the airport",
            "Rent agreement or sale deed for the new house",
            "School transfer certificates and report cards",
            "Medical files and prescriptions, with a week of medicines",
            "RC and insurance of any vehicle travelling with the move",
            "The mover's written quote, the inventory list and the transit insurance papers",
            "Cheque book, cards and a little cash for the first days",
          ],
        },
      ],
    },
    {
      id: "settle",
      title: "Settling in: power, water, gas and your address",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Check the services before you sign",
              text: "Some of the new colonies around Kangra still lack finished streets and services, The Tribune reported in August 2025. Visit once, open the taps, check the meter and ask the neighbours about supply before the lease.",
            },
            {
              title: "Electricity and water",
              text: "Note the meter readings on the day you move in, with a photo. Ask the landlord whether bills come in their name or need a transfer, and when the water tank is filled.",
            },
            {
              title: "Cooking gas",
              text: "For a move to another city, surrender the cylinder and regulator to your old distributor for a transfer termination voucher. A Kangra distributor of the same company uses it to start a new connection.",
            },
            {
              title: "Aadhaar address",
              text: "Uploading a proof-of-address document on the myAadhaar portal is free until 14 June 2027. At an Aadhaar centre, a demographic change costs about ₹75.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              After Aadhaar, update the address with your bank, employer and insurer. If you are settling in
              Dharamshala rather than Kangra, read{" "}
              <A href={blogHref("best-packers-and-movers-services-in-dharamshala")}>
                moving up the hill to Dharamshala in the rains
              </A>{" "}
              for the extra steps in the upper town.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about household shifting to Kangra",
  faqs: [
    {
      q: "What is the best month to shift house to Kangra?",
      a: "October or November. The weather station at Kangra airport records only about 11 mm of rain in each of those months, against more than 600 mm in July and over 800 mm in August. Roads are dry and repaired by then, and days are mild. December to February is a good second choice.",
    },
    {
      q: "Does it snow in Kangra?",
      a: "No. Kangra is at about 733 m and does not get snow, so a winter move is practical. Nights in December and January fall to around 5°C. McLeod Ganj and the villages above Dharamshala do get snow, so a move further uphill needs more planning.",
    },
    {
      q: "Can I fly to Kangra while my household goods go by road?",
      a: "Yes. Kangra airport at Gaggal has nonstop flights from Delhi on small aircraft, and schedules change by season. Fix the truck's arrival date first, then book a flight that lands the same day or the day before, so someone is at the house to receive the goods.",
    },
    {
      q: "Which documents should I carry myself when moving to Kangra?",
      a: "Carry ID for every adult, the joining letter or transfer order, the rent agreement, school certificates, medical files, vehicle papers, and the mover's quote, inventory and insurance papers. Keep them in a bag that travels with you, never in the truck.",
    },
    {
      q: "How far is Kangra airport from Kangra town?",
      a: "Kangra airport is at Gaggal, about 8 km from Kangra town on the road towards Dharamshala and Palampur. The medical college at Tanda is a short drive from both. Landing at Gaggal on the day your goods arrive gives you time to reach the house and open it for the crew.",
    },
    {
      q: "How early should I book movers for a Kangra move?",
      a: "About two weeks ahead for a move from Chandigarh or another state, and earlier if your date falls near Navratri or in the monsoon. Start sorting and packing two to three weeks before the move, so the survey and quote reflect what is actually going.",
    },
  ],
};
