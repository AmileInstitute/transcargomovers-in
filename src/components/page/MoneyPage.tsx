import Link from "next/link";
import QuoteSection from "@/components/home/QuoteSection";
import FinalCta from "@/components/home/FinalCta";
import { ArrowUpRightIcon, ShieldCheckIcon } from "@/components/icons";
import { SectionHeading, cx } from "@/components/ui";
import type { Section } from "@/content/types";
import type { TextLink } from "@/lib/links";
import Blocks from "./Blocks";
import type { Crumb } from "./Breadcrumbs";
import FaqList, { type FaqItem } from "./FaqList";
import JsonLd from "./JsonLd";
import PageHero from "./PageHero";
import RelatedLinks from "./RelatedLinks";

export type LinkGroup = { title: string; links: TextLink[] };

/**
 * Layout shared by service pages and city pages: hero, "On this page" strip,
 * content sections, a block of internal links, FAQs and the quote form.
 * ServicePage and CityPage decide what goes in; this file decides how it looks.
 */
export default function MoneyPage({
  jsonLd,
  crumbs,
  eyebrow,
  h1,
  lead,
  points,
  image,
  sections,
  areas,
  faqTitle,
  faqs,
}: {
  jsonLd: unknown;
  crumbs: Crumb[];
  eyebrow: string;
  h1: string;
  lead: string;
  points: string[];
  image: { src: string; alt: string };
  sections: Section[];
  areas: {
    nav: string;
    eyebrow: string;
    title: string;
    intro: string;
    hubLink: string;
    /** Full-width group of links (3 columns). */
    main: LinkGroup;
    /** Up to two smaller groups shown side by side. Empty groups are skipped. */
    more: LinkGroup[];
  };
  faqTitle: string;
  faqs: FaqItem[];
}) {
  const nav = [...sections.map((s) => ({ id: s.id, nav: s.nav })), { id: "areas", nav: areas.nav }, { id: "faq", nav: "FAQs" }];
  const more = areas.more.filter((g) => g.links.length > 0);
  const tone = (i: number) => (i % 2 ? "bg-cream" : "bg-white");

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero crumbs={crumbs} eyebrow={eyebrow} title={h1} lead={lead} image={image}>
        <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[0.86rem] text-white/80">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <ShieldCheckIcon className="size-4 text-accent-bright" /> {p}
            </li>
          ))}
        </ul>
      </PageHero>

      <nav aria-label="On this page" className="border-b border-line bg-cream">
        <div className="container-x flex items-center gap-4 overflow-x-auto py-3.5 text-[0.86rem] whitespace-nowrap">
          <span className="font-semibold tracking-tight text-ink">On this page</span>
          <ul className="flex items-center gap-1">
            {nav.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex h-8 items-center rounded-full px-3 text-ink/75 transition-colors hover:bg-white hover:text-ink"
                >
                  {s.nav}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {sections.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={cx("py-16 lg:py-24", tone(i))}>
          <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionHeading id={`${s.id}-title`} eyebrow={s.eyebrow} title={s.title} />
                {s.intro && <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">{s.intro}</p>}
              </div>
            </div>
            <div className="lg:col-span-7">
              <Blocks blocks={s.blocks} />
            </div>
          </div>
        </section>
      ))}

      <section id="areas" aria-labelledby="areas-title" className={cx("py-16 lg:py-24", tone(sections.length))}>
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionHeading id="areas-title" eyebrow={areas.eyebrow} title={areas.title} className="lg:col-span-7" />
            <div className="lg:col-span-5">
              <p className="text-[0.98rem] leading-relaxed text-muted">{areas.intro}</p>
              <Link
                href="/location"
                className="mt-4 inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-[0.9rem] font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {areas.hubLink} <ArrowUpRightIcon className="size-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 space-y-14">
            <RelatedLinks title={areas.main.title} links={areas.main.links} columns={3} />
            {more.length > 0 && (
              <div className={cx("grid gap-14 lg:gap-16", more.length > 1 && "lg:grid-cols-2")}>
                {more.map((g) => (
                  <RelatedLinks key={g.title} title={g.title} links={g.links} columns={2} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className={cx("py-16 lg:py-24", tone(sections.length + 1))}>
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeading id="faq-title" eyebrow="FAQs" title={faqTitle} className="lg:col-span-5" />
          <div className="lg:col-span-7">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <QuoteSection />
      <div className="bg-white pt-20 lg:pt-28">
        <FinalCta />
      </div>
    </>
  );
}
