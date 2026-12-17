import MoneyPage from "@/components/page/MoneyPage";
import {
  DESCRIPTION,
  FAQS,
  FAQ_TITLE,
  H1,
  IMAGE,
  LEAD,
  NEARER_CITIES,
  PATH,
  POINTS,
  PRICE_RANGE,
  SECTIONS,
  TITLE,
} from "@/content/pages/packers-and-movers-chandigarh-to-una";
import { blogHref } from "@/lib/blog";
import { cityBySlug, type City } from "@/lib/cities";
import { cityLink, serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/site";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const cities = NEARER_CITIES.map((slug) => cityBySlug(slug)).filter((c): c is City => !!c);
const crumbs = [
  { name: "Service areas", path: "/location" },
  { name: "Chandigarh to Una", path: PATH },
];

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, image: IMAGE.src, dateModified: "2026-12-17" }),
  breadcrumbNode(PATH, crumbs),
  serviceNode({
    path: PATH,
    name: "Packers and movers Chandigarh to Una",
    serviceType: "Packers and movers",
    description: LEAD,
    image: IMAGE.src,
    areas: ["Chandigarh", "Una", "Mehatpur", "Haroli", "Gagret", ...cities.map((c) => c.name)],
    priceRange: PRICE_RANGE,
  }),
  faqNode(PATH, FAQS),
);

export default function ChandigarhToUnaPage() {
  return (
    <MoneyPage
      jsonLd={jsonLd}
      crumbs={crumbs}
      h1={H1}
      lead={LEAD}
      points={POINTS}
      image={IMAGE}
      sections={SECTIONS}
      areas={{
        nav: "Nearby routes",
        title: "Every moving service on the Chandigarh to Una route",
        intro:
          "Interstate household shifting, office relocation and industrial staff transfers between Chandigarh and Una (~110 km via Ropar and Nangal).",
        hubLink: "See all towns we serve around Chandigarh",
        main: {
          title: "Himachal towns on and near this route",
          links: cities.map((c) => cityLink(c, PATH)),
        },
        more: [
          {
            title: "Services for Chandigarh to Una",
            links: SERVICES.map((s) => serviceLink(s, PATH)),
          },
          {
            title: "Other routes and Himachal guides",
            links: [
              { href: "/packers-and-movers-chandigarh-to-patiala", text: "Chandigarh to Patiala packers and movers" },
              { href: "/packers-and-movers-chandigarh-to-kangra", text: "Chandigarh to Kangra packers and movers" },
              { href: blogHref("himachal-entry-tax"), text: "Himachal entry tax on a moving truck" },
              { href: blogHref("e-way-bill-household"), text: "E-way bill rules for household goods" },
              { href: blogHref("how-to-file-a-claim"), text: "How to file a transit damage claim" },
            ],
          },
        ],
      }}
      faqTitle={FAQ_TITLE}
      faqs={FAQS}
      place="Una"
      defaultFrom="Chandigarh"
      defaultTo="Una"
    />
  );
}
