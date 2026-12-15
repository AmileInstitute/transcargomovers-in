import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (last checked 2026-12-10):
 * - HP Toll Policy 2026-27, Department of State Taxes & Excise, notification No.7-2/2026-EXN-Toll-4016-4048 dated
 *   16-02-2026, period 01-04-2026 to 31-03-2027 (hptax.gov.in PDF, read in the browser):
 *   Schedule I, rate per day or part thereof: goods vehicle up to 7,500 kg GVW Rs 170; light goods vehicle over 7,500
 *   and under 12,000 kg GVW Rs 320; truck up to two axles, 12,000 to 20,000 kg GVW Rs 570; three-axle commercial
 *   vehicle up to 25,000 kg GVW Rs 600; HCM / earth movers / multi-axle (four to six axles, 25,000 to 60,000 kg) Rs 800;
 *   oversized (seven or more axles, over 60,000 kg) Rs 900. Passenger vehicle up to 12+1 seats Rs 130 in this PDF.
 *   Schedule II: HP-registered private light motor vehicles and two-wheelers exempt.
 *   Schedule III: 55 barriers, incl. Parwanoo (Solan), Baddi / Dherowal / Barotiwala (BBN), Kala Amb / Behral /
 *   Govindghat (Sirmour), Garamaura (Bilaspur), Kandwal (Nurpur), Mehatpur / Gagret (Una), Tunuhatti (Chamba).
 * - Revision of 31 Mar 2026: passenger rate cut to Rs 100 a day; exemption widened to all HP-registered light vehicles,
 *   private and commercial incl. taxis; goods rates not changed (Construction World, 7 Apr 2026; ANI 31 Mar 2026;
 *   The Tribune, 2 Apr 2026, whose class summary does not match Schedule I, so Schedule I is used here).
 * - Toll paid only at the first barrier of entry, none on exit, receipt valid 24 hours across the state:
 *   Business Today, 20 Feb 2026, citing the notification.
 * - Manali green tax (Kullu DC, rohtangpermits.hp.gov.in): vehicles not registered in HP; bike Rs 100, LMV Rs 200,
 *   passenger vehicle Rs 300, goods vehicle Rs 500; valid 7 days; apply up to 9 days ahead; printout compulsory.
 *   Same figure as on /manali.
 * - Typical GVW of household trucks (pickup, 14-ft, 17 to 19-ft, 22 to 24-ft) is our fleet reading, written as
 *   "usually" with the RC as the deciding document.
 * - SERP check, Google India (gl=in), 16 Nov 2026, "himachal entry tax for household goods shifting truck": HP toll
 *   PDF, Suzu Travels (tourist cars), Hindustan Times (Apr 2026), social posts, BankBazaar; Google flags
 *   "Missing: shifting". No result explains the tax for a house move, by truck size and route.
 * - Length: about 800 words of article on request, plus the FAQ.
 */
const HP_TOLL_POLICY = "https://www.hptax.gov.in/public/setpdf/Toll%20Policy%202026_27.pdf";
const MANALI_GREEN_TAX = "https://rohtangpermits.hp.gov.in/ManaliEntry/InformatoryScreen";

