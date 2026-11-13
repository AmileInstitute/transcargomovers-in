import QuoteSection from "@/components/home/QuoteSection";
import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import InfoPage from "@/components/page/InfoPage";
import type { Section } from "@/content/types";
import { blogHref } from "@/lib/blog";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const PATH = "/request-quote";
const TITLE = "Request a Free Moving Quote | Trans Cargo Packers and Movers";
const DESCRIPTION =
  "Get a free, no-obligation quote for household, office, car, bike or pet shifting from Chandigarh. Send five details and our team calls you back.";
const CRUMBS = [{ name: "Request a quote", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const SECTIONS: Section[] = [
  {
    id: "next",
    nav: "What happens next",
    title: "What happens after you send the form",
    blocks: [
      {
        kind: "steps",
        items: [
          {
            title: "We call you back",
            text: "Someone from our team calls the number you gave to understand the move: the two addresses, the size of the home and the date you have in mind.",
          },
          {
            title: "Survey of your goods",
            text: "For most moves we come to see what is being moved, because a price based on guesses changes on the day. The survey is free.",
          },
          {
            title: "Written quote",
            text: "You get the price in writing, with what it includes: packing, loading, transport, unloading and any add-ons such as vehicle transport or storage.",
          },
          {
            title: "You decide",
            text: "There is no obligation to book. If you go ahead, we fix the date and plan the crew, the vehicle and the packing material for it.",
          },
        ],
      },
    ],
  },
  {
    id: "accurate",
    nav: "For an accurate price",
    title: "Details that make your quote accurate",
    intro: "The form asks for five things. These extra details, shared on the call, keep the final price the same as the quote.",
    blocks: [
      {
        kind: "checklist",
        items: [
          "The floor at both addresses, and whether there is a lift you can use",
          "How close a truck can park to each door",
          "Large or awkward items: a double-door fridge, a sofa-cum-bed, a piano, a gym machine",
          "Fragile and valuable things: glass tops, artwork, a big TV without its box",
          "Whether you want full packing, or only loading and transport",
          "Anything that should go into storage instead of the new home",
        ],
      },
      {
        kind: "note",
        title: "Mention everything that is moving",
        body: "A wardrobe or a second fridge that was not in the quote takes space on the truck and time to pack, and that changes the price on the day. If you are unsure whether something is coming, include it and tell us.",
      },
    ],
  },
  {
    id: "price",
    nav: "What changes the price",
    title: "What the price depends on",
    blocks: [
      {
        kind: "table",
        caption: "What changes the cost of a move",
        head: ["Factor", "Why it matters"],
        rows: [
          ["Distance", "Fuel, tolls and driver time. Hill routes take longer than plain roads of the same length."],
          ["Amount of goods", "Decides the size of the truck and the number of packers."],
          ["Floors and lift access", "Stairs take more people and more time than a lift."],
          ["Packing", "Full packing needs more material and hours than loading cartons you packed yourself."],
          ["Add-ons", "Car or bike transport, storage, pet transport and unpacking are priced separately."],
          ["Date", "Weekends and the end of the month are in higher demand."],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            For typical figures, read{" "}
            <A href={blogHref("what-does-it-actually-cost")}>real shifting charges in Chandigarh by home size</A>.
            Before you compare offers from different movers, see{" "}
            <A href={blogHref("how-to-get-the-best-quote")}>how to compare moving quotes fairly</A>.
          </>,
        ],
      },
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    q: "Is the moving quote free?",
    a: "Yes. The survey and the written quote are free, and there is no obligation to book. You can take the quote, compare it with others and decide in your own time.",
  },
  {
    q: "How early should I ask for a quote?",
    a: "For a local move inside the Chandigarh tricity, ask 3 to 7 days before the moving date. For a long-distance or interstate move, ask about two weeks ahead, so the vehicle and crew can be planned around your date.",
  },
  {
    q: "Can I get a quote for same-day shifting?",
    a: `Yes, if a crew and vehicle are free that day. Call ${SITE.phone.display} early in the morning with your addresses and the size of the move, and we will tell you straight away whether it is possible.`,
  },
  {
    q: "Is there a minimum size of move?",
    a: "No. We quote for a few items or a single room as well as a full house or office. Smaller moves are priced for the vehicle and the hours they actually need.",
  },
  {
    q: "Do you need to visit my home to give a quote?",
    a: "For most house and office moves, yes, because seeing the goods is what makes the price reliable. For a few items, or a car or bike on its own, the details on a call are usually enough.",
  },
];

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

export default function RequestQuotePage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1="Request a free moving quote"
      lead="Fill in five details and our team calls you back to plan your move and give you a written price. The quote is free and you are under no obligation to book."
      points={["Free survey", "Written quote", "No obligation"]}
      top={<QuoteSection />}
      topCount={1}
      sections={SECTIONS}
      faqTitle="Questions about getting a quote"
      faqs={FAQS}
      quote={false}
    />
  );
}
