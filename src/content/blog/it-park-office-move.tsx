import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-19):
 * - CGST Rules, Rule 138(1) (CBIC tax information portal, active version): a registered person moving goods of
 *   consignment value over ₹50,000 "for reasons other than supply" must generate an e-way bill. Office equipment is
 *   business goods; used household effects are exempt (Annexure item 7, see the e-way bill post).
 * - E-Waste (Management) Rules, 2022 (MoEFCC, G.S.R. 801(E), 2 Nov 2022, in force 1 Apr 2023): "bulk consumer" is an
 *   entity that used at least 1,000 units of Schedule I equipment in a financial year; bulk consumers hand e-waste only
 *   to a registered producer, refurbisher or recycler.
 * - GST registration is state-wise (GST codes: Chandigarh 04, Punjab 03), so a business moving its only place of
 *   business from Chandigarh to Mohali needs a Punjab registration.
 * - Office process (servers loaded last and first off, IT team backs up and shuts down, network setup by the client's
 *   IT, transit insurance with declared values): /office-shifting-services on this site.
 * - Prices: TRICITY_PRICES (office shifting, room shifting), PRICING (Chandigarh 1 BHK and 2 BHK), Mohali's own table
 *   on /mohali. Vehicle sizes per home size: the budget post and the e-way bill post.
 * - Head office in Manimajra, a few minutes from the IT Park: HEAD_OFFICE in src/lib/site.ts.
 * - Building rules in IT Park towers differ by tower and were not published anywhere we could check, so the post lists
 *   what to ask the facility desk instead of stating any tower's hours.
 * - SERP check, Google India (google.co.in, gl=in), 19 Nov 2026, "office shifting in chandigarh it park": AI overview,
 *   map pack (movers on IT Park Road and in Manimajra), Rehousing Packers (9 Oct 2026, a Gurgaon-based mover, seat-band
 *   prices), Om Packers, Justdial, Salute Cargo, Agarwal, DCM Packers blog (8 Jul 2026, generic, no IT Park detail),
 *   Apple Logistics (20 Oct 2026, service page), Qdesq coworking, Logisticmart. None gives an hour-by-hour weekend plan,
 *   a list of what to ask the tower's facility desk, UPS battery handling, the e-way bill for office goods, e-waste
 *   rules, or a Mohali IT City variant. This post covers all six, plus staff room, 1 BHK and 2 BHK costs.
 * - Length: about 1,000 words of article on request, plus the FAQ.
 */
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";
const EWASTE_RULES_2022 = "https://moef.gov.in/uploads/2022/11/E-Waste-Management-Rules-2022.pdf";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");

const OFFICE = tri("Office shifting");
const ROOM = tri("Room or PG shifting");
const ONE_BHK = chd("1 RK / 1 BHK");
const TWO_BHK = chd("2 BHK");

/* Mohali's published local table (/mohali). */
const MOHALI = { room: "₹1,800 – ₹5,000", oneBhk: "₹4,000 – ₹10,000", twoBhk: "₹7,000 – ₹16,000" };

