import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Zirakpur localities, society NOC / gate pass, lift slots, evening parking and traffic: src/content/cities/zirakpur.tsx.
 * - Society move rules in general (notice of 24 to 72 hours, service-lift booking, vehicle number to security,
 *   refundable damage deposit, photographing the lift and common areas, rent agreement stating who pays the
 *   shifting charge): NoBrokerHood guides on move-in/move-out charges (Gurgaon and Bangalore editions, 2026).
 *   No single tricity rulebook exists; each society sets its own, so the post tells readers to get them in writing.
 * - Some gated communities bar goods vehicles after 5 or 6 pm: ThePrint, 27 Mar 2026 (NCR societies).
 * - Maya Garden City, Zirakpur: consumer commission held that the builder could not charge maintenance before
 *   completion and occupation certificates, and that an RWA formed without an OC could not levy it: LiveLaw,
 *   1 Jul 2026 (District Consumer Commission, Ropar, camp court at Mohali, CC/403/2021).
 * - Tenant verification drive at Penta Homes, VIP Road, Zirakpur: three house owners booked under Section 188 IPC,
 *   400+ show-cause notices on tenant verification issued that week: The Tribune, 13 Jun 2022.
 * - Long jam on the Ambala-Chandigarh highway in Zirakpur; Zirakpur-Panchkula bypass still at bidding stage:
 *   The Tribune, 20 Jan 2026.
 * - Business facts (free survey, written quote, beds and wardrobes dismantled and refitted, storage with 24/7
 *   surveillance): the brief / src/lib/site.ts.
 * - Live post (checked 2026-11-13): general "how to choose" advice; names no society and no rules. Intent only.
 *   Its "packes" typo stays in the slug only.
 * - SERP check (US-based search tool), "best packers and movers in Zirakpur" and Zirakpur society shifting rules:
 *   results are mover pages and national guides on society shifting charges (mostly Gurgaon, Bangalore, Mumbai).
 *   None covers Zirakpur's builder-run vs RWA-run societies, tenant verification, or highway timing. This post does.
 */

