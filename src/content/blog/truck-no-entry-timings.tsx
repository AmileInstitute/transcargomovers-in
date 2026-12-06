import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (last checked 2026-12-06):
 * - Chandigarh UT internal sector roads (V-2 to V-6, Sectors 1 to 56) 6:00 am to 11:00 pm restriction and
 *   inter-state entry/exit peak-hour no-entry (8:30 am to 10:30 am and 5:00 pm to 8:00 pm), plus SSP/DSP Traffic
 *   and SDM special house-shifting permit provisions: Chandigarh Traffic Police portal (chandigarhtrafficpolice.gov.in)
 *   and Times of India ("From Feb 1, rush-hour limit on heavy vehicles", Jan 2020).
 * - Mohali Airport Road (PR-7, 18-km stretch from Sunny Enclave / Gopal Sweets in Kharar to Chhat light points in
 *   Zirakpur) 8:00 am to 11:00 am and 5:00 pm to 8:00 pm heavy vehicle ban, effective 4 August 2025 under District
 *   Magistrate Komal Mittal's order (Section 115 MV Act 1988 & Section 163 BNSS 2023): Hindustan Times (Aug 2025)
 *   and Babushahi (Aug 2025).
 * - Panchkula heavy commercial vehicle entry ban 8:00 am to 8:00 pm under DCP orders (covering urban Panchkula
 *   entry points and Pinjore-Kalka corridors, with SDM/CTM exemptions): Hindustan Times & Times of India.
 * - Prices: PRICING in src/lib/site.ts (Chandigarh 1 BHK and 2 BHK), TRICITY_PRICES in src/content/cities/pricing.ts
 *   (room shifting; Zirakpur & Panchkula bands), and Mohali's published table on /mohali (src/content/cities/mohali.tsx).
 * - SERP check, Google India (gl=in), 16 Nov 2026 & 6 Dec 2026, "truck no entry timing in Chandigarh for house shifting":
 *   Results are scattered news pieces (Hindustan Times & Babushahi Aug 2025 on Mohali Airport Road, Times of India
 *   Jan 2020 on Chandigarh entry points), an 11-year-old Ludhiana police post, and generic Delhi mover blogs.
 *   No single current tricity guide combines Chandigarh UT, Mohali PR-7, Zirakpur and Panchkula into one dated,
 *   sourced table with vehicle-size rules, mover workarounds, quote impact, and room/1 BHK/2 BHK shifting costs.
 */

const CHANDIGARH_TRAFFIC_PORTAL = "https://chandigarhtrafficpolice.gov.in";
const TOI_CHANDIGARH =
  "https://timesofindia.indiatimes.com/city/chandigarh/from-feb-1-rush-hour-limit-on-heavy-vehicles/articleshow/73450822.cms";
const HT_AIRPORT_ROAD =
  "https://www.hindustantimes.com/cities/chandigarh-news/no-heavy-vehicles-on-airport-road-from-8-am-to-11-am-5-pm-to-8-pm-101754165541767.html";
const BABUSHAHI_AIRPORT_ROAD = "https://www.babushahi.com/full-news.php?id=208504";
const HT_PANCHKULA =
  "https://www.hindustantimes.com/cities/chandigarh-news/panchkula-implements-ban-on-heavy-commercial-vehicles-to-tackle-traffic-jams-provides-relief-to-residents-101689884020883.html";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");

const MOHALI = { room: "₹1,800 – ₹5,000", oneBhk: "₹4,000 – ₹10,000", twoBhk: "₹7,000 – ₹16,000" };