export const himachalEntryTax: BlogContent = {
  slug: "himachal-entry-tax-house-shifting-truck",
  metaTitle: "Himachal Entry Tax on a House-Shifting Truck (2026-27)",
  metaDescription:
    "Himachal entry tax for a household shifting truck in 2026-27: ₹170 to ₹600 a day by truck size, which barrier on each Chandigarh route, Manali green tax, who pays.",
  h1: "Himachal Entry Tax on a House-Shifting Truck: Who Pays and How Much (2026-27)",
  lead: "A moving truck registered outside Himachal pays the state's entry toll once, at the first barrier it crosses: ₹170 a day for a pickup or 14-ft truck up to 7,500 kg, ₹320 for a light goods truck up to 12,000 kg, ₹570 for a two-axle truck and ₹600 for a three-axle one (Toll Policy 2026-27). Moves to Manali add a ₹500 green tax for the goods vehicle. The mover pays at the barrier, and an honest hill quote shows it as its own line.",
  excerpt:
    "Why a hill moving quote has an entry-tax line: 2026-27 rates by truck size, the barrier on each route from Chandigarh, Manali's green tax, and how your own car is charged.",
  updated: "2026-12-10T12:00:00+05:30",
  image: {
    src: "/images/truck-highway.webp",
    alt: "A closed household shifting truck on a hill highway heading into Himachal Pradesh",
  },

  sections: [
    {
      id: "rates",
      title: "Himachal entry tax by truck size, 2026-27 (last checked 10 December 2026)",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Himachal collects a toll under the HP Tolls Act, 1975 on vehicles entering the state. For a{" "}
              <A href="/household-shifting-services">household shifting service with packing, transport and unloading</A>
              , the amount depends on one number on the truck&apos;s registration certificate: its gross vehicle weight
              (GVW). Length and the size of your home do not decide it.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Entry toll per day for goods vehicles, Toll Policy 2026-27, Schedule I",
          head: ["Class (GVW on the RC)", "Toll per day", "Household truck it usually covers"],
          rows: [
            ["Goods vehicle up to 7,500 kg", "₹170", "Tata Ace, Bolero pickup, 14-ft truck: room or 1 BHK"],
            ["Light goods, 7,500 to 12,000 kg", "₹320", "17-ft to 19-ft truck: 2 BHK"],
            ["Truck up to two axles, 12,000 to 20,000 kg", "₹570", "22-ft to 24-ft container: 3 BHK and larger"],
            ["Three-axle vehicle, up to 25,000 kg", "₹600", "Large containers, shared part-loads"],
            ["Four to six axles / seven or more", "₹800 / ₹900", "Not used for house moves"],
          ],
          footnote:
            "Rates from 1 April 2026 to 31 March 2027. The 31 March 2026 revision cut only the passenger rate. Check the GVW on your truck's RC, not its length.",
        },
        {
          kind: "note",
          title: "Paid once, at the first barrier",
          body: (
            <>
              Under the{" "}
              <A href={HP_TOLL_POLICY} target="_blank" rel="noopener">
                HP Toll Policy 2026-27
              </A>
              , the toll is collected at the first barrier of entry and nothing is charged on the way out. The receipt
              is valid for 24 hours across the state, so a one-way delivery pays once.
            </>
          ),
        },
      ],
    },
    {
      id: "barriers",
      title: "Which barrier your truck crosses from Chandigarh",
      intro: "The policy lists 55 barriers. A truck from the tricity meets one of these, depending on where your new home is.",
      blocks: [
        {
          kind: "table",
          caption: "Entry barriers on the main routes from Chandigarh, Mohali and Panchkula",
          head: ["Going to", "Route", "Entry barrier"],
          rows: [
            ["Shimla, Solan, Kasauli", "Pinjore, NH-5", "Parwanoo"],
            ["Baddi, Nalagarh", "Pinjore, NH-105", "Baddi (also Barotiwala, Dherowal)"],
            ["Bilaspur, Mandi, Kullu, Manali", "Ropar, Kiratpur–Manali highway", "Garamaura"],
            ["Una, Hamirpur, Kangra, Dharamshala", "Ropar, Nangal", "Mehatpur (or Gagret)"],
            ["Nurpur and Kangra via Pathankot", "Pathankot", "Kandwal"],
            ["Nahan, Paonta Sahib", "Panchkula, Naraingarh", "Kala Amb (or Govindghat)"],
          ],
          footnote: "Barrier names from Schedule III of the Toll Policy 2026-27. Last checked 10 December 2026.",
        },
      ],
    },
    {
      id: "manali-green-tax",
      title: "Manali's green tax for a goods vehicle",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "₹500 for the moving truck",
              text: (
                <>
                  A goods vehicle not registered in Himachal pays ₹500 at the Manali barrier, on top of the state entry
                  toll. It is a separate levy run by the Kullu district administration.
                </>
              ),
            },
            {
              title: "Paid online, valid seven days",
              text: (
                <>
                  The permit is applied for on the{" "}
                  <A href={MANALI_GREEN_TAX} target="_blank" rel="noopener">
                    Manali entry portal
                  </A>{" "}
                  up to nine days ahead, and the printed slip is shown at the barrier. Our page on{" "}
                  <A href="/manali">house moves into Model Town, Old Manali and Vashisht</A> covers the rest of that
                  road.
                </>
              ),
            },
          ],
        },
      ],
    },
    {
      id: "truck-vs-car",
      title: "Household truck vs your own car",
      intro: "If you drive up behind the truck, your car is taxed on its own, at different rates.",
      blocks: [
        {
          kind: "table",
          caption: "Who pays what at a Himachal barrier, 2026-27",
          head: ["Vehicle", "State entry toll", "Manali green tax"],
          rows: [
            ["Moving truck, outside-state number", "₹170 to ₹600 a day, by GVW", "₹500"],
            ["Your car, outside-state number", "₹100 a day", "₹200"],
            ["Your car, HP number", "Exempt", "Exempt"],
            ["Your car on a car carrier", "Not charged; the carrier pays by its GVW", "Carrier pays as a goods vehicle"],
          ],
          footnote:
            "Once you move for good, re-registering the car in Himachal ends the daily charge. HP-registered light vehicles, private and commercial, are exempt since the 31 March 2026 revision.",
        },
      ],
    },
    {
      id: "in-the-quote",
      title: "Why the entry tax appears in your hill moving quote",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              The driver pays at the barrier, so the mover recovers it from you. It shows up as a separate line
              because it changes with the truck and the destination: a 1 BHK move to{" "}
              <A href="/shimla">Shimla, through Parwanoo</A> in a pickup pays ₹170, while a 3 BHK to Manali in a
              two-axle container pays ₹570 plus ₹500. A local move that stays on the Haryana side, such as{" "}
              <A href="/pinjore">shifting from Chandigarh to Pinjore</A> or Kalka, pays no Himachal toll at all.
            </>,
            <>
              When you{" "}
              <A href="/">hire Chandigarh packers and movers</A> for a hill move, the written quote should name the
              truck, the barrier and the amount. A line reading only &quot;tolls and taxes, extra&quot; is open-ended.
              For timing around apple trucks and snow, see{" "}
              <A href={blogHref("best-time-to-move-to-kullu-manali")}>the best months to move to Kullu or Manali</A>, or
              read our{" "}
              <A href={blogHref("chandigarh-se-shimla-manali")}>
                complete Chandigarh to Shimla and Manali moving guide
              </A>{" "}
              for 1 BHK and 2 BHK shifting costs and packing prep.
            </>,
          ],
        },
        {
          kind: "checklist",
          title: "Before the truck leaves Chandigarh",
          items: [
            "Ask for the truck's GVW and check that the entry-tax amount matches the class.",
            "For Manali, make sure the ₹500 green-tax slip is printed before departure.",
            "Keep your packing list and self-declaration with the driver for barrier checks.",
            "If your car follows, budget ₹100 a day, plus ₹200 at Manali.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Used household goods need no e-way bill. The papers a barrier may ask for are listed in{" "}
              <A href={blogHref("e-way-bill-household")}>our guide to household shifting papers</A>.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Himachal entry tax on a shifting truck: FAQs",
  faqs: [
    {
      q: "How much entry tax does a house-shifting truck pay in Himachal in 2026-27?",
      a: "It depends on the truck's gross vehicle weight: ₹170 a day up to 7,500 kg, ₹320 up to 12,000 kg, ₹570 for a two-axle truck up to 20,000 kg and ₹600 for a three-axle vehicle up to 25,000 kg, under the HP Toll Policy 2026-27.",
    },
    {
      q: "Is the Himachal entry tax included in a packers and movers quote?",
      a: "It should be. The driver pays it at the barrier, so the mover passes it on. A clear quote names the truck, the barrier and the amount instead of a blank line for tolls and taxes.",
    },
    {
      q: "Does the truck pay again on the way out of Himachal?",
      a: "No. The toll is collected at the first barrier of entry, nothing is charged on exit, and the receipt is valid for 24 hours across the state.",
    },
    {
      q: "Which barrier does a truck from Chandigarh cross?",
      a: "Parwanoo for Shimla and Solan, Baddi for Baddi and Nalagarh, Garamaura for Bilaspur, Mandi, Kullu and Manali, Mehatpur for Una, Hamirpur and Kangra, and Kala Amb for Nahan.",
    },
    {
      q: "What is the Manali green tax for a goods vehicle?",
      a: "₹500 for a goods vehicle not registered in Himachal, paid online on the Manali entry portal, valid for seven days, with the printed slip shown at the barrier. It is on top of the state entry toll.",
    },
  ],
};
