import { ArrowUpRightIcon, QuoteIcon, StarIcon } from "@/components/icons";
import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import InfoPage from "@/components/page/InfoPage";
import type { Section } from "@/content/types";
import { BRANCHES } from "@/lib/branches";
import { blogHref } from "@/lib/blog";
import { serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { HEAD_OFFICE, SERVICES, SITE, TESTIMONIALS, mapsLink } from "@/lib/site";

/*
 * No Review / AggregateRating markup on purpose: these are testimonials the business
 * publishes about itself (not eligible for review rich results), and no verified
 * Google rating is available to quote. Add real Google reviews here when supplied.
 */

const PATH = "/testimonial";
const TITLE = "Customer Reviews | Trans Cargo Packers and Movers Chandigarh";
const DESCRIPTION =
  "What customers say after shifting with Trans Cargo Packers and Movers in Chandigarh, where to read our Google reviews, and how to check any mover.";
const CRUMBS = [{ name: "Customer reviews", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const GOOGLE_LINKS = [
  { label: "Head office, Manimajra", href: mapsLink(HEAD_OFFICE) },
  ...BRANCHES.map((b) => ({ label: `Branch, ${b.area}`, href: b.mapsUrl })),
];

const SECTIONS: Section[] = [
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

const FAQS: FaqItem[] = [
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

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

function Reviews() {
  return (
    <>
      <section id="reviews" aria-labelledby="reviews-title" className="bg-white pb-9 sm:pb-16 lg:pb-24">
        <div className="container-x">
          <h2 id="reviews-title" className="sr-only">
            Customer testimonials
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {TESTIMONIALS.map((t) => (
              <li
                key={t.name}
                className="flex flex-col rounded-2xl bg-mist p-5 sm:rounded-[var(--radius-card)] sm:p-8"
              >
                <QuoteIcon className="size-6 text-accent sm:size-7" />
                <blockquote className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-ink/85 sm:mt-5 sm:text-[1.05rem]">
                  <p>{t.text}</p>
                </blockquote>
                <p className="mt-4 text-[0.86rem] font-semibold tracking-tight text-ink sm:mt-6 sm:text-[0.95rem]">
                  {t.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="google" aria-labelledby="google-title" className="bg-mist py-9 sm:py-16 lg:py-24">
        <div className="container-x grid gap-5 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="google-title" className="display text-[1.55rem] leading-[1.06] text-ink sm:text-[2.4rem]">
              Read our reviews on Google
            </h2>
            <p className="mt-2.5 text-[0.86rem] leading-relaxed text-muted sm:mt-5 sm:text-[0.98rem]">
              Every office has its own Google profile. Reviews there are written and owned by customers, and you can see
              how we answered each one.
            </p>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-7">
            {GOOGLE_LINKS.map((g) => (
              <li key={g.href}>
                <a
                  href={g.href}
                  target="_blank"
                  rel="noopener"
                  className="group flex h-full min-h-11 items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-[0.86rem] font-medium tracking-tight text-ink ring-1 ring-line transition-colors hover:ring-ink/25 sm:rounded-2xl sm:py-4 sm:text-[0.95rem]"
                >
                  <span className="flex items-center gap-2.5">
                    <StarIcon className="size-4 shrink-0 text-accent-bright" />
                    {g.label}
                  </span>
                  <ArrowUpRightIcon className="size-4 shrink-0 text-ink/40 transition-colors group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default function TestimonialPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1="Customer reviews of Trans Cargo Packers and Movers"
      lead="What customers told us after their moves, where to read our reviews on Google, and how to check the reviews of any mover before you book one."
      top={<Reviews />}
      topCount={2}
      sections={SECTIONS}
      links={{
        title: "The services our customers book",
        groups: [{ title: "Book a service", links: SERVICES.map((s) => serviceLink(s, PATH)) }],
      }}
      faqTitle="Questions about our reviews"
      faqs={FAQS}
    />
  );
}
