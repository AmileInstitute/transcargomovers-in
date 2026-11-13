import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import InfoPage from "@/components/page/InfoPage";
import type { Section } from "@/content/types";
import { BRANCHES } from "@/lib/branches";
import { blogHref } from "@/lib/blog";
import { serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICES, SITE } from "@/lib/site";

const PATH = "/why-choose-us";
const TITLE = "Why Choose Trans Cargo Packers and Movers in Chandigarh";
const DESCRIPTION =
  "Free survey, written quote, trained packers, transit insurance, local offices and 24/7 support: the questions to ask any mover, and how we answer them.";
const CRUMBS = [{ name: "Why choose us", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const SECTIONS: Section[] = [
  {
    id: "reasons",
    nav: "Reasons",
    title: "What you get when you move with us",
    blocks: [
      {
        kind: "cards",
        items: [
          {
            title: "A price you can hold us to",
            text: "We see the goods before we price them, then send the quote in writing with what it includes. The survey and the quote are free.",
          },
          {
            title: "Packing done by trained hands",
            text: (
              <>
                Our packers match the material to the item: foam and bubble wrap for glass and screens, corrugated sheets
                for furniture edges, sturdy cartons for crockery.{" "}
                <A href="/packing-moving-services">See how each item is packed</A>.
              </>
            ),
          },
          {
            title: "Insured on the road",
            text: "Transit insurance is available for your goods from loading to delivery, on local and long-distance moves.",
          },
          {
            title: "Offices close to you",
            text: (
              <>
                A head office in Manimajra and local branches in Zirakpur, Kharar, Patiala and Firozpur, each with an
                address you can visit. <A href="/branches">Find your nearest office</A>.
              </>
            ),
          },
          {
            title: "One booking for everything",
            text: "House, office, car, bike, storage and pets can all go on one quote, planned around the same moving day.",
          },
          {
            title: "Someone answers the phone",
            text: `${SITE.phone.display} is answered 24 hours a day, and our vehicles are GPS-enabled, so you can ask where your goods are at any time.`,
          },
        ],
      },
    ],
  },
  {
    id: "questions",
    nav: "Questions to ask",
    title: "Questions to ask any mover, and our answers",
    intro:
      "Use these with every company you are comparing, including us. A good mover answers each one without hesitating.",
    blocks: [
      {
        kind: "table",
        caption: "What to ask before you book a packer and mover",
        head: ["Question", "Why it matters", "Trans Cargo's answer"],
        rows: [
          [
            "Will you see my goods before quoting?",
            "A price given without seeing the goods often goes up on moving day.",
            "Yes. The survey is free, at your home or office.",
          ],
          [
            "Is the quote in writing?",
            "A verbal price cannot be checked later.",
            "Yes, with what is included and what is extra.",
          ],
          [
            "Is transit insurance available?",
            "Without it, damage on the road is hard to recover.",
            "Yes, for local and long-distance moves.",
          ],
          [
            "Is there an office I can visit?",
            "Fake movers often have only a phone number.",
            `Yes, ${BRANCHES.length + 1} offices, each listed on Google Maps.`,
          ],
          [
            "Can my car or bike go on the same booking?",
            "Using two companies means two schedules and two points of contact.",
            "Yes, on car carriers and with bikes fully packed.",
          ],
          [
            "Who do I call while the truck is on the road?",
            "Long moves can take days, and you need a number that answers.",
            `${SITE.phone.display}, 24 hours a day.`,
          ],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Other checks are worth doing too, from reading reviews properly to comparing quotes line by line. They are
            covered in <A href={blogHref("top-10-things-to-do-before-hiring")}>what to check before hiring packers in Chandigarh</A>{" "}
            and in <A href="/testimonial">how to read a mover&apos;s reviews</A>.
          </>,
        ],
      },
    ],
  },
  {
    id: "wont",
    nav: "What we won't do",
    title: "What we will not do",
    intro: "Some requests we turn down, because saying yes would put your goods, your family or our crew at risk.",
    blocks: [
      {
        kind: "checklist",
        items: [
          "Load LPG cylinders, fuel, paint or other flammable items into the truck.",
          "Put a pet in the back of the goods truck, even for a short local move.",
          <>
            Drive your car to another city instead of carrying it on a carrier. Read about{" "}
            <A href="/car-transportation-services">moving your car without adding kilometres</A>.
          </>,
          "Give a final price for a full house without knowing what is in it.",
        ],
      },
    ],
  },
  {
    id: "process",
    nav: "How it works",
    title: "How a move with us runs",
    blocks: [
      {
        kind: "text",
        body: [
          <>
            Every move follows the same order: enquiry, survey, written quote, packing, loading, transport, delivery and
            unpacking. The steps, and what you need to do at each one, are laid out in{" "}
            <A href="/working-process">our shifting process from survey to unpacking</A>. When you are ready, you can{" "}
            <A href="/request-quote">book a free survey and quote</A>.
          </>,
        ],
      },
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    q: "How do I know Trans Cargo is a genuine company?",
    a: `Check that the phone number on your quote is ${SITE.phone.display} or one of the branch numbers listed on our branches page, and that the office address matches our Google Maps listings. You are welcome to visit the head office in Manimajra before you book.`,
  },
  {
    q: "Are your packers trained?",
    a: "Yes. Our packers are trained to wrap and box each kind of item with the right material, from glassware and TVs to beds and wardrobes that need dismantling, and to label every carton by room so unpacking is quick.",
  },
  {
    q: "Is Trans Cargo cheaper than other movers?",
    a: "Not always, and the lowest quote is not always the cheapest move. Compare written quotes for the same list of goods, the same packing and the same insurance, and ask each mover what could change the price on moving day.",
  },
];

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

export default function WhyChooseUsPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1="Why families and offices choose Trans Cargo"
      lead="Since 2018 we have moved more than 2,500 homes and offices from Chandigarh. People pick us for a written price after a free survey, careful packing, insured transport and a phone that is answered at any hour."
      image={{
        src: "/images/quote-mover-boxes.webp",
        alt: "Trans Cargo mover carrying cartons up the ramp into a moving truck",
      }}
      points={["Free survey", "Written quote", "Transit insurance", "24/7 support"]}
      nav={[...SECTIONS.map((s) => ({ id: s.id, nav: s.nav })), { id: "faq", nav: "FAQs" }]}
      sections={SECTIONS}
      links={{
        title: "Our moving services",
        groups: [{ title: "Book a service", links: SERVICES.map((s) => serviceLink(s, PATH)) }],
      }}
      faqTitle="Questions about choosing us"
      faqs={FAQS}
    />
  );
}
