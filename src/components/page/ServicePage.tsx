import type { ServiceContent } from "@/content/services/types";
import { postLinksFor } from "@/lib/blog";
import { cityBySlug } from "@/lib/cities";
import { cityLinksForService, serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/schema";
import { SERVICES, type Service } from "@/lib/site";
import MoneyPage from "./MoneyPage";

/** A service page. Content comes from src/content/services/*, layout from MoneyPage. */
export default function ServicePage({ service, content }: { service: Service; content: ServiceContent }) {
  const path = content.slug;
  const label = service.title.charAt(0).toUpperCase() + service.title.slice(1);
  const crumbs = [{ name: label, path }];

  const cities = content.cities.slugs.map((slug) => {
    const city = cityBySlug(slug);
    if (!city) throw new Error(`${path}: unknown city "${slug}" in content.cities`);
    return city;
  });

  const jsonLd = graph(
    webPageNode({ path, name: content.metaTitle, description: content.metaDescription }),
    breadcrumbNode(path, crumbs),
    serviceNode({
      path,
      name: content.h1,
      serviceType: service.name,
      description: content.lead,
      image: service.image,
      areas: ["Chandigarh", ...cities.map((c) => c.name)],
      priceRange: content.priceRange,
    }),
    faqNode(path, content.faqs),
  );

  return (
    <MoneyPage
      jsonLd={jsonLd}
      crumbs={crumbs}
      eyebrow={content.eyebrow}
      h1={content.h1}
      lead={content.lead}
      points={content.points}
      image={{ src: service.image, alt: service.alt }}
      sections={content.sections}
      areas={{
        nav: "Areas",
        eyebrow: "Areas we serve",
        title: content.cities.title,
        intro: content.cities.intro,
        hubLink: `See every area we cover for ${service.name.toLowerCase()}`,
        main: { title: `${label} by area`, links: cityLinksForService(service, cities) },
        more: [
          {
            title: "Often booked together",
            links: SERVICES.filter((s) => s.slug !== path).map((s) => serviceLink(s, path)),
          },
          { title: "Guides from our team", links: postLinksFor(path) },
        ],
      }}
      faqTitle={content.faqTitle}
      faqs={content.faqs}
    />
  );
}
