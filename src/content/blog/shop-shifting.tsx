import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import { PRICING } from "@/lib/site";
import { TRICITY_PRICES } from "../cities/pricing";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-22):
 * - Market corridors: The Tribune, "Encroachers block market corridors in Chandigarh" (1 Jun 2022): corridors are
 *   meant for people to walk; the MC issued about 2,500 encroachment challans a month; shop owners were fined ₹2,000.
 * - CGST Rules, Rule 138(1) (CBIC tax information portal, active version): a registered person moving goods worth over
 *   ₹50,000, including for reasons other than supply, generates an e-way bill. Shop stock is business goods.
 * - Daytime limit on heavy trucks on internal sector roads: a 2020 Chandigarh Administration notification (Sectors 1 to
 *   56, 6 am to 11 pm), seen only in search summaries of chdpr.gov.in (node 81301) and a Daily Pioneer report; neither
 *   page could be opened. The post states the limit without hours and tells the reader to confirm timings with the
 *   traffic police. No published Estate Office or MC rule on loading hours in sector markets was found, so the post
 *   tells shop owners to ask the market association and the SCO owner.
 * - Sector 17 plaza is pedestrian; Sector 22 has Shastri Market: the best-sectors post (Chandigarh Tourism shopping page).
 * - GST state codes and the new registration when a business moves to Mohali or Panchkula: the office move GST post.
 * - Prices: TRICITY_PRICES (office and commercial shifting, room, Panchkula bands), PRICING (Chandigarh 1 BHK and 2 BHK),
 *   Mohali's table on /mohali. Office shifting covers shops and showrooms (/office-shifting-services lead).
 * - SERP check, Google India (google.co.in, gl=in), 22 Nov 2026, "shop shifting in chandigarh sector market": AI overview
 *   (generic: hire a local mover, check vehicle size and an itemised quote), map pack of movers in Sectors 13, 22, 26, 43
 *   and Manimajra, Justdial "shop relocation" listings, Shopbix, Sharma Cargo (Sector 17 contact page), Agarwal and
 *   NoBroker home-shifting pages (Google flags "Missing: shop" / "Missing: market"), a 9-year-old Quora thread and an
 *   IndiaMART directory. The brief's Bing check (16 Nov) found the same: listings, news and ads, no guide. None gives a
 *   night timetable, back-lane loading, shelf-coded stock labels, glass counter handling or the Mohali border changes.
 * - Length: about 1,000 words of article on request, plus the FAQ.
 */
const TRIBUNE_CORRIDORS = "https://www.tribuneindia.com/news/chandigarh/encroachers-block-market-corridors-in-chandigarh-400230";
const CBIC_RULE_138 =
  "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html";

const chd = (size: string) => PRICING.find((p) => p.size === size)?.local ?? "";
const tri = (label: string) => TRICITY_PRICES.find((p) => p.label === label)?.price ?? "";
const words = (range: string) => range.replace(" – ", " to ");

const SHOP = tri("Office shifting");
const ROOM = tri("Room or PG shifting");
const ONE_BHK = chd("1 RK / 1 BHK");
const TWO_BHK = chd("2 BHK");

/* Mohali's published local table (/mohali). */
const MOHALI = { room: "₹1,800 – ₹5,000", oneBhk: "₹4,000 – ₹10,000", twoBhk: "₹7,000 – ₹16,000" };

