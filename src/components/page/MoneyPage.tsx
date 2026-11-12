import QuoteSection from "@/components/home/QuoteSection";
import FinalCta from "@/components/home/FinalCta";
import { ShieldCheckIcon } from "@/components/icons";
import { SectionHeading, TextLink as ArrowLink, cx } from "@/components/ui";
import type { Section } from "@/content/types";
import type { Branch } from "@/lib/branches";
import type { TextLink } from "@/lib/links";
import Blocks from "./Blocks";
import BranchOffice from "./BranchOffice";
import type { Crumb } from "./Breadcrumbs";
import FaqList, { type FaqItem } from "./FaqList";
import JsonLd from "./JsonLd";
import PageHero from "./PageHero";
import RelatedLinks from "./RelatedLinks";

export type LinkGroup = { title: string; links: TextLink[] };

/**
 * Layout shared by service pages and city pages: hero, "On this page" strip,
 * the local office (city pages with a branch only), content sections, a block of
 * internal links, FAQs and the quote form.
 * ServicePage and CityPage decide what goes in; this file decides how it looks.
 */
export default function MoneyPage({
  jsonLd,
  crumbs,
  h1,
  lead,
  points,
  image,
  sections,
  areas,
  faqTitle,
  faqs,
  place,
  branch,
}: {
  jsonLd: unknown;
  crumbs: Crumb[];
  h1: string;
  lead: string;
  points: string[];
  image: { src: string; alt: string };
  sections: Section[];
  areas: {
    nav: string;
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
  /** Town named in the quote form heading (defaults to Chandigarh). */
  place?: string;
  /** Local branch office for this town, if it has one. Shown first, and its phone is used in the hero. */
  branch?: Branch;
}) {
  const nav = [
    ...(branch ? [{ id: "office", nav: "Our office" }] : []),
    ...sections.map((s) => ({ id: s.id, nav: s.nav })),
    { id: "areas", nav: areas.nav },
    { id: "faq", nav: "FAQs" },
  ];
  const more = areas.more.filter((g) => g.links.length > 0);
  const tone = (i: number) => (i % 2 ? "bg-white" : "bg-mist");

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero crumbs={crumbs} title={h1} lead={lead} image={image} phone={branch?.phone}>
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
      </PageHero>

      <nav aria-label="On this page" className="sticky top-14 z-30 border-y border-line/70 bg-white/95 sm:top-16 lg:top-[72px]">
        <div className="container-x flex items-center gap-2 overflow-x-auto py-1.5 text-[0.8rem] whitespace-nowrap [scrollbar-width:none] sm:gap-3 sm:py-2.5 sm:text-[0.84rem]">
          <span className="font-semibold tracking-tight text-ink">On this page</span>
          <ul className="flex items-center gap-1">
            {nav.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex h-8 items-center rounded-full px-3 text-ink/70 transition-colors hover:bg-mist hover:text-ink"
                >
                  {s.nav}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {branch && place && <BranchOffice branch={branch} place={place} />}

      {sections.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={cx("py-9 sm:py-16 lg:py-24", tone(i))}>
          <div className="container-x grid gap-5 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-5">
              <div className="lg:sticky lg:top-40">
                <SectionHeading id={`${s.id}-title`} title={s.title} />
                {s.intro && <p className="mt-2.5 text-[0.86rem] leading-relaxed text-muted sm:mt-5 sm:text-[0.98rem]">{s.intro}</p>}
              </div>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <Blocks blocks={s.blocks} />
            </div>
          </div>
        </section>
      ))}

      <section id="areas" aria-labelledby="areas-title" className={cx("py-9 sm:py-16 lg:py-24", tone(sections.length))}>
        <div className="container-x">
          <div className="grid gap-3 sm:gap-6 lg:grid-cols-12 lg:items-end">
            <SectionHeading id="areas-title" title={areas.title} className="lg:col-span-7" />
            <div className="min-w-0 lg:col-span-5">
              <p className="text-[0.86rem] leading-relaxed text-muted sm:text-[0.98rem]">{areas.intro}</p>
              <ArrowLink href="/location" className="mt-2.5 sm:mt-4">
                {areas.hubLink}
              </ArrowLink>
            </div>
          </div>

          <div className="mt-6 space-y-7 sm:mt-12 sm:space-y-14">
            <RelatedLinks title={areas.main.title} links={areas.main.links} columns={3} />
            {more.length > 0 && (
              <div className={cx("grid gap-7 sm:gap-14 lg:gap-16", more.length > 1 && "lg:grid-cols-2")}>
                {more.map((g) => (
                  <RelatedLinks key={g.title} title={g.title} links={g.links} columns={2} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className={cx("py-9 sm:py-16 lg:py-24", tone(sections.length + 1))}>
        <div className="container-x grid gap-5 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeading id="faq-title" title={faqTitle} className="lg:col-span-5" />
          <div className="lg:col-span-7">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <QuoteSection place={place} />
      <FinalCta />
    </>
  );
}
