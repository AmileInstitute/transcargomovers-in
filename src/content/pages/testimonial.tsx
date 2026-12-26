import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "@/content/types";
import { BRANCHES } from "@/lib/branches";
import { blogHref } from "@/lib/blog";
import { HEAD_OFFICE, SITE, mapsLink } from "@/lib/site";

/**
 * Content of /testimonial: metadata, headline, sections and FAQs. The page file
 * (src/app/testimonial/page.tsx) lays it out; /llms-full.txt reads the same data.
 */

/*
 * No Review / AggregateRating markup on purpose: these are testimonials the business
 * publishes about itself, which are not eligible for review rich results. Google ratings
 * are quoted as plain text with a link to the profile (BRANCHES[].google).
 */
export const PATH = "/testimonial";

export const TITLE = "Customer Reviews | Trans Cargo Packers and Movers Chandigarh";

export const DESCRIPTION =
  "What customers say after shifting with Trans Cargo Packers and Movers in Chandigarh, where to read our Google reviews, and how to check any mover.";

export const CRUMBS = [{ name: "Customer reviews", path: PATH }];

export const GOOGLE_LINKS = [
  { label: "Head office, Manimajra", href: mapsLink(HEAD_OFFICE) },
  ...BRANCHES.map((b) => ({
    label: b.google ? `${b.area}: ${b.google.rating} from ${b.google.reviews} reviews` : `Branch, ${b.area}`,
    href: b.mapsUrl,
  })),
];

export const SECTIONS: Section[] = [
  {
    id: "check",
    nav: "Checking reviews",
    title: "How to check any mover's reviews before you book",
    intro:
      "Reviews are the easiest thing to fake in this business. A few minutes of checking separates a real company from a copy of one.",
    blocks: [
      {
        kind: "checklist",
        items: [
          "Read the newest reviews first. A company can change a lot in a year.",
          "Open the one- and two-star reviews, and read how the company replied to them.",
          "Look for reviews that describe a move like yours: the same city, home size or a vehicle.",
          "Check that the name, address and phone on Google match the ones on the quote you received.",
          "Be careful with a page full of five-star quotes that carry no date and no place, including ours. Google reviews cannot be edited by the company, so read those too.",
          "Search the company name with words like \"fraud\" or \"complaint\". It takes ten seconds.",
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Reviews are one check out of several. The others, such as a written quote and a real office you can visit,
            are in <A href={blogHref("top-10-things-to-do-before-hiring")}>10 things to check before hiring packers</A>{" "}
            and in <A href="/why-choose-us">the questions we suggest asking every mover</A>.
          </>,
        ],
      },
    ],
  },
  {
    id: "leave",
    nav: "Leave a review",
    title: "Moved with us? Tell other people how it went",
    blocks: [
      {
        kind: "steps",
        items: [
          {
            title: "Open our Google profile",
            text: "Use the link for the office that handled your move, in the list above.",
          },
          {
            title: "Choose \"Write a review\"",
            text: "Give a star rating and write a few lines: where you moved from and to, the size of the move and how the day went.",
          },
          {
            title: "Add a photo if you like",
            text: "A photo of the packed goods or the truck helps the next customer more than any description.",
          },
        ],
      },
      {
        kind: "note",
        title: "If something went wrong",
        body: `Write about it honestly, and call us on ${SITE.phone.display} as well, so we can look into it and put it right.`,
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "Where can I read Google reviews of Trans Cargo?",
    a: "Each Trans Cargo office has its own Google Business Profile: the head office in Manimajra and the branches in Dhakoli (Zirakpur), Kharar, Patiala and Firozpur. The links on this page open each profile, where you can read every review and the company's replies.",
  },
  {
    q: "Can I leave a review if my move had a problem?",
    a: `Yes. An honest review helps other customers. Please also call us on ${SITE.phone.display} or WhatsApp us with photos, so the problem can be looked at and resolved, whether it is a delay, a missing item or damage.`,
  },
  {
    q: "Does Trans Cargo edit or remove reviews?",
    a: "We cannot edit or remove reviews on Google; only the person who wrote one can change it. The testimonials on this page are messages customers sent us, lightly edited for spelling.",
  },
];

/** The page's H1 and the answer-first lead under it. */
export const H1 = "Customer reviews of Trans Cargo Packers and Movers";

export const LEAD = "What customers told us after their moves, where to read our reviews on Google, and how to check the reviews of any mover before you book one.";
