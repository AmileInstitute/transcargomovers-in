import { A } from "@/components/page/Blocks";
import InfoPage from "@/components/page/InfoPage";
import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "@/content/types";
import { BRANCHES } from "@/lib/branches";
import { blogHref } from "@/lib/blog";
import { CITIES } from "@/lib/cities";
import { serviceLink } from "@/lib/links";
import { REF, breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { HEAD_OFFICE, SERVICES, SITE, STATS, officeAddress } from "@/lib/site";

const PATH = "/about-us";
const TITLE = "About Trans Cargo Packers and Movers Chandigarh | Since 2018";
const DESCRIPTION =
  "Trans Cargo is a Chandigarh moving company founded in 2018, with a head office in Manimajra and local offices in Zirakpur, Kharar, Patiala and Firozpur.";
const CRUMBS = [{ name: "About us", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const branchTowns = ["Dhakoli (Zirakpur)", "Kharar", "Patiala", "Firozpur"];

const SECTIONS: Section[] = [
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

const FAQS: FaqItem[] = [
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

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, type: "AboutPage", extra: { mainEntity: REF.org } }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

function Numbers() {
  return (
    <section aria-label="Trans Cargo in numbers" className="bg-white pb-9 sm:pb-16 lg:pb-24">
      <div className="container-x">
        <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {[...STATS.slice(0, 1), ...STATS.slice(2), { value: String(SITE.foundingYear), label: "Founded in Chandigarh" }].map((s) => (
            <li key={s.label} className="rounded-2xl bg-mist p-4 sm:rounded-[var(--radius-card)] sm:p-7">
              <p className="display text-[1.6rem] leading-none text-ink sm:text-[2.4rem]">{s.value}</p>
              <p className="mt-2 text-[0.78rem] text-muted sm:mt-3 sm:text-[0.9rem]">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1="About Trans Cargo Packers and Movers"
      lead={`We are a Chandigarh moving company, started in ${SITE.foundingYear}, with our head office in Manimajra. A team of more than 50 packers, drivers and supervisors moves homes, offices, vehicles and pets across the tricity, Himachal, Punjab and Haryana.`}
      image={{
        src: "/images/team.webp",
        alt: "The Trans Cargo moving crew in navy uniforms standing in front of their moving truck in Chandigarh",
      }}
      points={[`Founded ${SITE.foundingYear}`, "Head office in Manimajra", `${BRANCHES.length} local offices`]}
      top={<Numbers />}
      topCount={1}
      nav={[...SECTIONS.map((s) => ({ id: s.id, nav: s.nav })), { id: "faq", nav: "FAQs" }]}
      sections={SECTIONS}
      links={{
        title: "Our services",
        intro: "Every service is available from our head office and from each local office.",
        groups: [
          { title: "Book a service", links: SERVICES.map((s) => serviceLink(s, PATH)) },
          {
            title: "More about Trans Cargo",
            links: [
              { href: "/why-choose-us", text: "what to ask any mover, and our answers" },
              { href: "/working-process", text: "how a move with us runs, from survey to unpacking" },
              { href: "/testimonial", text: "what our customers say" },
              { href: "/branches", text: "addresses of all our offices" },
            ],
          },
        ],
      }}
      faqTitle="Questions about Trans Cargo"
      faqs={FAQS}
    />
  );
}
