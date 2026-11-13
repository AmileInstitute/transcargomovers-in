import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import InfoPage from "@/components/page/InfoPage";
import type { Section } from "@/content/types";
import { blogHref } from "@/lib/blog";
import { serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICES, SITE } from "@/lib/site";

const PATH = "/working-process";
const TITLE = "Our Shifting Process, Step by Step | Trans Cargo Chandigarh";
const DESCRIPTION =
  "How a move with Trans Cargo works: enquiry, free survey, written quote, packing, loading, transport, delivery and unpacking, and what you do at each step.";
const CRUMBS = [{ name: "Working process", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const SECTIONS: Section[] = [
  {
    id: "steps",
    nav: "The steps",
    title: "The eight steps of a move",
    intro: "Every move follows this order, from a single room in Chandigarh to a full house going to another state.",
    blocks: [
      {
        kind: "steps",
        items: [
          {
            title: "Enquiry",
            text: (
              <>
                You call, WhatsApp or <A href="/request-quote">send the quote form</A> with both addresses, the size of
                the move and a date. We call back to understand what you need.
              </>
            ),
          },
          {
            title: "Free survey",
            text: "We see the goods at your home or office: the furniture, the fragile items, the floors and how close a truck can park. This is what makes the price reliable.",
          },
          {
            title: "Written quote",
            text: "You receive the price in writing, with what it covers: packing material, labour, transport, unloading, unpacking and any add-ons such as vehicle transport or storage.",
          },
          {
            title: "Booking and planning",
            text: "Once you confirm, we fix the date and assign the crew, the vehicle and the packing material for your move, so nothing is arranged in a hurry on the day.",
          },
          {
            title: "Packing and labelling",
            text: "The packers work room by room. Fragile items are wrapped one by one, furniture is dismantled where needed with its screws bagged, and each carton is labelled with its room and contents.",
          },
          {
            title: "Loading",
            text: "Heavy furniture goes in first and against the walls of the truck, cartons are stacked by weight, and everything is tied down so the load cannot shift when the truck brakes.",
          },
          {
            title: "Transport and updates",
            text: `The goods travel in a GPS-enabled vehicle. On long moves you can call or WhatsApp ${SITE.phone.display} at any hour to ask where they are.`,
          },
          {
            title: "Delivery and unpacking",
            text: "At the new address the team unloads, reassembles furniture, unpacks, places things where you want them and takes away the packing waste. Check everything with the team before you sign the delivery receipt.",
          },
        ],
      },
    ],
  },
  {
    id: "timing",
    nav: "Timing",
    title: "How long each part takes",
    blocks: [
      {
        kind: "table",
        caption: "Typical timing for a local move and a long-distance move",
        head: ["Stage", "Local move in the tricity", "Long-distance or interstate move"],
        rows: [
          ["Book ahead by", "3 to 7 days", "About 2 weeks"],
          ["Packing and loading", "On the moving day", "Planned with you in the quote, based on the size of the house"],
          ["Delivery", "Normally the same day", "The date given in your quote, based on distance and road conditions"],
        ],
        footnote: "Same-day shifting is possible when a crew and vehicle are free. Call early in the morning to check.",
      },
    ],
  },
  {
    id: "your-part",
    nav: "Your part",
    title: "What you do at each stage",
    intro: "A move goes faster when a few things are ready before the crew arrives.",
    blocks: [
      {
        kind: "checklist",
        title: "Before moving day",
        items: [
          "Sort out what you are not taking. Fewer goods means a smaller truck and a lower bill.",
          "Tell the society office or landlord at both addresses, and book the lift if needed.",
          "Use up or give away LPG, fuel and paint. They cannot go in the truck.",
          "Defrost the fridge and drain the washing machine the day before.",
        ],
      },
      {
        kind: "checklist",
        title: "On the day",
        items: [
          "Keep cash, jewellery, documents and medicines in your own bag.",
          "Stay until the truck is loaded, and check that no room or cupboard is left behind.",
          "Keep children and pets in one quiet room, away from the open doors.",
        ],
      },
      {
        kind: "checklist",
        title: "At delivery",
        items: [
          "Tell the team which room each carton and piece of furniture goes into.",
          "Check fragile items and furniture before you sign the delivery receipt.",
          "Write any damage on the receipt, take photos and call us straight away.",
        ],
      },
      {
        kind: "text",
        body: [
          <>
            The full preparation list is on{" "}
            <A href="/household-shifting-services">our home shifting page</A>, and if anything does arrive damaged,
            follow <A href={blogHref("how-to-file-a-claim")}>the steps for filing a damage claim</A>.
          </>,
        ],
      },
    ],
  },
  {
    id: "packing",
    nav: "Packing",
    title: "How common items are packed",
    blocks: [
      {
        kind: "table",
        caption: "Packing methods for common household items",
        head: ["Item", "How it is packed"],
        rows: [
          ["Glassware and crockery", "Each piece wrapped in paper and bubble wrap, packed upright in cartons marked fragile."],
          ["TV and monitors", "Screen covered with foam and bubble wrap, then boxed. The original box is used if you still have it."],
          ["Beds and wardrobes", "Dismantled where needed, with screws bagged and labelled, and panels wrapped against scratches."],
          ["Sofas and mattresses", "Covered in stretch wrap, with corrugated sheets on the corners and edges."],
          ["Fridge and washing machine", "Defrosted or drained beforehand, doors secured, wrapped and loaded upright."],
          ["Books and files", "Small cartons, so no box is too heavy to lift safely."],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            For more on materials and fragile items, see{" "}
            <A href="/packing-moving-services">professional packing by our trained team</A> and our guide to{" "}
            <A href={blogHref("how-to-pack-and-move-a-full-kitchen")}>packing a kitchen without breakage</A>.
          </>,
        ],
      },
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    q: "What is the first step to shifting with Trans Cargo?",
    a: `Call or WhatsApp ${SITE.phone.display}, or send the quote form, with your pickup and drop addresses, the size of the move and your preferred date. We call back, arrange a free survey and send a written quote.`,
  },
  {
    q: "Do I need to be at home while the packers work?",
    a: "It helps to be there at the start, to show what is going and what is staying, and at the end, to check that nothing is left behind. In between, one family member who can answer questions is enough.",
  },
  {
    q: "Do you reassemble furniture at the new home?",
    a: "Yes. Beds, wardrobes and tables that were dismantled for the move are put back together at the new address, and the team places furniture where you want it before leaving.",
  },
];

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

export default function WorkingProcessPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1="How our shifting process works, step by step"
      lead="Eight steps take a move from your first call to the last carton unpacked: enquiry, free survey, written quote, planning, packing, loading, transport, and delivery with unpacking. Here is what happens at each one, and what we need from you."
      image={{
        src: "/images/survey.webp",
        alt: "Trans Cargo moving consultant planning a move with a homeowner in her living room",
      }}
      points={["Free survey", "Labelled cartons", "Unpacking included"]}
      nav={[...SECTIONS.map((s) => ({ id: s.id, nav: s.nav })), { id: "faq", nav: "FAQs" }]}
      sections={SECTIONS}
      links={{
        title: "Services that follow this process",
        groups: [{ title: "Book a service", links: SERVICES.map((s) => serviceLink(s, PATH)) }],
      }}
      faqTitle="Questions about our process"
      faqs={FAQS}
    />
  );
}
