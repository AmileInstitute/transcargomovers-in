import Link from "next/link";
import QuoteSection from "@/components/home/QuoteSection";
import FinalCta from "@/components/home/FinalCta";
import { ArrowUpRightIcon } from "@/components/icons";
import FaqList from "@/components/page/FaqList";
import JsonLd from "@/components/page/JsonLd";
import PageHero from "@/components/page/PageHero";
import RelatedLinks from "@/components/page/RelatedLinks";
import { SectionHeading, cx } from "@/components/ui";
import { CITIES, REGIONS, citiesIn } from "@/lib/cities";
import { serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, itemListNode, webPageNode } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/site";
import { PATH, TITLE, DESCRIPTION, CRUMBS, FAQS, H1, LEAD } from "@/content/pages/location";
import { ROUTE_PAGES, routeName } from "@/content/routes";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const jsonLd = graph(
  webPageNode({
    path: PATH,
    name: TITLE,
    description: DESCRIPTION,
    type: "CollectionPage",
    extra: { mainEntity: { "@id": `${absoluteUrl(PATH)}#list` } },
  }),
  breadcrumbNode(PATH, CRUMBS),
  itemListNode(
    PATH,
    "Areas served by Trans Cargo Packers and Movers",
    CITIES.map((c) => ({ name: `Packers and movers in ${c.name}`, path: c.slug })),
  ),
  faqNode(PATH, FAQS),
);

function CityCard({ href, name, distance, areas }: { href: string; name: string; distance: string; areas: string }) {
  return (
    <li className="reveal">
      <Link
        href={href}
        className="group flex h-full flex-col rounded-2xl bg-white p-3.5 shadow-card ring-1 ring-line/70 lift sm:rounded-[var(--radius-card)] sm:p-6"
      >
        <span className="flex items-start justify-between gap-2 sm:gap-4">
          <h3 className="text-[0.98rem] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[1.2rem]">{name}</h3>
          <span
            aria-hidden="true"
            className="grid size-6 shrink-0 place-items-center rounded-full bg-mist text-ink transition-colors duration-200 group-hover:bg-navy-800 group-hover:text-white sm:size-8"
          >
            <ArrowUpRightIcon className="size-3.5 sm:size-4" />
          </span>
        </span>
        <span className="mt-2 w-fit rounded-xl bg-accent-50 px-2 py-0.5 text-[0.64rem] leading-snug font-semibold text-accent-600 sm:mt-3 sm:rounded-full sm:px-2.5 sm:py-1 sm:text-[0.74rem] sm:leading-normal">{distance}</span>
        <span className="mt-2 text-[0.76rem] leading-snug text-muted sm:mt-3 sm:text-[0.9rem] sm:leading-relaxed">{areas}</span>
      </Link>
    </li>
  );
}

export default function LocationPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero
        crumbs={CRUMBS}
        title={H1}
        lead={LEAD}
      >
        <ul className="mt-4 flex flex-wrap justify-center gap-1.5 sm:mt-8 sm:gap-2">
          {REGIONS.map((r) => (
            <li key={r.id}>
              <a
                href={`#${r.id}`}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-mist px-3.5 text-[0.8rem] font-medium text-ink sm:h-9 sm:px-4 sm:text-[0.85rem] transition-colors hover:bg-navy-800 hover:text-white"
              >
                {r.name}
                <span className="opacity-50">{citiesIn(r.id).length}</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {REGIONS.map((r, i) => {
        const cities = citiesIn(r.id);
        return (
          <section
            key={r.id}
            id={r.id}
            aria-labelledby={`${r.id}-title`}
            className={cx("py-9 sm:py-16 lg:py-24", i % 2 ? "bg-white" : "bg-mist")}
          >
            <div className="container-x">
              <div className="grid gap-3 sm:gap-6 lg:grid-cols-12 lg:items-end">
                <SectionHeading
                  id={`${r.id}-title`}
                  title={`Packers and movers in ${r.heading}`}
                  className="lg:col-span-7"
                />
                <p className="text-[0.86rem] leading-relaxed text-muted sm:text-[0.98rem] lg:col-span-5">{r.intro}</p>
              </div>

              <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-4 lg:mt-14 lg:grid-cols-4">
                {r.id === "tricity" && (
                  <CityCard
                    href="/"
                    name="Chandigarh"
                    distance="Our home base"
                    areas="Every sector, Manimajra and the Industrial Area, from our head office in Manimajra."
                  />
                )}
                {cities.map((c) => (
                  <CityCard
                    key={c.slug}
                    href={c.slug}
                    name={c.name}
                    distance={`About ${c.km} km from Chandigarh`}
                    areas={c.areas}
                  />
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section aria-labelledby="beyond-title" className="bg-white py-9 sm:py-16 lg:py-24">
        <div className="container-x grid gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="beyond-title" title="Packers and movers from Chandigarh to anywhere in India" />
            <p className="mt-2.5 text-[0.86rem] leading-relaxed text-muted sm:mt-5 sm:text-[0.98rem]">
              These are the towns we move to most often, not the limit of where we go. We relocate households, offices,
              cars and bikes from Chandigarh to 100+ cities across India, including Delhi NCR, Mumbai, Bengaluru, Pune
              and Hyderabad.
            </p>
            <p className="mt-3 text-[0.86rem] leading-relaxed text-muted sm:mt-4 sm:text-[0.98rem]">
              Whatever the destination, the service is the same: trained packers, transit insurance, GPS-enabled
              vehicles and a written quote with no hidden charges.
            </p>
          </div>
          <div className="min-w-0 space-y-7 lg:col-span-7 sm:space-y-12">
            <RelatedLinks
              title="Services available in every area"
              intro="Each service can be booked on its own or combined into one move."
              links={SERVICES.map((s) => serviceLink(s, PATH))}
            />
            {ROUTE_PAGES.length > 0 && (
              <RelatedLinks
                title="Popular routes from Chandigarh"
                intro="Charges, transit time and the road for our most-booked long-distance moves."
                links={ROUTE_PAGES.map((r) => ({ href: r.slug, text: `Packers and movers from ${routeName(r)}` }))}
              />
            )}
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="bg-mist py-9 sm:py-16 lg:py-24">
        <div className="container-x grid gap-5 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            id="faq-title"
            title="Questions about our service areas"
            className="lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <FaqList faqs={FAQS} />
          </div>
        </div>
      </section>

      <QuoteSection />
      <FinalCta />
    </>
  );
}