export const zirakpurSociety: BlogContent = {
  slug: "why-choosing-the-best-packes-and-movers-in-zirakpur-matters",
  metaTitle: "Packers and Movers for Zirakpur Societies: NOC, Lift, Rules",
  metaDescription:
    "Moving into or out of a Zirakpur high-rise: NOC and dues, lift booking, move hours, truck parking, deposits and traffic, and what to ask your mover.",
  h1: "Why your choice of packers and movers matters in a Zirakpur high-rise",
  lead: "In a Zirakpur high-rise, most moving-day delays start in the society: a missing NOC or no-dues letter, a lift nobody booked, a truck with nowhere to stand, or a move that runs past the permitted hours. Every society sets its own rules, so get them in writing from the office first, then hire packers and movers who have worked inside those rules before.",
  excerpt:
    "Moving in or out of a Zirakpur society: the NOC, dues, lift booking, move hours, parking and deposits, and the questions that show whether a mover has done it before.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/household-shifting.webp",
    alt: "Two Trans Cargo movers in navy uniforms carrying packed cartons through an apartment",
  },

  sections: [
    {
      id: "move-out",
      title: "What a Zirakpur society asks for before you move out",
      intro: "Zirakpur's towers along VIP Road, Patiala Road and towards Peer Muchalla each run their own move-out routine. Most ask for some version of this list.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Maintenance and any other society dues cleared up to the current month.",
            "A no-dues letter, move-out NOC or gate pass from the office, without which security may stop the truck.",
            "Written notice of the moving date, often 24 to 72 hours ahead, so security and the lift can be arranged.",
            "A booked service-lift slot, sometimes with a refundable deposit against damage.",
            "The vehicle number and the number of crew, given to the guard desk in advance.",
            "For tenants, some societies also want a note or call from the owner confirming the move.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Who issues these papers depends on who runs the society. In some Zirakpur projects the
              builder&apos;s maintenance office still does. In others a residents&apos; association has taken over.
              The two can disagree over dues: in July 2026 a consumer commission ruled that a builder at Maya Garden
              City in Zirakpur could not collect maintenance before the completion and occupation certificates were
              issued. If your dues are in dispute, raise it with the office a week before the move, so it is settled before the truck reaches the gate. A mover that
              does{" "}
              <A href="/zirakpur">packing and moving for VIP Road and Patiala Road towers</A> will ask you about
              these papers when it quotes.
            </>,
          ],
        },
      ],
    },
    {
      id: "move-in",
      title: "Moving into a Zirakpur society: what the new building needs",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Permission at the new gate",
              text: "Inform the new society office of the date and time, share the truck number, and book the lift there too. Two societies means two sets of rules on the same day.",
            },
            {
              title: "Tenant verification",
              text: "Police in Zirakpur check that landlords have had their tenants verified. In one June 2022 drive at a VIP Road society, three owners were booked and over 400 notices went out that week. If you are renting, ask your landlord to file it before you move in.",
            },
            {
              title: "First move-ins",
              text: "In newly handed-over towers, the service lift, parking and guard desk may still be settling in. Visit once before moving day and ask the office what is working.",
            },
            {
              title: "Possession letter or rent agreement",
              text: "Keep a copy with you on the day. Guards at a new society often ask who you are before letting a loaded truck in.",
            },
          ],
        },
      ],
    },
    {
      id: "lift",
      title: "Lift booking, padding and damage deposits",
      intro: "The lift sets the pace of a high-rise move. It is also where most society complaints about movers begin.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Measure the lift",
              text: "Note the door width, the depth and the height of the car. Compare them with your largest wardrobe, sofa, bed frame and fridge. Anything that will not fit is dismantled inside the flat or carried by the stairs.",
            },
            {
              title: "Book the right slot",
              text: "Ask for the service lift and a morning slot at both buildings. A shared lift slows the team and annoys neighbours.",
            },
            {
              title: "Protect the car and the lobby",
              text: "Ask your mover how they cover the lift walls and floor and the lobby corners. A society that sees padding goes up is less likely to dispute a deposit.",
            },
            {
              title: "Photograph before and after",
              text: "Take dated photos of the lift, lobby and corridor before loading starts and after the last carton leaves. They settle most arguments over the deposit.",
            },
          ],
        },
      ],
    },
    {
      id: "hours-traffic",
      title: "Move hours, truck parking and Zirakpur traffic",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Many gated societies allow goods movement only in daytime hours, and some bar goods vehicles after 5 or
              6 pm. Ask your office for its exact window and plan the day backwards from it. A 2 BHK on a high floor
              can take most of a morning to pack and load, so a start at 3 pm rarely finishes inside the rules.
            </>,
            <>
              Ask security where the truck may stand and for how long. In the evening the service lanes outside
              Zirakpur towers fill with parked cars, and a truck sent to wait on the main road means goods carried a
              long way by hand. Then there is the highway. The Ambala-Chandigarh road through Zirakpur still jams at
              peak hours, and the bypass planned to take through traffic away was at the bidding stage in January
              2026. Loading early lets the truck clear the Zirakpur lights before the office rush.
            </>,
          ],
        },
      ],
    },
    {
      id: "mover",
      title: "What society experience looks like in a mover",
      intro: "A mover who has worked in Zirakpur societies asks about the paperwork before you mention it. Put these questions to each one on your shortlist.",
      blocks: [
        {
          kind: "table",
          caption: "Questions that show whether a mover knows Zirakpur societies",
          head: ["Ask the mover", "A good answer", "A warning sign"],
          rows: [
            ["What do you need from my society?", "Lists NOC, lift slot, move hours and parking", "Says the society is your problem"],
            ["What if the wardrobe does not fit the lift?", "Dismantles inside and refits at the new flat", "Will see on the day"],
            ["How do you protect the lift?", "Describes covering walls, floor and corners", "Has never been asked"],
            ["When will you start?", "Early, inside the society window, ahead of traffic", "Whenever the truck is free"],
            ["What if my new flat is not ready?", "Offers storage and a later delivery", "No plan for a delay"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Society experience also shows in the quote. A mover who knows the lift is small prices the dismantling
              upfront, so it does not appear as an extra on the day. For how floors, lifts and routes change the
              figure, see{" "}
              <A href={blogHref("packers-and-movers-price-in-zirakpur")}>
                Zirakpur moving rates by floor, lift and route
              </A>
              . If a lift or a wall does get damaged, our guide on{" "}
              <A href={blogHref("how-to-file-a-claim")}>making a claim if furniture or the lift is damaged</A>{" "}
              explains what to record and when.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving in a Zirakpur society",
  faqs: [
    {
      q: "Do I need an NOC to move out of a Zirakpur society?",
      a: "Most Zirakpur societies ask for a no-dues letter, move-out NOC or gate pass before goods leave, and security may stop the truck without it. Clear maintenance and other dues first, then ask the office for the paper a day or two before moving. The exact rules differ by society.",
    },
    {
      q: "What hours can I shift goods in a Zirakpur high-rise?",
      a: "Each society sets its own window, and many allow goods movement only in daytime hours. Some gated communities bar goods vehicles after 5 or 6 pm. Ask your society office for its timings in writing, and plan loading so the truck is filled and away well before the cut-off.",
    },
    {
      q: "Do Zirakpur societies charge a deposit for using the lift?",
      a: "Some do. A refundable deposit against damage to the lift or common areas is common in gated societies, and some also charge a fixed shifting fee. Photograph the lift and lobby before and after the move, and check your rent agreement for who pays any society charge.",
    },
    {
      q: "What if my furniture does not fit in the society lift?",
      a: "Measure the lift door and car against your largest pieces before moving day. Wardrobes, beds and some sofas can be dismantled inside the flat and refitted at the new home. Pieces that cannot be taken apart are carried down the stairs, which needs more people and time.",
    },
    {
      q: "Why does mover experience matter for a Zirakpur society move?",
      a: "Most delays in a society move come from paperwork, lift slots, parking and move hours. Packing is rarely the hold-up. A mover who has worked in Zirakpur towers asks about these when quoting, prices dismantling upfront and starts early enough to finish inside the society's window and ahead of highway traffic.",
    },
  ],
};
