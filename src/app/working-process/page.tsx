import InfoPage from "@/components/page/InfoPage";
import { serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/site";
import { PATH, TITLE, DESCRIPTION, CRUMBS, SECTIONS, FAQS, H1, LEAD } from "@/content/pages/working-process";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

export default function WorkingProcessPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1={H1}
      lead={LEAD}
      image={{
        src: "/images/survey.webp",
        alt: "Trans Cargo moving consultant planning a move with a homeowner in her living room",
      }}
      points={["Free survey", "Labelled cartons", "Unpacking included"]}
      nav={[...SECTIONS.map((s) => ({ id: s.id, nav: s.nav })), { id: "faq", nav: "FAQs" }]}
      sections={SECTIONS}
      links={{
        title: "Services that follow this process",
        groups: [{ title: "Book a service", links: SERVICES.map((s) => serviceLink(s, PATH)) }],
      }}
      faqTitle="Questions about our process"
      faqs={FAQS}
    />
  );
}
