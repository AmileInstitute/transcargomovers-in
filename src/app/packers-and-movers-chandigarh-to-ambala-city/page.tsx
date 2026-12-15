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
} from "@/content/pages/packers-and-movers-chandigarh-to-ambala-city";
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
  { name: "Chandigarh to Ambala City", path: PATH },
];

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, image: IMAGE.src }),
  breadcrumbNode(PATH, crumbs),
  serviceNode({
    path: PATH,
    name: "Packers and movers Chandigarh to Ambala City",
    serviceType: "Packers and movers",
    description: LEAD,
    image: IMAGE.src,
    areas: ["Chandigarh", "Ambala City", ...cities.map((c) => c.name)],
    priceRange: PRICE_RANGE,
  }),
  faqNode(PATH, FAQS),
);

export default function ChandigarhToAmbalaCityPage() {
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
        title: "Every moving service on the Chandigarh to Ambala City route",
        intro:
          "Same-day shifting between Chandigarh and Ambala City, about 50 km down the Ambala highway, planned from our offices in Manimajra and Zirakpur.",
        hubLink: "See all towns we serve around Chandigarh",
        main: {
          title: "Towns on and near this route",
          links: cities.map((c) => cityLink(c, PATH)),
        },
        more: [
          {
            title: "Services for Chandigarh to Ambala City",
            links: SERVICES.map((s) => serviceLink(s, PATH)),
          },
          {
            title: "Other routes and moving guides",
            links: [
              { href: "/packers-and-movers-chandigarh-to-dera-bassi", text: "Chandigarh to Dera Bassi packers and movers" },
              { href: "/packers-and-movers-chandigarh-to-banur", text: "Chandigarh to Banur shifting rates" },
              { href: blogHref("e-way-bill-household"), text: "E-way bill rules for household goods" },
              { href: blogHref("truck-no-entry-timings"), text: "Truck no-entry timings in the tricity" },
              { href: blogHref("we-moved-a-3bhk"), text: "How we move a 3 BHK in one day" },
            ],
          },
        ],
      }}
      faqTitle={FAQ_TITLE}
      faqs={FAQS}
      place="Ambala City"
      defaultFrom="Chandigarh"
      defaultTo="Ambala City"
    />
  );
}
