import type { ReactNode } from "react";
import FinalCta from "@/components/home/FinalCta";
import QuoteSection from "@/components/home/QuoteSection";
import { ShieldCheckIcon } from "@/components/icons";
import { SectionHeading, cx } from "@/components/ui";
import type { Section } from "@/content/types";
import type { Crumb } from "./Breadcrumbs";
import FaqList, { type FaqItem } from "./FaqList";
import JsonLd from "./JsonLd";
import type { LinkGroup } from "./MoneyPage";
import PageHero from "./PageHero";
import RelatedLinks from "./RelatedLinks";
import Sections, { OnThisPage, tone } from "./Sections";

/**
 * Layout for company and conversion pages (about, contact, branches, FAQ, process…).
 * Same building blocks and look as the service and city pages, with optional parts:
 * a custom block right under the hero (`top`), content sections, a block of internal
 * links, FAQs and the quote form.
 */
export default function InfoPage({
  jsonLd,
  crumbs,
  h1,
  lead,
  image,
  points,
  quoteHref,
  heroExtra,
  top,
  topCount = 0,
  sections = [],
  links,
  faqTitle,
  faqs,
  quote = true,
  nav,
}: {
  jsonLd: unknown;
  crumbs: Crumb[];
  h1: string;
  lead: ReactNode;
  image?: { src: string; alt: string };
  /** Short proof points under the hero buttons. */
  points?: string[];
  /** Target of the hero's "Get free quote" button (defaults to the form on this page). */
  quoteHref?: string;
  /** Extra content inside the hero, under the buttons. */
  heroExtra?: ReactNode;
  /** Custom sections placed right after the hero. They set their own background. */
  top?: ReactNode;
  /**
   * How many full-width sections `top` renders. They are expected to alternate starting
   * with white (the hero's colour), so the content sections continue the pattern.
   */
  topCount?: number;
  sections?: Section[];
  links?: { id?: string; title: string; intro?: string; groups: LinkGroup[] };
  faqTitle?: string;
  faqs?: FaqItem[];
  /** Show the quote form band near the end. */
  quote?: boolean;
  /** "On this page" items. Shown only when given. */
  nav?: { id: string; nav: string }[];
}) {
  const groups = links?.groups.filter((g) => g.links.length > 0) ?? [];
  const start = topCount ? topCount + 1 : 0;
  const linksTone = start + sections.length;

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero crumbs={crumbs} title={h1} lead={lead} image={image} quoteHref={quoteHref ?? (quote ? "#quote" : "/request-quote")}>
        {points && points.length > 0 && (
          <ul className="mt-4 flex flex-wrap justify-center gap-1.5 sm:mt-8 sm:gap-2">
            {points.map((p) => (
              <li
                key={p}
                className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1.5 text-[0.74rem] font-medium text-ink/80 sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-[0.82rem]"
              >
                <ShieldCheckIcon className="size-3.5 text-accent sm:size-4" /> {p}
              </li>
            ))}
          </ul>
        )}
        {heroExtra}
      </PageHero>

      {nav && nav.length > 0 && <OnThisPage items={nav} />}

      {top}

      <Sections sections={sections} start={start} />

      {links && groups.length > 0 && (
        <section
          id={links.id ?? "links"}
          aria-labelledby={`${links.id ?? "links"}-title`}
          className={cx("py-9 sm:py-16 lg:py-24", tone(linksTone))}
        >
          <div className="container-x">
            <div className="grid gap-3 sm:gap-6 lg:grid-cols-12 lg:items-end">
              <SectionHeading id={`${links.id ?? "links"}-title`} title={links.title} className="lg:col-span-7" />
              {links.intro && (
                <p className="text-[0.86rem] leading-relaxed text-muted sm:text-[0.98rem] lg:col-span-5">{links.intro}</p>
              )}
            </div>
            <div className={cx("mt-6 grid gap-7 sm:mt-12 sm:gap-14 lg:gap-16", groups.length > 1 && "lg:grid-cols-2")}>
              {groups.map((g) => (
                <RelatedLinks key={g.title} title={g.title} links={g.links} columns={2} />
              ))}
            </div>
          </div>
        </section>
      )}

      {faqs && faqs.length > 0 && (
        <section
          id="faq"
          aria-labelledby="faq-title"
          className={cx("py-9 sm:py-16 lg:py-24", tone(linksTone + (links && groups.length ? 1 : 0)))}
        >
          <div className="container-x grid gap-5 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <SectionHeading id="faq-title" title={faqTitle ?? "Frequently asked questions"} className="lg:col-span-5" />
            <div className="lg:col-span-7">
              <FaqList faqs={faqs} />
            </div>
          </div>
        </section>
      )}

      {quote && <QuoteSection />}
      <FinalCta />
    </>
  );
}
