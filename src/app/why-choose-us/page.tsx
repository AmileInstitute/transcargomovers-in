import InfoPage from "@/components/page/InfoPage";
import { serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/site";
import { PATH, TITLE, DESCRIPTION, CRUMBS, SECTIONS, FAQS, H1, LEAD } from "@/content/pages/why-choose-us";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

export default function WhyChooseUsPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1={H1}
      lead={LEAD}
      image={{
        src: "/images/quote-mover-boxes.webp",
        alt: "Trans Cargo mover carrying cartons up the ramp into a moving truck",
      }}
      points={["Free survey", "Written quote", "Transit insurance", "24/7 support"]}
      nav={[...SECTIONS.map((s) => ({ id: s.id, nav: s.nav })), { id: "faq", nav: "FAQs" }]}
      sections={SECTIONS}
      links={{
        title: "Our moving services",
        groups: [{ title: "Book a service", links: SERVICES.map((s) => serviceLink(s, PATH)) }],
      }}
      faqTitle="Questions about choosing us"
      faqs={FAQS}
    />
  );
}
