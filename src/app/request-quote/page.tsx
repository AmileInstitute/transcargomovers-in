import QuoteSection from "@/components/home/QuoteSection";
import InfoPage from "@/components/page/InfoPage";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { PATH, TITLE, DESCRIPTION, CRUMBS, SECTIONS, FAQS, H1, LEAD } from "@/content/pages/request-quote";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

export default function RequestQuotePage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1={H1}
      lead={LEAD}
      points={["Free survey", "Written quote", "No obligation"]}
      top={<QuoteSection />}
      topCount={1}
      sections={SECTIONS}
      faqTitle="Questions about getting a quote"
      faqs={FAQS}
      quote={false}
    />
  );
}
