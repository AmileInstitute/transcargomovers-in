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
} from "@/content/pages/room-shifting-in-chandigarh";
import { blogHref, postLinksFor } from "@/lib/blog";
import { cityBySlug, type City } from "@/lib/cities";
import { cityLink, serviceLink } from "@/lib/links";
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/site";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const cities = NEARER_CITIES.map((slug) => cityBySlug(slug)).filter((c): c is City => !!c);
const crumbs = [{ name: "Room shifting in Chandigarh", path: PATH }];

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, image: IMAGE.src }),
  breadcrumbNode(PATH, crumbs),
  serviceNode({
    path: PATH,
    name: H1,
    serviceType: "Room and PG shifting",
    description: LEAD,
    image: IMAGE.src,
    areas: ["Chandigarh", ...cities.map((c) => c.name)],
    priceRange: PRICE_RANGE,
  }),
  faqNode(PATH, FAQS),
);

export default function RoomShiftingPage() {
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
        nav: "Nearer areas",
        title: "Room shifting in Chandigarh and nearer tricity areas",
        intro:
          "Same-day room, PG and 1 RK shifting across all Chandigarh sectors and neighbouring towns within 10 to 70 km.",
        hubLink: "See every area we cover around Chandigarh",
        main: {
          title: "Room shifting by nearer area",
          links: cities.map((c) => cityLink(c, PATH)),
        },
        more: [
          {
            title: "Other moving services",
            links: SERVICES.map((s) => serviceLink(s, PATH)),
          },
          {
            title: "Helpful room-shifting guides",
            links: [
              { href: blogHref("moving-on-a-budget"), text: "Moving on a budget under ₹10,000" },
              {
                href: blogHref("packers-and-movers-chandigarh-vs-diy"),
                text: "Packers and movers Chandigarh vs DIY shifting",
              },
              { href: blogHref("best-sectors"), text: "Best sectors in Chandigarh for families and students" },
              ...postLinksFor("/household-shifting-services").slice(0, 2),
            ],
          },
        ],
      }}
      faqTitle={FAQ_TITLE}
      faqs={FAQS}
    />
  );
}