export const truckNoEntryTimings: BlogContent = {
  slug: "truck-no-entry-timings-house-shifting-chandigarh-mohali-zirakpur",
  metaTitle: "Truck No-Entry Timings for House Shifting Chandigarh (2026)",
  metaDescription:
    "Truck no-entry timings in Chandigarh, Mohali Airport Road, Zirakpur and Panchkula (2026). Mover plans around bans, plus room, 1 BHK and 2 BHK costs.",
  h1: "Truck No-Entry Timings for House Shifting in Chandigarh, Mohali, Zirakpur and Panchkula (2026)",
  lead: "For house shifting in Chandigarh, heavy commercial trucks face no-entry on internal sector roads (V-2 to V-6) from 6:00 am to 11:00 pm and at inter-state borders from 8:30 am to 10:30 am and 5:00 pm to 8:00 pm. On Mohali Airport Road (PR-7) and Chhat light points in Zirakpur, heavy vehicles are barred from 8:00 am to 11:00 am and 5:00 pm to 8:00 pm, while Panchkula restricts heavy trucks from 8:00 am to 8:00 pm. Light pickups like a Tata Ace run through most daytime windows.",
  excerpt:
    "Updated 2026 truck no-entry timings across Chandigarh sectors, Mohali Airport Road (PR-7), Zirakpur and Panchkula—with mover workarounds and room, 1 BHK and 2 BHK shifting costs.",
  updated: "2026-12-06T10:16:00+05:30",
  image: {
    src: "/images/truck-side.webp",
    alt: "Trans Cargo moving truck on a Chandigarh tricity road during permitted shifting hours",
  },

  sections: [
    {
      id: "timings-table",
      title: "Truck no-entry timings in Chandigarh, Mohali, Zirakpur and Panchkula (Last checked: 6 Dec 2026)",
      intro:
        "A tricity move crosses Chandigarh UT, SAS Nagar (Mohali and Zirakpur), or Panchkula, so your shifting truck must clear each zone's clock.",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              When you{" "}
              <A href="/">hire packers and movers in Chandigarh who plan loading around sector and border restrictions</A>
              , the crew checks road entry rules before fixing your start time. A 14-foot or 19-foot truck stopped at
              a police naka loses three hours and misses society lift slots. Check live traffic advisories on the{" "}
              <A href={CHANDIGARH_TRAFFIC_PORTAL} target="_blank" rel="noopener">
                official Chandigarh Traffic Police portal
              </A>{" "}
              before heavy-truck moves, as orders can shift during VIP visits or dense fog.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Tricity heavy vehicle no-entry timings by road and zone (Last checked: 6 December 2026)",
          head: ["Area / Road", "No-entry (ban) hours", "Open entry window", "Source"],
          rows: [
            [
              "Chandigarh internal roads (V-2 to V-6, Sectors 1–56)",
              "6:00 am – 11:00 pm",
              "11:00 pm – 6:00 am (or Traffic Police / SDM pass)",
              "Chandigarh Traffic Police (Times of India)",
            ],
            [
              "Chandigarh inter-state borders (Zirakpur, Mohali, Panchkula)",
              "8:30 am – 10:30 am; 5:00 pm – 8:00 pm",
              "10:30 am – 5:00 pm; 8:00 pm – 8:30 am",
              "Chandigarh Traffic Police peak-hour order",
            ],
            [
              "Mohali Airport Road (PR-7: Sunny Enclave Kharar to Chhat lights)",
              "8:00 am – 11:00 am; 5:00 pm – 8:00 pm",
              "11:00 am – 5:00 pm; 8:00 pm – 8:00 am",
              "SAS Nagar DM order, 4 Aug 2025 (HT / Babushahi)",
            ],
            [
              "Zirakpur (Chhat light point, NH-152 & Chandigarh barrier)",
              "8:00–11:00 am & 5:00–8:00 pm (PR-7); 8:30–10:30 am (UT border)",
              "11:00 am – 5:00 pm; after 8:00 pm",
              "SAS Nagar Traffic Police & UT border advisories",
            ],
            [
              "Panchkula urban limits & Pinjore–Kalka stretch",
              "8:00 am – 8:00 pm",
              "8:00 pm – 8:00 am (SDM/CTM exemptions only)",
              "DCP Panchkula order (Hindustan Times)",
            ],
          ],
          footnote:
            "Last checked: 6 December 2026. Applies to heavy commercial trucks and multi-axle carriers. Emergency and essential-supply vehicles are exempt.",
        },
        {
          kind: "note",
          title: "Published official orders behind these timings",
          body: (
            <>
              Mohali&apos;s PR-7 ban was issued under Section 115 MV Act and Section 163 BNSS (effective 4 August 2025),
              reported by{" "}
              <A href={HT_AIRPORT_ROAD} target="_blank" rel="noopener">
                Hindustan Times
              </A>{" "}
              and{" "}
              <A href={BABUSHAHI_AIRPORT_ROAD} target="_blank" rel="noopener">
                Babushahi
              </A>
              . Chandigarh&apos;s UT rules are documented by{" "}
              <A href={TOI_CHANDIGARH} target="_blank" rel="noopener">
                The Times of India
              </A>
              , and Panchkula&apos;s 8 am–8 pm curb by{" "}
              <A href={HT_PANCHKULA} target="_blank" rel="noopener">
                Hindustan Times
              </A>
              .
            </>
          ),
        },
      ],
    },
    {
      id: "chandigarh-sectors",
      title: "When can a house shifting truck enter Chandigarh sectors?",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              In Sectors 1 to 56, internal roads (V-2 to V-6) ban heavy vehicles from 6:00 am to 11:00 pm, while
              inter-state borders block them from 8:30 am to 10:30 am and 5:00 pm to 8:00 pm. However, light commercial
              pickups such as a Tata Ace (Chhota Hathi) or Bolero pickup are not classified as heavy transport trucks
              and run freely during daytime hours.
            </>,
          ],
        },
        {
          kind: "cards",
          items: [
            {
              title: "Light pickups (Tata Ace / Bolero)",
              text: "Used for room shifting in Chandigarh, 1 RK flats, and light 1 BHK moves. Enter sector lanes freely by day without heavy-truck permits.",
            },
            {
              title: "Heavy trucks (14-ft to 22-ft)",
              text: "Used for full 2 BHK, 3 BHK, and interstate shifts. Must stay off V-2 to V-6 sector roads from 6 am to 11 pm unless cleared with an SSP/DSP Traffic or SDM shifting permit.",
            },
          ],
        },
      ],
    },
    {
      id: "mohali-zirakpur-panchkula",
      title: "Heavy vehicle ban timings on Mohali Airport Road, Zirakpur and Panchkula",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Mohali Airport Road (PR-7)",
              text: (
                <>
                  Heavy vehicles are barred from 8:00 am to 11:00 am and 5:00 pm to 8:00 pm along the 18-km stretch from
                  Sunny Enclave (Kharar) to Chhat lights. For{" "}
                  <A href="/mohali">house shifting across Mohali sectors, Aerocity and IT City</A>, large trucks aim for
                  11:00 am to 4:30 pm.
                </>
              ),
            },
            {
              title: "Zirakpur & VIP Road societies",
              text: (
                <>
                  At Chhat light points and the Chandigarh–Ambala highway barrier, trucks clear between 11:00 am and
                  5:00 pm. Because gated towers restrict move-ins after evening,{" "}
                  <A href="/zirakpur">Zirakpur high-rise society and highway moves</A> pair midday road travel with
                  reserved lift slots.
                </>
              ),
            },
            {
              title: "Panchkula & Pinjore–Kalka road",
              text: (
                <>
                  DCP orders bar heavy commercial vehicles from 8:00 am to 8:00 pm across Panchkula entry points. For{" "}
                  <A href="/panchkula">relocating into Panchkula kothis and Sector 20 flats</A>, big intercity trucks
                  load before 8:00 am, after 8:00 pm, or use a daytime LCV shuttle.
                </>
              ),
            },
            {
              title: "Paperwork across tricity borders",
              text: (
                <>
                  Used household goods need no e-way bill, but carry your signed packing list, bilty, ID, and
                  self-declaration—see our guide on{" "}
                  <A href={blogHref("e-way-bill-household")}>tricity household shifting papers and self-declaration</A>.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "how-movers-plan",
      title: "How packers and movers in Chandigarh plan around truck no-entry timings",
      intro:
        "Experienced tricity relocation teams schedule vehicle size, packing hours, and society lifts around open road windows.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Early 7:00 am pack, 11:00 am roll",
              text: "Packing starts early during the morning ban so the loaded vehicle crosses PR-7, Zirakpur, and border gates cleanly between 11:00 am and 5:00 pm.",
            },
            {
              title: "Smaller pickup (LCV) instead of a heavy truck",
              text: "Room shifting, 1 BHK, and light 2 BHK moves travel in covered Tata Ace or Bolero pickups that bypass heavy-vehicle nakas and fit tight sector lanes.",
            },
            {
              title: "Two-trip split for local 2 BHK homes",
              text: "On a 10–15 km tricity move, two daytime pickup trips beat holding a heavy truck until 8:00 pm or 11:00 pm when society gates are closed.",
            },
            {
              title: "Shuttle transfer for interstate containers",
              text: "For outstation 2 BHK or 3 BHK moves, a 19-ft or 22-ft container parks outside the restricted zone while a small pickup ferries cartons from your house.",
            },
          ],
        },
      ],
    },
    {
      id: "how-it-changes-quote",
      title: "How truck no-entry timings change your house shifting quote",
      blocks: [
        {
          kind: "table",
          caption: "How no-entry rules affect packers and movers quotes in Chandigarh",
          head: ["Planning method", "Impact on quote", "Best suited for"],
          rows: [
            [
              "Single-trip LCV inside daytime window",
              "Standard quoted price (zero waiting or shuttle surcharge)",
              "Room shifting in Chandigarh, 1 RK, 1 BHK, and light 2 BHK moves.",
            ],
            [
              "Two-trip local pickup split",
              "Adds ~₹800 – ₹1,800 for second run; avoids heavy-truck bans",
              "Full local 2 BHK moves in Sectors 1–56, Baltana, or Phase 1–11.",
            ],
            [
              "LCV shuttle to parked 19-ft / 22-ft container",
              "Adds ₹1,500 – ₹3,500 for shuttle vehicle and transfer labour",
              "Interstate 2 BHK, 3 BHK, or 4 BHK moves from Chandigarh or Panchkula.",
            ],
            [
              "Unplanned naka wait or night overtime",
              "Detention or extra labour fee if timing was not pre-surveyed",
              "Preventable when you hire experienced tricity movers with a written plan.",
            ],
          ],
          footnote:
            "Indicative operational impacts. Confirm whether shuttle handling or a second trip is included before booking.",
        },
        {
          kind: "text",
          body: [
            <>
              When booking{" "}
              <A href="/household-shifting-services">door-to-door household shifting with packing and unpacking</A>, make
              sure the written quote specifies the vehicle size and whether a shuttle or second trip is included. See{" "}
              <A href={blogHref("what-does-it-actually-cost")}>how every rupee of a Chandigarh moving quote is calculated</A>{" "}
              for full billing details.
            </>,
          ],
        },
      ],
    },
    {
      id: "shifting-costs",
      title: "Room shifting, 1 BHK and 2 BHK flat shifting costs in Chandigarh (2026)",
      intro:
        "Published 2026 tricity rates covering packing, loading, transport, and unloading—whether you move one room or a full 2 BHK flat.",
      blocks: [
        {
          kind: "table",
          caption: "Room, 1 BHK and 2 BHK shifting charges in Chandigarh & tricity (2026)",
          head: ["Home size", "Within Chandigarh", "Mohali (Airport Road)", "Zirakpur & Panchkula"],
          rows: [
            ["Room or PG shifting", tri("Room or PG shifting"), MOHALI.room, tri("Room or PG shifting")],
            ["1 RK / 1 BHK flat shifting", chd("1 RK / 1 BHK"), MOHALI.oneBhk, tri("1 BHK flat")],
            ["2 BHK flat shifting", chd("2 BHK"), MOHALI.twoBhk, `${tri("2 or 3 BHK flat")}*`],
          ],
          footnote:
            "Indicative 2026 local rates. *Zirakpur and Panchkula's published band covers 2 and 3 BHK homes together. Intercity moves start from ₹8,000.",
        },
        {
          kind: "cards",
          items: [
            {
              title: "Room shifting in Chandigarh (₹1,500 – ₹4,000)",
              text: `Ideal for students and PG moves (bed, table, cooler, 5–12 cartons). Moves by light pickup with zero no-entry delays in 2–4 hours. Mohali room shifting costs ${words(MOHALI.room)}.`,
            },
            {
              title: "1 BHK flat shifting in Chandigarh (₹4,000 – ₹8,000)",
              text: `Covers bed, sofa, fridge, washing machine, wardrobe, and 15–25 cartons in one mini truck. Mohali 1 BHK moves run ${words(MOHALI.oneBhk)}; Zirakpur and Panchkula start from ₹3,500.`,
            },
            {
              title: "2 BHK flat shifting in Chandigarh (₹7,000 – ₹12,000)",
              text: `Covers dismantling, appliances, and full kitchen packing via a two-trip pickup or a timed 14-ft/17-ft truck. Mohali 2 BHK runs ${words(MOHALI.twoBhk)}; Zirakpur/Panchkula 2–3 BHK runs ₹6,500 – ₹15,000.`,
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Ready to lock in your moving slot and vehicle plan? You can{" "}
              <A href="/request-quote">get a written moving quote timed to your sector or society</A> after a quick
              free survey.
            </>,
          ],
        },
      ],
    },
    {
      id: "checklist",
      title: "Moving-day checklist to avoid truck no-entry fines and delays",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Confirm whether your move uses a light pickup (no daytime sector ban) or a 14-ft+ heavy truck.",
            "Book society service lifts between 10:30 am and 5:30 pm to match PR-7 and border open hours.",
            "Collect society NOC / gate pass in Zirakpur, Mohali, or Sector 20 Panchkula 24–48 hours ahead.",
            "Hand the driver your signed packing list, ID copy, and self-declaration for border checks.",
          ],
        },
      ],
    },
  ],

  faqTitle: "Truck no-entry timings and house shifting in Chandigarh: FAQs",
  faqs: [
    {
      q: "What is the truck no-entry timing in Chandigarh for house shifting?",
      a: "Heavy commercial vehicles are barred from internal sector roads (V-2 to V-6, Sectors 1 to 56) from 6:00 am to 11:00 pm, and at inter-state borders from 8:30 am to 10:30 am and 5:00 pm to 8:00 pm. Light pickups like a Tata Ace can usually run during daytime hours.",
    },
    {
      q: "What are the heavy vehicle ban timings on Mohali Airport Road (PR-7)?",
      a: "Under the SAS Nagar District Magistrate order effective 4 August 2025, heavy vehicles are prohibited on the 18-km Airport Road (Sunny Enclave Kharar to Chhat lights, Zirakpur) from 8:00 am to 11:00 am and 5:00 pm to 8:00 pm daily.",
    },
    {
      q: "When can a shifting truck enter Zirakpur and Panchkula?",
      a: "In Zirakpur, heavy trucks avoid the 8:00–11:00 am and 5:00–8:00 pm PR-7 Chhat light-point ban, making 11:00 am to 5:00 pm the best daytime window. In Panchkula, heavy commercial vehicles are restricted from 8:00 am to 8:00 pm under DCP orders.",
    },
    {
      q: "Does the Chandigarh no-entry rule apply to a Tata Ace or Chhota Hathi?",
      a: "Generally no. Light commercial pickups (Tata Ace, Bolero pickup) are not classified as heavy trucks, so movers use them for room shifting, 1 BHK flats, and daytime sector shuttles across the tricity.",
    },
    {
      q: "How much does room, 1 BHK and 2 BHK shifting cost in Chandigarh?",
      a: "Within Chandigarh, room or PG shifting costs about ₹1,500 to ₹4,000, a 1 BHK flat ₹4,000 to ₹8,000 (₹3,500 to ₹8,000 in Zirakpur/Panchkula), and a 2 BHK flat ₹7,000 to ₹12,000 (₹7,000 to ₹16,000 in Mohali), including packing, loading, transport, and unloading.",
    },
  ],
};