export const shopShifting: BlogContent = {
  slug: "shifting-shop-showroom-chandigarh-sector-market",
  metaTitle: "Shop Shifting in Chandigarh Sector Market: Night-Move Plan",
  metaDescription:
    "Shop shifting in a Chandigarh sector market overnight: back-lane loading, shelf-coded stock, glass counters and signage, plus room, 1 BHK and 2 BHK costs.",
  h1: "Shop Shifting in a Chandigarh Sector Market: A Night-Move Plan for Shops and Showrooms",
  lead: `Shop shifting in a Chandigarh sector market works best overnight. Close at your usual time, pack stock shelf by shelf, load from the back lane once the market has emptied, and set up racks and counters at the new SCO or booth before morning. Done this way, most shops lose one trading day or none; a Sunday or your market's weekly off day is safest. Trans Cargo's published range for office and shop shifting in the tricity is ${words(SHOP)}, set by stock, fixtures and distance, and confirmed after a free survey.`,
  excerpt:
    "A closing-time-to-opening plan for shop shifting in a Chandigarh sector market: back-lane loading, shelf-coded stock, glass counters, signage and CCTV, the Mohali border, and room, 1 BHK and 2 BHK costs.",
  updated: "2026-11-22T19:35:00+05:30",
  image: {
    src: "/images/quote-mover-boxes.webp",
    alt: "Trans Cargo mover carrying cartons up the ramp into a moving truck",
  },

  sections: [
    {
      id: "plan",
      title: "The night-move plan for shop shifting in a Chandigarh sector market",
      intro: (
        <>
          A shop earns while it is open, so the move happens while it is shut. This is the timetable our{" "}
          <A href="/office-shifting-services">shop and showroom shifting in Chandigarh</A> works to; your market&apos;s
          rules may move the hours.
        </>
      ),
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "A week before: walk both markets",
              text: "Check the back lane, where a truck can stand, the shutter height and any steps. Ask the market association and the SCO owner which hours goods can move.",
            },
            {
              title: "Two days before: count the stock",
              text: "Run down fast-selling lines, pause reorders and take a full count. The count sheet is your delivery checklist and your insurance record.",
            },
            {
              title: "Closing time: last sale",
              text: "Close the register, back up the billing software and take cash, cheque books and the hard disk home.",
            },
            {
              title: "Closing to midnight: pack",
              text: "Stock goes into cartons shelf by shelf, glass is wrapped, and the electrician takes down signage and CCTV.",
            },
            {
              title: "Midnight to 4 am: load and drive",
              text: "Racks and counters load first, stock last so it comes off first. Empty roads make even a Mohali run short.",
            },
            {
              title: "4 am to opening: set up",
              text: "Racks go up to the new layout, every carton goes to its shelf code, and billing and cameras are tested before the shutter opens.",
            },
          ],
        },
      ],
    },
    {
      id: "access",
      title: "Back lanes, parking and corridors: loading rules in Chandigarh sector markets",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Most sector market shops, from SCOs in Sector 17 and 22 to booths in the smaller markets, have a corridor
              in front and a service lane behind. Load from the back. The corridor is for shoppers, and the Municipal
              Corporation challans goods left on it. The Tribune reported{" "}
              <A href={TRIBUNE_CORRIDORS} target="_blank" rel="noopener">
                about 2,500 corridor encroachment challans a month
              </A>
              , so cartons should go from the shop straight into the vehicle.
            </>,
            <>
              Sector 17&apos;s plaza is closed to vehicles, so goods travel by trolley to the nearest parking or back
              road; allow for the longer carry. Chandigarh also keeps heavy trucks off the internal sector roads for
              most of the day. A tempo or mini truck suits most shops; if yours needs a full-size truck, confirm the
              current timings with the traffic police first.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "What to ask before shop shifting in a Chandigarh sector market",
          items: [
            "The hours the market association and building owner allow goods to move.",
            "Where the vehicle can stand at both shops, and for how long.",
            "Whether the new shop has power and lights for night set-up.",
            "Who holds the keys and shutter remotes for both premises that night.",
          ],
        },
      ],
    },
    {
      id: "stock",
      title: "Stock count, shelf labels and glass counters for a showroom relocation in Chandigarh",
      intro:
        "Give every shelf in the new layout a code, such as R3-S2 for rack 3, shelf 2, and write that code on each carton. Stock then goes back where it belongs, not wherever there is space.",
      blocks: [
        {
          kind: "table",
          caption: "Packing plan for shop shifting in Chandigarh",
          head: ["Item", "How it is packed and labelled"],
          rows: [
            ["Shelf stock", "One carton per shelf, marked with the shelf code and the item count."],
            ["Racks and gondolas", "Dismantled, uprights numbered, bolts bagged and taped to the frame."],
            ["Glass counters and showcases", "Glass shelves removed, edges guarded, carried upright and never stacked."],
            ["Signboard and lightbox", "Disconnected by your electrician, wrapped in foam and moved flat."],
            ["CCTV, billing PC and printer", "Wiring photographed, each device boxed with its cables and labelled."],
            ["Mannequins and displays", "Wrapped whole or taken apart, with fittings bagged."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              High-value stock such as jewellery, phones or watches travels with you, not in the truck. If the new
              shop is not ready, extra stock and fixtures can wait in our{" "}
              <A href="/warehousing-services">storage facility in Chandigarh</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "mohali",
      title: "Shop shifting from Chandigarh to Mohali or Panchkula: fewest closed days",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Moving the shop across the border adds paperwork, not packing. Mohali and Zirakpur are in Punjab and
              Panchkula in Haryana, so the business needs{" "}
              <A href={blogHref("shifting-office-chandigarh")}>a fresh GST registration in the new state</A>, along
              with a new shops and establishments registration and, for some trades, a municipal trade licence. Start
              these weeks before the move so the new shop can bill on its first morning.
            </>,
            <>
              Shop stock is business goods. When stock worth over ₹50,000 crosses into Punjab or Haryana, Rule 138 of
              the CGST Rules needs an e-way bill, which your accountant generates;{" "}
              <A href={CBIC_RULE_138} target="_blank" rel="noopener">
                read Rule 138 on the CBIC website
              </A>
              . The longer run means one well-sized vehicle, or two, so everything arrives in one trip. Areas we cover
              are on our page for <A href="/mohali">packers and movers in Mohali</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "homes",
      title: "Packers and movers in Chandigarh for shop owners and staff: room, 1 BHK and 2 BHK costs",
      intro:
        "When a shop moves across town, the owner or staff sometimes move closer too. These are the local rates Trans Cargo publishes for home shifting from Chandigarh, with packing, loading, transport and unloading.",
      blocks: [
        {
          kind: "table",
          caption: "Room, 1 BHK and 2 BHK shifting charges from Chandigarh, 2026",
          head: ["Home size", "Within Chandigarh", "Chandigarh to Mohali", "Chandigarh to Panchkula"],
          rows: [
            ["Single room or PG", ROOM, MOHALI.room, ROOM],
            ["1 BHK flat", ONE_BHK, MOHALI.oneBhk, tri("1 BHK flat")],
            ["2 BHK flat", TWO_BHK, MOHALI.twoBhk, `${tri("2 or 3 BHK flat")}*`],
          ],
          footnote:
            "Indicative prices. *Panchkula's published band covers 2 and 3 BHK homes together. The final figure is confirmed in a written quote after a free survey.",
        },
        {
          kind: "cards",
          items: [
            {
              title: "Room shifting in Chandigarh",
              text: "A bed, a table, a cooler and a few cartons fit a small pickup. A worker's room near the market moves in a couple of hours.",
            },
            {
              title: "1 BHK flat shifting in Chandigarh",
              text: "One mini truck takes a typical 1 BHK, packed, moved and set up the same day. Stairs without a lift add to the price.",
            },
            {
              title: "2 BHK flat shifting in Chandigarh",
              text: "A light 2 BHK fits a mini truck, a full one a bigger vehicle. Full kitchen packing and a society's moving hours decide where it lands in the band.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Book the shop and the home with the same <A href="/">packers and movers in Chandigarh</A> and the dates
              can be planned together, on separate written quotes. To see what pushes a price up or down, read{" "}
              <A href={blogHref("what-does-it-actually-cost")}>how moving charges in Chandigarh are worked out</A>, or{" "}
              <A href="/request-quote">send your shop layout and dates for a free survey</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about shop shifting in a Chandigarh sector market",
  faqs: [
    {
      q: "How much does shop shifting cost in Chandigarh?",
      a: `Trans Cargo's published range for office and shop shifting in the tricity is ${words(SHOP)}. The figure depends on the amount of stock, racks and glass counters, floors, night work and distance, and is fixed in a written quote after a free survey.`,
    },
    {
      q: "Can a shop in Sector 17 or Sector 22 be shifted at night?",
      a: "Yes. Most sector market moves are packed after closing, loaded from the back lane or parking overnight and set up before opening. Confirm the permitted hours with your market association and the building owner at both ends.",
    },
    {
      q: "Where does the truck park when shifting a shop in a Chandigarh sector market?",
      a: "In the service lane behind the SCO or booth, or the nearest market parking, never in the front corridor. Sector 17's plaza is closed to vehicles, so goods are moved by trolley to the parking or back road.",
    },
    {
      q: "Do I need an e-way bill to move shop stock from Chandigarh to Mohali?",
      a: "Yes, if the stock is worth over ₹50,000. Shop stock is business goods, so under Rule 138 of the CGST Rules the business generates an e-way bill before the goods cross into Punjab. The business also needs a Punjab GST registration for the new shop.",
    },
    {
      q: "How much do packers and movers in Chandigarh charge for room, 1 BHK and 2 BHK shifting?",
      a: `Within Chandigarh, room shifting costs about ${words(ROOM)}, a 1 BHK about ${words(ONE_BHK)} and a 2 BHK about ${words(TWO_BHK)}. From Chandigarh to Mohali, a 1 BHK costs about ${words(MOHALI.oneBhk)} and a 2 BHK about ${words(MOHALI.twoBhk)}, depending on volume, floors and lift access.`,
    },
  ],
};
