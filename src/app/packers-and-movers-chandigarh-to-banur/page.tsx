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
} from "@/content/pages/packers-and-movers-chandigarh-to-banur";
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
  { name: "Chandigarh to Banur", path: PATH },
];

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, image: IMAGE.src }),
  breadcrumbNode(PATH, crumbs),
  serviceNode({
    path: PATH,
    name: "Packers and movers Chandigarh to Banur",
    serviceType: "Packers and movers",
    description: LEAD,
    image: IMAGE.src,
    areas: ["Chandigarh", "Banur", ...cities.map((c) => c.name)],
    priceRange: PRICE_RANGE,
  }),
  faqNode(PATH, FAQS),
);

export default function ChandigarhToBanurPage() {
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
        title: "Every moving service on the Chandigarh to Banur corridor",
        intro:
          "Same-day shifting between Chandigarh and Banur (~25 km on NH-7 / NH-205A), connected with our tricity and Patiala service network.",
        hubLink: "See all towns we serve around Chandigarh",
        main: {
          title: "Nearby towns on this corridor",
          links: cities.map((c) => cityLink(c, PATH)),
        },
        more: [
          {
            title: "Services for Chandigarh to Banur",
            links: SERVICES.map((s) => serviceLink(s, PATH)),
          },
          {
            title: "Helpful moving guides",
            links: [
              { href: blogHref("e-way-bill-household"), text: "E-way bill rules for UT to Punjab moves" },
              { href: blogHref("what-does-it-actually-cost"), text: "Packers and movers charges in Chandigarh" },
              { href: blogHref("why-bike-transportation-in-dera-bassi"), text: "Two-wheeler NOC and border papers" },
              { href: blogHref("we-moved-a-3bhk"), text: "How we move a 3 BHK in one day" },
            ],
          },
        ],
      }}
      faqTitle={FAQ_TITLE}
      faqs={FAQS}
      place="Banur"
      defaultFrom="Chandigarh"
      defaultTo="Banur"
    />
  );
}
