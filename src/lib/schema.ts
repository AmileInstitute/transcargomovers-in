import type { Branch } from "./branches";
import { ALL_PLACES, FAQS, HEAD_OFFICE, SERVICES, SITE, mapsLink, type Office } from "./site";

const ID = {
  org: `${SITE.url}/#organization`,
  business: `${SITE.url}/#localbusiness`,
  website: `${SITE.url}/#website`,
  webpage: `${SITE.url}/#webpage`,
  logo: `${SITE.url}/#logo`,
  faq: `${SITE.url}/#faq`,
};

const postal = (o: Office) => ({
  "@type": "PostalAddress",
  streetAddress: `${o.street}, ${o.locality}`,
  addressLocality: o.city,
  addressRegion: o.region,
  postalCode: o.postalCode,
  addressCountry: "IN",
});

const sameAs = Object.values(SITE.social);

/** JSON-LD @graph for the homepage. */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ID.org,
        name: SITE.name,
        alternateName: SITE.alternateNames,
        url: `${SITE.url}/`,
        logo: {
          "@type": "ImageObject",
          "@id": ID.logo,
          url: `${SITE.url}${SITE.logo}`,
          width: 340,
          height: 117,
          caption: SITE.name,
        },
        email: SITE.email,
        telephone: SITE.phone.tel,
        foundingDate: String(SITE.foundingYear),
        sameAs,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: SITE.phone.tel,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59",
          },
        },
      },
      {
        "@type": "MovingCompany",
        "@id": ID.business,
        name: "Trans Cargo Packers and Movers Chandigarh",
        alternateName: SITE.name,
        description:
          "Packers and movers in Chandigarh offering household shifting, office relocation, packing and moving, car and bike transportation, and warehousing across Mohali, Panchkula, Zirakpur and 100+ cities in India.",
        url: `${SITE.url}/`,
        image: [`${SITE.url}/opengraph-image`, `${SITE.url}/images/hero.webp`],
        logo: { "@id": ID.logo },
        telephone: SITE.phone.tel,
        email: SITE.email,
        priceRange: "₹4,000 – ₹22,000",
        currenciesAccepted: "INR",
        foundingDate: String(SITE.foundingYear),
        address: postal(HEAD_OFFICE),
        hasMap: mapsLink(HEAD_OFFICE),
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        areaServed: [
          { "@type": "City", name: "Chandigarh" },
          ...ALL_PLACES.map((p) => ({ "@type": "City", name: p.name })),
          { "@type": "State", name: "Punjab" },
          { "@type": "State", name: "Haryana" },
          { "@type": "State", name: "Himachal Pradesh" },
        ],
        parentOrganization: { "@id": ID.org },
        sameAs,
        knowsAbout: [
          "Household shifting",
          "Office relocation",
          "Packing and moving",
          "Car transportation",
          "Bike transportation",
          "Warehousing and storage",
          "Interstate relocation",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Packers and movers services in Chandigarh",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${s.title.charAt(0).toUpperCase()}${s.title.slice(1)} in Chandigarh`,
              description: s.description,
              url: `${SITE.url}${s.slug}`,
              serviceType: s.name,
              provider: { "@id": ID.business },
              areaServed: { "@type": "City", name: "Chandigarh" },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": ID.website,
        url: `${SITE.url}/`,
        name: SITE.name,
        alternateName: SITE.alternateNames,
        inLanguage: "en-IN",
        publisher: { "@id": ID.org },
      },
      {
        "@type": "WebPage",
        "@id": ID.webpage,
        url: `${SITE.url}/`,
        name: "Packers and Movers Chandigarh | Trans Cargo – Trusted Since 2018",
        isPartOf: { "@id": ID.website },
        about: { "@id": ID.business },
        mainEntity: { "@id": ID.business },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE.url}/opengraph-image` },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": ID.faq,
        isPartOf: { "@id": ID.webpage },
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Inner pages                                                         */
/* ------------------------------------------------------------------ */

type Node = Record<string, unknown>;

const abs = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;

/** References to the entities defined once on the homepage graph. */
export const REF = {
  org: { "@id": ID.org },
  business: { "@id": ID.business },
  website: { "@id": ID.website },
};

/** BreadcrumbList. Pass the same crumbs given to <Breadcrumbs /> ("Home" is added here too). */
export function breadcrumbNode(path: string, crumbs: { name: string; path: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(path)}#breadcrumb`,
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

/** FAQPage. Pass the same items rendered by <FaqList />. */
export function faqNode(path: string, faqs: { q: string; a: string }[]): Node {
  return {
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    isPartOf: { "@id": `${abs(path)}#webpage` },
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** WebPage (or a subtype such as CollectionPage) tied to the site, the business and its breadcrumb. */
export function webPageNode({
  path,
  name,
  description,
  type = "WebPage",
  extra,
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "FAQPage";
  extra?: Node;
}): Node {
  return {
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    isPartOf: REF.website,
    about: REF.business,
    breadcrumb: { "@id": `${abs(path)}#breadcrumb` },
    inLanguage: "en-IN",
    ...extra,
  };
}

/** ItemList of pages, e.g. the cities on the locations hub. */
export function itemListNode(path: string, name: string, items: { name: string; path: string }[]): Node {
  return {
    "@type": "ItemList",
    "@id": `${abs(path)}#list`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: abs(it.path),
    })),
  };
}

/** Service offered by the business. `priceRange` only where real published figures exist. */
export function serviceNode({
  path,
  name,
  serviceType,
  description,
  image,
  areas,
  priceRange,
  provider = REF.business,
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  image: string;
  areas: string[];
  priceRange?: { low: number; high: number };
  /** Who provides it: the Chandigarh business by default, or a local branch. */
  provider?: Node;
}): Node {
  return {
    "@type": "Service",
    "@id": `${abs(path)}#service`,
    name,
    serviceType,
    description,
    url: abs(path),
    image: abs(image),
    provider,
    areaServed: areas.map((a) => ({ "@type": "City", name: a })),
    mainEntityOfPage: { "@id": `${abs(path)}#webpage` },
    ...(priceRange && {
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: priceRange.low,
        highPrice: priceRange.high,
      },
    }),
  };
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Reference to a branch office entity (see branchNode). */
export const branchRef = (b: Branch) => ({ "@id": `${SITE.url}/#branch-${b.id}` });

/**
 * A local branch as its own MovingCompany, matching its Google Business Profile
 * (same name, address, phone and map link). Same @id on every page that shows it.
 */
export function branchNode(b: Branch, opts: { areas: string[]; priceRange?: { low: number; high: number } }): Node {
  return {
    "@type": "MovingCompany",
    ...branchRef(b),
    name: b.name,
    url: abs(b.pages[0]),
    telephone: b.phone.tel,
    image: abs("/images/team.webp"),
    logo: { "@id": ID.logo },
    address: {
      "@type": "PostalAddress",
      streetAddress: b.postal.street,
      addressLocality: b.postal.locality,
      addressRegion: b.postal.region,
      postalCode: b.postal.postalCode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng },
    hasMap: b.mapsUrl,
    ...(opts.priceRange && { priceRange: `${inr(opts.priceRange.low)} – ${inr(opts.priceRange.high)}` }),
    currenciesAccepted: "INR",
    areaServed: opts.areas.map((a) => ({ "@type": "City", name: a })),
    parentOrganization: REF.org,
  };
}

/** Wrap nodes in a single @graph. */
export const graph = (...nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Serialize JSON-LD safely for a <script> tag. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