export const itParkOfficeMove: BlogContent = {
  slug: "weekend-office-move-chandigarh-it-park",
  metaTitle: "Office Shifting in Chandigarh IT Park: Weekend 48-Hour Plan",
  metaDescription:
    "Office shifting in Chandigarh IT Park in one weekend: tower permits, lift slots, labels, servers and UPS, e-way bill, plus room, 1 BHK and 2 BHK costs.",
  h1: "Office Shifting in Chandigarh IT Park: Building Rules, IT Equipment and a 48-Hour Weekend Plan",
  lead: `Office shifting in Chandigarh IT Park fits into one weekend. Book the tower's goods permit and service-lift slots a week ahead, let IT back up and shut down on Friday evening, pack and label every desk that night, move and rebuild on Saturday, then reconnect and test on Sunday so the team logs in on Monday. Trans Cargo's published rate for office shifting in the tricity is ${words(OFFICE)}, set by office size and confirmed after a free survey.`,
  excerpt:
    "A Friday-to-Monday plan for office shifting in Chandigarh IT Park: tower permits, lift slots, labelling, servers and UPS, the e-way bill, and room, 1 BHK and 2 BHK costs for staff.",
  updated: "2026-11-19T23:18:00+05:30",
  image: {
    src: "/images/office-shifting.webp",
    alt: "Trans Cargo movers carrying a bubble-wrapped office chair and a carton through an office during relocation",
  },

  sections: [
    {
      id: "plan",
      title: "The 48-hour plan for office shifting in Chandigarh IT Park",
      intro: (
        <>
          Few IT Park offices can lose a working day, so the move runs from Friday evening to Monday morning. This is
          the timetable our <A href="/office-shifting-services">office shifting service in Chandigarh</A> works to;
          your tower&apos;s permitted hours may shift it.
        </>
      ),
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Friday, 6 pm: desks cleared",
              text: "Staff take laptops and personal items home. Your coordinator and our supervisor confirm the asset list.",
            },
            {
              title: "Friday, 7 pm: IT shutdown",
              text: "IT takes a final backup, checks that it restores, then shuts down servers, switches and the UPS.",
            },
            {
              title: "Friday, 8 pm to 2 am: pack and label",
              text: "Screens and CPUs go into padded cartons, cables are bagged by desk and workstations come apart.",
            },
            {
              title: "Saturday, 7 am to 2 pm: load and move",
              text: "Loading follows the booked lift slots. Servers go on last, so they come off first.",
            },
            {
              title: "Saturday, 2 pm to 9 pm: rebuild",
              text: "Workstations go up to the new floor plan and every carton reaches the desk on its label.",
            },
            {
              title: "Sunday: reconnect and test",
              text: "IT powers up the server room, then the network, then each desk. Keep two movers on site for fixes.",
            },
            {
              title: "Monday, 9 am: work starts",
              text: "Waste is cleared, the asset list is signed off, and the mover stays reachable for the morning.",
            },
          ],
        },
      ],
    },
    {
      id: "permissions",
      title: "Building permissions and service-lift slots at Chandigarh IT Park",
      intro:
        "Each tower in the Rajiv Gandhi Chandigarh Technology Park sets its own goods-movement rules. Get them in writing from the facility desk at both buildings a week ahead.",
      blocks: [
        {
          kind: "checklist",
          title: "What to ask the facility desk at both IT Park buildings",
          items: [
            "Written goods-movement permission with the permitted hours.",
            "A material gate pass for assets leaving the old building.",
            "Crew ID copies and truck numbers for gate entry.",
            "Service-lift slots, with the lift's inside size and load limit.",
            "Loading-bay access and headroom for the truck.",
            "Floor, wall and lift protection rules.",
            "Weekend power and AC on the new floor for Sunday testing.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Our Manimajra head office is a few minutes from the IT Park, so the survey checks lifts and loading bays
              at both buildings before you get a quote.
            </>,
          ],
        },
      ],
    },
    {
      id: "labels",
      title: "Labelling workstations and cables for an IT Park office move",
      intro:
        "Give every desk one code from the new floor plan, such as 4-B-12 for floor, zone and desk, so each carton says where it goes, not where it came from.",
      blocks: [
        {
          kind: "table",
          caption: "Labelling plan for office shifting in Chandigarh",
          head: ["Item", "Label and packing"],
          rows: [
            ["Desk and chair", "Desk code on frame and seat; fittings bagged and taped under the top."],
            ["Monitor and CPU", "Desk code on device and carton; one padded carton per screen."],
            ["Cables", "Photograph the wiring, then bag cables and peripherals under the desk code."],
            ["Server and switch", "Rack position and port map, photographed before unplugging."],
            ["Files", "Numbered, sealed cartons listed on an index sheet."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For records, use this{" "}
              <A href={blogHref("how-to-pack-books")}>numbering and index sheet for office files</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "it-equipment",
      title: "Servers, network and UPS batteries in a Chandigarh office move",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Servers and racks",
              text: "Move a loaded rack only if IT and the rack maker approve. Otherwise servers travel in padded cartons, upright and strapped, with a tested backup kept off site.",
            },
            {
              title: "UPS batteries",
              text: "Have the UPS vendor disconnect the battery bank. Cover the terminals, keep batteries upright and load them apart from electronics.",
            },
            {
              title: "Internet line",
              text: "Get your provider's shift date in writing early. A leased line that is dead on Monday stops the office even when every desk is ready.",
            },
            {
              title: "Old and broken equipment",
              text: (
                <>
                  Don&apos;t move what you will scrap. Under the{" "}
                  <A href={EWASTE_RULES_2022} target="_blank" rel="noopener">
                    E-Waste (Management) Rules, 2022
                  </A>
                  , an office using 1,000 or more electronic items a year must hand e-waste only to a registered
                  producer, refurbisher or recycler. Smaller offices should do the same.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "paperwork",
      title: "Asset list, transit insurance and e-way bill for office shifting in Chandigarh",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Before Friday, list every asset with its serial number, desk code and value. It is your delivery
              checklist and the basis of any claim, so declare high values when you take transit insurance.
            </>,
            <>
              Office equipment is business goods. When it crosses from Chandigarh into Mohali or Panchkula and is worth
              over ₹50,000, Rule 138 of the CGST Rules needs the GST-registered business to generate an e-way bill,
              though nothing is sold. Your accountant raises it with a delivery challan; for a move within Chandigarh,
              check the UT rule with them.{" "}
              <A href={CBIC_RULE_138} target="_blank" rel="noopener">
                Read Rule 138 on the CBIC website
              </A>
              . Staff furniture is different:{" "}
              <A href={blogHref("e-way-bill-household")}>used household goods need no e-way bill</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "mohali",
      title: "Mohali IT City variant: office shifting from Chandigarh IT Park to Mohali",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Moving to Mohali&apos;s IT City or the Industrial Area phases follows the same plan with three changes.
              Book enough trucks to move in one round, because the run is longer. The e-way bill applies, since the
              goods enter Punjab. And GST registration is state-wise, so a business registered only in Chandigarh
              needs a Punjab registration; start it weeks ahead, following{" "}
              <A href={blogHref("shifting-office-chandigarh")}>
                what changes for GST when an office moves from Chandigarh to Mohali
              </A>
              .
            </>,
            <>
              Ask the new building for the same permits and lift slots. Rates and areas are on our page for{" "}
              <A href="/mohali">packers and movers in Mohali</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "staff-moves",
      title: "Hire packers and movers in Chandigarh for staff moves: room, 1 BHK and 2 BHK costs",
      intro: (
        <>
          When an office moves, some staff move closer to it. Book their homes for the following weekend with our{" "}
          <A href="/household-shifting-services">home shifting with packing and loading</A>.
        </>
      ),
      blocks: [
        {
          kind: "table",
          caption: "Staff home shifting charges from Chandigarh, 2026",
          head: ["Home size", "Within Chandigarh", "Chandigarh to Mohali"],
          rows: [
            ["Single room or PG", ROOM, MOHALI.room],
            ["1 BHK flat", ONE_BHK, MOHALI.oneBhk],
            ["2 BHK flat", TWO_BHK, MOHALI.twoBhk],
          ],
          footnote: "Indicative prices, confirmed in a written quote after a free survey.",
        },
        {
          kind: "cards",
          items: [
            {
              title: "Room shifting in Chandigarh",
              text: "A bed, a study table, a cooler and some cartons fit a small pickup, usually moved in a few hours.",
            },
            {
              title: "1 BHK flat shifting in Chandigarh",
              text: "One mini truck usually moves a 1 BHK the same day. Stairs without a lift raise the price.",
            },
            {
              title: "2 BHK flat shifting in Chandigarh",
              text: "A light 2 BHK fits a mini truck; a full one needs a bigger vehicle. Kitchen packing decides where it lands in the band.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              When you <A href="/">hire packers and movers in Chandigarh</A> for the office and the team, ask for one
              schedule and a separate written quote per home.{" "}
              <A href="/request-quote">Send your floor plan and dates for a free survey</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about office shifting in Chandigarh IT Park",
  faqs: [
    {
      q: "How much does office shifting in Chandigarh IT Park cost?",
      a: `Trans Cargo's published range for office shifting in the tricity is ${words(OFFICE)}, set by desks, IT hardware, dismantling, lift access and distance. Weekend timing can add crew, and all of it is in one written quote after a free survey.`,
    },
    {
      q: "Can an IT Park office be shifted over one weekend?",
      a: "Yes, for most small and mid-sized offices: pack on Friday evening, move and rebuild on Saturday, test on Sunday and start work on Monday. Large offices can move one department per weekend.",
    },
    {
      q: "What permissions are needed to move an office in Chandigarh IT Park?",
      a: "Rules differ by tower, so ask the facility desk at both buildings. Plan for goods-movement permission with hours, a material gate pass, crew IDs, truck numbers and service-lift bookings.",
    },
    {
      q: "Do office computers need an e-way bill when moving from Chandigarh to Mohali?",
      a: "Yes, if the consignment is worth over ₹50,000. Office equipment is business goods, so under Rule 138 of the CGST Rules the GST-registered business generates the e-way bill. Employees' used household goods need none.",
    },
    {
      q: "How much does room, 1 BHK or 2 BHK shifting cost in Chandigarh?",
      a: `Within Chandigarh, room shifting costs about ${words(ROOM)}, a 1 BHK about ${words(ONE_BHK)} and a 2 BHK about ${words(TWO_BHK)}. From Chandigarh to Mohali, a 1 BHK costs about ${words(MOHALI.oneBhk)} and a 2 BHK about ${words(MOHALI.twoBhk)}, depending on volume, floors and lift access.`,
    },
  ],
};
