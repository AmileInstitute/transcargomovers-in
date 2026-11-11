import type { CityContent } from "@/content/cities/types";
import { postLinksFor } from "@/lib/blog";
import type { City } from "@/lib/cities";
import { neighbourLinks, serviceLinksForCity } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/schema";
import MoneyPage from "./MoneyPage";

/** A city page. Content comes from src/content/cities/*, layout from MoneyPage. */
export default function CityPage({ city, content }: { city: City; content: CityContent }) {
  const path = city.slug;
  const crumbs = [
    { name: "Service areas", path: "/location" },
    { name: city.name, path },
  ];

  // Not a LocalBusiness: we have no office in most of these towns, so the page is
  // marked up as a service of the Chandigarh business that is provided in this place.
  const jsonLd = graph(
    webPageNode({ path, name: content.metaTitle, description: content.metaDescription }),
    breadcrumbNode(path, crumbs),
    serviceNode({
      path,
      name: `Packers and movers in ${city.name}`,
      serviceType: "Packers and movers",
      description: content.lead,
      image: content.image.src,
      areas: [city.name],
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
      image={content.image}
      sections={content.sections}
      areas={{
        nav: "Services",
        eyebrow: `Services in ${city.name}`,
        title: `Every moving service we offer in ${city.name}`,
        intro: content.servicesIntro,
        hubLink: `More towns we serve around ${city.name}`,
        main: { title: `Book by service in ${city.name}`, links: serviceLinksForCity(city) },
        more: [
          { title: `Nearby areas we also cover`, links: neighbourLinks(city) },
          { title: `Guides for moving in ${city.name}`, links: postLinksFor(path) },
        ],
      }}
      faqTitle={content.faqTitle}
      faqs={content.faqs}
    />
  );
}
