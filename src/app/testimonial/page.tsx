import { ArrowUpRightIcon, QuoteIcon, StarIcon } from "@/components/icons";
import InfoPage from "@/components/page/InfoPage";
import { serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICES, TESTIMONIALS } from "@/lib/site";
import { PATH, TITLE, DESCRIPTION, CRUMBS, GOOGLE_LINKS, SECTIONS, FAQS, H1, LEAD } from "@/content/pages/testimonial";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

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
      h1={H1}
      lead={LEAD}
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
