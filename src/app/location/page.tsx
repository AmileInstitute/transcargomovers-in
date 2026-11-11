import Link from "next/link";
import QuoteSection from "@/components/home/QuoteSection";
import FinalCta from "@/components/home/FinalCta";
import { ArrowUpRightIcon } from "@/components/icons";
import FaqList, { type FaqItem } from "@/components/page/FaqList";
import JsonLd from "@/components/page/JsonLd";
import PageHero from "@/components/page/PageHero";
import RelatedLinks from "@/components/page/RelatedLinks";
import { SectionHeading, cx } from "@/components/ui";
import { CITIES, REGIONS, citiesIn } from "@/lib/cities";
import { serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, itemListNode, webPageNode } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { OFFICES, SERVICES } from "@/lib/site";

const PATH = "/location";
const TITLE = "Packers and Movers Service Areas | Trans Cargo Chandigarh";
const DESCRIPTION = `Trans Cargo serves ${CITIES.length} towns from Chandigarh: Mohali, Panchkula, Zirakpur, Shimla, Solan, Baddi, Manali, Patiala and more. Find your area and get a free quote.`;
const CRUMBS = [{ name: "Service areas", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const FAQS: FaqItem[] = [
  {
    q: "Which areas do Trans Cargo packers and movers cover?",
    a: `We cover every sector of Chandigarh and ${CITIES.length} surrounding towns: ${citiesIn("tricity")
      .map((c) => c.name)
      .join(", ")} around the tricity; ${citiesIn("himachal")
      .map((c) => c.name)
      .join(", ")} in Himachal Pradesh; and ${citiesIn("punjab-haryana")
      .map((c) => c.name)
      .join(", ")} in Punjab and Haryana.`,
  },
  {
    q: "My town is not on this list. Can you still move me?",
    a: "Yes. The towns listed here are the ones we move to most often. We also relocate households, offices and vehicles from Chandigarh to 100+ cities across India. Call or WhatsApp us with both addresses and we will confirm availability and price.",
  },
  {
    q: "Do you only move out of Chandigarh, or into it as well?",
    a: "Both. We shift homes and offices out of the tricity, into it, and between the towns listed here, for example from Mohali to Shimla or from Solan back to Chandigarh. Share your pickup and delivery addresses to get a quote for your exact route.",
  },
  {
    q: "Does it cost more to move to a hill town in Himachal?",
    a: "Usually yes, compared with the same distance on plain roads. Hill routes take longer, need a vehicle suited to steep and narrow roads, and sometimes goods must be carried by hand where a truck cannot reach the door. Your written quote shows the full cost before you book.",
  },
  {
    q: "How long does delivery take?",
    a: "Local moves inside the Chandigarh tricity are normally packed, moved and delivered on the same day. For Himachal, Punjab and Haryana, the delivery date depends on distance, road conditions and the size of your move, and it is confirmed in your quote.",
  },
  {
    q: "Where are your offices?",
    a: `We have ${OFFICES.length} offices in Chandigarh: ${OFFICES.map((o) => o.locality).join(", ")}. Our team is reachable on call and WhatsApp 24/7.`,
  },
];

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
        className="group flex h-full flex-col rounded-[4px] border border-line bg-white p-6 transition-colors duration-200 hover:border-navy-800"
      >
        <span className="flex items-start justify-between gap-4">
          <h3 className="text-[1.3rem] leading-tight font-medium tracking-[-0.02em] text-ink">{name}</h3>
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-ink transition-colors duration-200 group-hover:bg-accent group-hover:text-white"
          >
            <ArrowUpRightIcon className="size-4" />
          </span>
        </span>
        <span className="mt-2 text-[0.8rem] font-semibold tracking-tight text-accent-600">{distance}</span>
        <span className="mt-3 text-[0.9rem] leading-relaxed text-muted">{areas}</span>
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
        eyebrow="Areas we serve"
        title="Packers and movers service areas around Chandigarh"
        lead={
          <>
            Trans Cargo moves homes, offices and vehicles across every sector of Chandigarh and {CITIES.length} towns
            in the tricity, Himachal Pradesh, Punjab and Haryana. Pick your town to see how we work there.
          </>
        }
      >
        <ul className="mt-10 flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <li key={r.id}>
              <a
                href={`#${r.id}`}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-white/25 px-4 text-[0.85rem] text-white/85 transition-colors hover:bg-white hover:text-navy-900"
              >
                {r.name}
                <span className="text-white/50">{citiesIn(r.id).length}</span>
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
            className={cx("py-16 lg:py-24", i % 2 ? "bg-cream" : "bg-white")}
          >
            <div className="container-x">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <SectionHeading
                  id={`${r.id}-title`}
                  eyebrow={`${cities.length} areas`}
                  title={`Packers and movers in ${r.heading}`}
                  className="lg:col-span-7"
                />
                <p className="text-[0.98rem] leading-relaxed text-muted lg:col-span-5">{r.intro}</p>
              </div>

              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
                {r.id === "tricity" && (
                  <CityCard
                    href="/"
                    name="Chandigarh"
                    distance="Our home base"
                    areas="Every sector, Manimajra and the Industrial Area, from our three Chandigarh offices."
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

      <section aria-labelledby="beyond-title" className="bg-white py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="beyond-title" eyebrow="Beyond this list" title="Moving somewhere else in India?" />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">
              These are the towns we move to most often, not the limit of where we go. We relocate households, offices,
              cars and bikes from Chandigarh to 100+ cities across India, including Delhi NCR, Mumbai, Bengaluru, Pune
              and Hyderabad.
            </p>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">
              Whatever the destination, the service is the same: trained packers, transit insurance, GPS-enabled
              vehicles and a written quote with no hidden charges.
            </p>
          </div>
          <div className="lg:col-span-7">
            <RelatedLinks
              title="Services available in every area"
              intro="Each service can be booked on its own or combined into one move."
              links={SERVICES.map((s) => serviceLink(s, PATH))}
            />
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="bg-cream py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQs"
            title="Questions about our service areas"
            className="lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <FaqList faqs={FAQS} />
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
