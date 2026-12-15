import type { CityContent } from "@/content/cities/types";
import { postLinksFor } from "@/lib/blog";
import { branchForPage } from "@/lib/branches";
import { cityBySlug, type City } from "@/lib/cities";
import { neighbourLinks, serviceLinksForCity } from "@/lib/links";
import { branchNode, branchRef, breadcrumbNode, faqNode, figureNodes, graph, imageNode, serviceNode, webPageNode } from "@/lib/schema";
import MoneyPage from "./MoneyPage";

/** A city page. Content comes from src/content/cities/*, layout from MoneyPage. */
export default function CityPage({ city, content }: { city: City; content: CityContent }) {
  const path = city.slug;
  const crumbs = [
    { name: "Service areas", path: "/location" },
    { name: city.name, path },
  ];

  // Towns with a local branch get that branch (its Google Business Profile NAP) on
  // the page and in the schema. Elsewhere there is no office, so the page is marked
  // up as a service of the Chandigarh business that is provided in this place.
  const branch = branchForPage(path);
  const faqs = branch
    ? [
        {
          q: `Do you have an office in ${city.name}?`,
          a: `Yes. Our local office is ${branch.name}, ${branch.address}. Visit or call ${branch.phone.display} for a free survey and a written quote.`,
        },
        ...content.faqs,
      ]
    : content.faqs;

  const jsonLd = graph(
    webPageNode({ path, name: content.metaTitle, description: content.metaDescription, image: content.image.src }),
    breadcrumbNode(path, crumbs),
    serviceNode({
      path,
      name: `Packers and movers in ${city.name}`,
      serviceType: "Packers and movers",
      description: content.lead,
      image: content.image.src,
      areas: [city.name, ...(content.alsoServes ?? [])],
      priceRange: content.priceRange,
      ...(branch && { provider: branchRef(branch) }),
    }),
    ...(branch
      ? [
          branchNode(branch, {
            areas: branch.pages.map((p) => cityBySlug(p)?.name).filter((n): n is string => !!n),
            priceRange: content.priceRange,
          }),
        ]
      : []),
    ...(content.image.credit && content.image.width && content.image.height
      ? [
          imageNode(path, {
            src: content.image.src,
            alt: content.image.alt,
            width: content.image.width,
            height: content.image.height,
            caption: content.image.caption ?? content.image.alt,
            credit: content.image.credit,
          }),
        ]
      : []),
    ...figureNodes(path, content.sections),
    faqNode(path, faqs),
  );

  return (
    <MoneyPage
      jsonLd={jsonLd}
      crumbs={crumbs}
      h1={content.h1}
      lead={content.lead}
      points={content.points}
      image={content.image}
      sections={content.sections}
      areas={{
        nav: "Services",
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
      faqs={faqs}
      place={city.name}
      branch={branch}
    />
  );
}
