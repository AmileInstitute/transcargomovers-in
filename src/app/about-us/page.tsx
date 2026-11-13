import InfoPage from "@/components/page/InfoPage";
import { BRANCHES } from "@/lib/branches";
import { serviceLink } from "@/lib/links";
import { REF, breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICES, SITE, STATS } from "@/lib/site";
import { PATH, TITLE, DESCRIPTION, CRUMBS, SECTIONS, FAQS, H1, LEAD } from "@/content/pages/about-us";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, type: "AboutPage", extra: { mainEntity: REF.org } }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

function Numbers() {
  return (
    <section aria-label="Trans Cargo in numbers" className="bg-white pb-9 sm:pb-16 lg:pb-24">
      <div className="container-x">
        <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {[...STATS.slice(0, 1), ...STATS.slice(2), { value: String(SITE.foundingYear), label: "Founded in Chandigarh" }].map((s) => (
            <li key={s.label} className="rounded-2xl bg-mist p-4 sm:rounded-[var(--radius-card)] sm:p-7">
              <p className="display text-[1.6rem] leading-none text-ink sm:text-[2.4rem]">{s.value}</p>
              <p className="mt-2 text-[0.78rem] text-muted sm:mt-3 sm:text-[0.9rem]">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1={H1}
      lead={LEAD}
      image={{
        src: "/images/team.webp",
        alt: "The Trans Cargo moving crew in navy uniforms standing in front of their moving truck in Chandigarh",
      }}
      points={[`Founded ${SITE.foundingYear}`, "Head office in Manimajra", `${BRANCHES.length} local offices`]}
      top={<Numbers />}
      topCount={1}
      nav={[...SECTIONS.map((s) => ({ id: s.id, nav: s.nav })), { id: "faq", nav: "FAQs" }]}
      sections={SECTIONS}
      links={{
        title: "Our services",
        intro: "Every service is available from our head office and from each local office.",
        groups: [
          { title: "Book a service", links: SERVICES.map((s) => serviceLink(s, PATH)) },
          {
            title: "More about Trans Cargo",
            links: [
              { href: "/why-choose-us", text: "what to ask any mover, and our answers" },
              { href: "/working-process", text: "how a move with us runs, from survey to unpacking" },
              { href: "/testimonial", text: "what our customers say" },
              { href: "/branches", text: "addresses of all our offices" },
            ],
          },
        ],
      }}
      faqTitle="Questions about Trans Cargo"
      faqs={FAQS}
    />
  );
}
