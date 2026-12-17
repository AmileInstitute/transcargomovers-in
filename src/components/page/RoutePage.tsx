import type { RouteContent } from "@/content/routes/types";
import { routeName } from "@/content/routes";
import { postLinksFor } from "@/lib/blog";
import { cityBySlug, type City } from "@/lib/cities";
import { cityLink, serviceLinksForRoute } from "@/lib/links";
import { breadcrumbNode, faqNode, figureNodes, graph, imageNode, serviceNode, webPageNode } from "@/lib/schema";
import MoneyPage from "./MoneyPage";

/**
 * A route page ("packers and movers Chandigarh to Kangra"). Content comes from
 * src/content/routes/*, layout from MoneyPage. The breadcrumb sits under the
 * destination's city page, and the link block points at that town and its neighbours.
 */
export default function RoutePage({ content }: { content: RouteContent }) {
  const path = content.slug;
  const to = cityBySlug(content.to) as City;
  const name = routeName(content);
  const crumbs = [
    { name: "Service areas", path: "/location" },
    { name: to.name, path: to.slug },
    { name, path },
  ];

  const jsonLd = graph(
    webPageNode({
      path,
      name: content.metaTitle,
      description: content.metaDescription,
      image: content.image.src,
      dateModified: content.updated,
    }),
    breadcrumbNode(path, crumbs),
    serviceNode({
      path,
      name: `Packers and movers from ${name}`,
      serviceType: "Packers and movers",
      description: content.lead,
      image: content.image.src,
      areas: [content.from, to.name],
      priceRange: content.priceRange,
    }),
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
    faqNode(path, content.faqs),
  );

  const towns = [to, ...to.near.map((s) => cityBySlug(s)).filter((c): c is City => !!c)];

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
        title: `Every moving service from ${name}`,
        intro: content.servicesIntro,
        hubLink: `More towns we serve from ${content.from}`,
        main: { title: `Book by service, ${name}`, links: serviceLinksForRoute(content.from, to) },
        more: [
          { title: `${to.name} and nearby towns`, links: towns.map((c) => cityLink(c, path)) },
          { title: `Guides for moving to ${to.name}`, links: postLinksFor(to.slug) },
        ],
      }}
      faqTitle={content.faqTitle}
      faqs={content.faqs}
      place={content.from}
      defaultFrom={content.from}
      defaultTo={to.name}
    />
  );
}
