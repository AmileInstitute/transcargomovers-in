import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "@/content/types";
import { blogHref } from "@/lib/blog";
import { CITIES } from "@/lib/cities";
import { HEAD_OFFICE, SITE, officeAddress } from "@/lib/site";

/**
 * Content of /about-us: metadata, headline, sections and FAQs. The page file
 * (src/app/about-us/page.tsx) lays it out; /llms-full.txt reads the same data.
 */

export const PATH = "/about-us";

export const TITLE = "About Trans Cargo Packers and Movers Chandigarh | Since 2018";

export const DESCRIPTION =
  "Trans Cargo is a Chandigarh moving company founded in 2018, with a head office in Manimajra and local offices in Zirakpur, Kharar, Patiala and Firozpur.";

export const CRUMBS = [{ name: "About us", path: PATH }];

export const branchTowns = ["Dhakoli (Zirakpur)", "Kharar", "Patiala", "Firozpur"];

export const SECTIONS: Section[] = [
  {
    id: "story",
    nav: "Who we are",
    title: "A Chandigarh moving company, started in 2018",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            Trans Cargo Packers and Movers began in Chandigarh in {SITE.foundingYear}. Since then the work has stayed
            the same: pack a family&apos;s things or an office&apos;s equipment, carry it down the stairs, drive it
            to the new address and set it up again, without losing or breaking anything on the way.
          </>,
          <>
            Most of our moves are still local, from one sector of Chandigarh to another or across to{" "}
            <A href="/mohali">Mohali</A>, <A href="/panchkula">Panchkula</A> and <A href="/zirakpur">Zirakpur</A>. The
            rest go to the hill towns of Himachal, to Punjab and Haryana, and to cities across India such as Delhi,
            Mumbai and Bengaluru.
          </>,
          <>
            As the work grew, we opened local offices in {branchTowns.slice(0, -1).join(", ")} and{" "}
            {branchTowns[branchTowns.length - 1]}. The head office is in Manimajra, at {officeAddress(HEAD_OFFICE)}.
            Every office is listed with its address, phone number and map on{" "}
            <A href="/branches">our branches page</A>.
          </>,
        ],
      },
    ],
  },
  {
    id: "what-we-do",
    nav: "What we move",
    title: "What we move",
    intro: "Seven services, booked one at a time or together on a single quote.",
    blocks: [
      {
        kind: "cards",
        items: [
          {
            title: "Homes",
            text: (
              <>
                From a one-room flat to a four-bedroom house, with{" "}
                <A href="/household-shifting-services">room-by-room packing and unpacking</A>.
              </>
            ),
          },
          {
            title: "Offices and shops",
            text: (
              <>
                Desks, computers, files and stock, moved so that{" "}
                <A href="/office-shifting-services">your team loses as few working hours as possible</A>.
              </>
            ),
          },
          {
            title: "Cars and bikes",
            text: (
              <>
                Loaded onto carriers, not driven:{" "}
                <A href="/car-transportation-services">cars on open or enclosed carriers</A> and{" "}
                <A href="/bike-transportation-services">bikes packed in foam and wrap</A>.
              </>
            ),
          },
          {
            title: "Storage and pets",
            text: (
              <>
                <A href="/warehousing-services">Short or long-term storage</A> when the new home is not ready, and{" "}
                <A href="/pet-moving-services">dogs and cats moved in their own car</A>.
              </>
            ),
          },
        ],
      },
    ],
  },
  {
    id: "how-we-work",
    nav: "How we work",
    title: "How we work",
    blocks: [
      {
        kind: "checklist",
        items: [
          "We see what is moving before we price it, with a survey at your home or office.",
          "The quote is in writing, with what is included, before any work starts.",
          "Trained packers use cartons, bubble wrap, foam and corrugated sheets matched to each item.",
          "Transit insurance is available for the journey.",
          "Vehicles are GPS-enabled, and you can call or WhatsApp us at any hour for an update.",
          "At the new address we unload, unpack and place furniture where you want it.",
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Each stage is explained on <A href="/working-process">our step-by-step shifting process</A> page. If you
            are comparing movers, <A href="/why-choose-us">the questions to ask any packer before booking</A> are a
            good place to start, along with{" "}
            <A href={blogHref("top-10-things-to-do-before-hiring")}>our checklist for hiring packers in Chandigarh</A>.
          </>,
        ],
      },
    ],
  },
  {
    id: "contact",
    nav: "Reach us",
    title: "Talking to us",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            The phone and WhatsApp number, {SITE.phone.display}, is answered 24 hours a day. You can also email{" "}
            {SITE.email} or come to the head office in Manimajra. All the ways to reach us are on{" "}
            <A href="/contact">the contact page</A>, and the fastest way to a price is to{" "}
            <A href="/request-quote">send your moving details for a free quote</A>.
          </>,
        ],
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "When was Trans Cargo Packers and Movers founded?",
    a: `Trans Cargo Packers and Movers was founded in Chandigarh in ${SITE.foundingYear}. Since then the team has completed more than 2,500 moves, most of them inside the Chandigarh tricity, with the rest going to Himachal Pradesh, Punjab, Haryana and cities across India.`,
  },
  {
    q: "Where is the Trans Cargo office in Chandigarh?",
    a: `The head office is at ${officeAddress(HEAD_OFFICE)}. There are also local offices in Dhakoli (Zirakpur), Kharar, Patiala and Firozpur. Call ${SITE.phone.display} before visiting so the right person is there to meet you.`,
  },
  {
    q: "How big is the Trans Cargo team?",
    a: "More than 50 people work on our moves, including packers, loaders, drivers and supervisors. The size of the crew sent to your home depends on the size of the move, and it is planned when your quote is prepared.",
  },
  {
    q: "Which areas does Trans Cargo serve?",
    a: `Every sector of Chandigarh and ${CITIES.length} towns around it, from Mohali, Panchkula and Zirakpur to Shimla, Manali, Patiala and Ambala Cantt. We also move households and offices from Chandigarh to more than 100 cities across India.`,
  },
];

/** The page's H1 and the answer-first lead under it. */
export const H1 = "About Trans Cargo Packers and Movers";

export const LEAD = `We are a Chandigarh moving company, started in ${SITE.foundingYear}, with our head office in Manimajra. A team of more than 50 packers, drivers and supervisors moves homes, offices, vehicles and pets across the tricity, Himachal, Punjab and Haryana.`;
