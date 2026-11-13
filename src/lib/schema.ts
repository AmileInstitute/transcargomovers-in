import type { FigureData, Section } from "@/content/types";
import type { Branch } from "./branches";
import { ALL_PLACES, FAQS, HEAD_OFFICE, SERVICES, SITE, mapsLink, type Office } from "./site";

/**
 * JSON-LD for every page. Each page outputs ONE @graph that stands on its own: the page's
 * nodes plus the site entities they point to (Organization, WebSite, the head-office
 * MovingCompany). Google reads every URL separately, so an @id that is defined only on the
 * homepage would leave "publisher" or "provider" empty on an inner page. The entities use
 * the same @id on every page, which tells search engines they are one and the same thing.
 */

type Node = Record<string, unknown>;

const abs = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;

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

const ALL_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Phone lines are answered round the clock (site copy: "call or WhatsApp any time"). */
const HOURS = { "@type": "OpeningHoursSpecification", dayOfWeek: ALL_WEEK, opens: "00:00", closes: "23:59" };

/** References to the site entities (defined in full by `graph()` on every page). */
export const REF = {
  org: { "@id": ID.org },
  business: { "@id": ID.business },
  website: { "@id": ID.website },
};

/** The company behind the site. */
export function orgNode(): Node {
  return {
    "@type": "Organization",
    "@id": ID.org,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    url: `${SITE.url}/`,
    logo: {
      "@type": "ImageObject",
      "@id": ID.logo,
      url: abs(SITE.logo),
      contentUrl: abs(SITE.logo),
      width: 340,
      height: 117,
      caption: SITE.name,
    },
    email: SITE.email,
    telephone: SITE.phone.tel,
    foundingDate: String(SITE.foundingYear),
    address: postal(HEAD_OFFICE),
    sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.phone.tel,
      email: SITE.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi", "pa"],
      hoursAvailable: HOURS,
    },
  };
}

/** The website. No SearchAction: the site has no search page. */
export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": ID.website,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    inLanguage: "en-IN",
    publisher: REF.org,
  };
}

/**
 * The head office as a MovingCompany (LocalBusiness), matching its Google Business Profile.
 * `full` adds the description, service catalogue and full service area (homepage only);
 * inner pages carry the compact version so every page stays light.
 */
export function businessNode(full = false): Node {
  return {
    "@type": "MovingCompany",
    "@id": ID.business,
    name: "Trans Cargo Packers and Movers Chandigarh",
    alternateName: SITE.name,
    url: `${SITE.url}/`,
    image: [abs("/images/team.webp"), abs("/images/hero.webp")],
    logo: { "@id": ID.logo },
    telephone: SITE.phone.tel,
    email: SITE.email,
    priceRange: "₹4,000 – ₹22,000",
    currenciesAccepted: "INR",
    foundingDate: String(SITE.foundingYear),
    address: postal(HEAD_OFFICE),
    hasMap: mapsLink(HEAD_OFFICE),
    openingHoursSpecification: HOURS,
    parentOrganization: REF.org,
    sameAs,
    areaServed: full
      ? [
          { "@type": "City", name: "Chandigarh" },
          ...ALL_PLACES.map((p) => ({ "@type": "City", name: p.name })),
          { "@type": "State", name: "Punjab" },
          { "@type": "State", name: "Haryana" },
          { "@type": "State", name: "Himachal Pradesh" },
        ]
      : [
          { "@type": "City", name: "Chandigarh" },
          { "@type": "State", name: "Punjab" },
          { "@type": "State", name: "Haryana" },
          { "@type": "State", name: "Himachal Pradesh" },
        ],
    ...(full && {
      description:
        "Packers and movers in Chandigarh offering household shifting, office relocation, packing and moving, car and bike transportation, pet relocation and warehousing across Mohali, Panchkula, Zirakpur, Himachal and Punjab.",
      knowsAbout: [
        "Household shifting",
        "Office relocation",
        "Packing and moving",
        "Car transportation",
        "Bike transportation",
        "Warehousing and storage",
        "Pet relocation",
        "Interstate relocation",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Packers and movers services in Chandigarh",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${abs(s.slug)}#service`,
            name: `${s.title.charAt(0).toUpperCase()}${s.title.slice(1)} in Chandigarh`,
            description: s.description,
            url: abs(s.slug),
            serviceType: s.name,
            provider: REF.business,
            areaServed: { "@type": "City", name: "Chandigarh" },
          },
        })),
      },
    }),
  };
}

/** JSON-LD @graph for the homepage. */
export function homeJsonLd({ title, description }: { title: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      orgNode(),
      businessNode(true),
      websiteNode(),
      {
        "@type": "WebPage",
        "@id": ID.webpage,
        url: `${SITE.url}/`,
        name: title,
        description,
        isPartOf: REF.website,
        about: REF.business,
        mainEntity: REF.business,
        primaryImageOfPage: { "@type": "ImageObject", url: abs("/images/hero.webp"), width: 1536, height: 1024 },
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
  image,
  dateModified,
  extra,
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "FAQPage";
  /** The page's main photo (site path), as primaryImageOfPage. */
  image?: string;
  /** ISO date of the last real content update. */
  dateModified?: string;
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
    ...(image && { primaryImageOfPage: { "@type": "ImageObject", url: abs(image) } }),
    ...(dateModified && { dateModified }),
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

/**
 * ImageObject for an openly licensed photo shown on a page, with the licence details
 * Google uses for image metadata (creator, credit, licence, where to get it).
 */
export function imageNode(path: string, f: FigureData): Node {
  return {
    "@type": "ImageObject",
    "@id": `${abs(path)}#photo-${f.src.split("/").pop()?.replace(/\.\w+$/, "")}`,
    contentUrl: abs(f.src),
    url: abs(f.src),
    width: f.width,
    height: f.height,
    caption: f.caption,
    creator: { "@type": "Person", name: f.credit.author },
    creditText: `${f.credit.author} / Wikimedia Commons`,
    copyrightNotice: f.credit.author,
    license: f.credit.licenseUrl,
    acquireLicensePage: f.credit.sourceUrl,
    isPartOf: { "@id": `${abs(path)}#webpage` },
  };
}

/** Every figure block in a page's sections, as ImageObject nodes. */
export const figureNodes = (path: string, sections: Section[]) =>
  sections.flatMap((s) => s.blocks).flatMap((b) => (b.kind === "figure" ? [imageNode(path, b)] : []));

/**
 * Wrap an inner page's nodes in one @graph, followed by the site entities they point to
 * (Organization, WebSite, head-office MovingCompany), so no @id on the page is left undefined.
 */
export const graph = (...nodes: Node[]) => ({
  "@context": "https://schema.org",
  "@graph": [...nodes, orgNode(), websiteNode(), businessNode()],
});

/** Serialize JSON-LD safely for a <script> tag. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/**
 * BlogPosting for a guide. Author and publisher are the company (defined in the same graph
 * with name, url and logo) until a named author with a profile page is confirmed.
 * The live site published no dates, so datePublished is the date of this version.
 */
export function blogPostingNode({
  path,
  headline,
  description,
  image,
  date,
  section,
}: {
  path: string;
  headline: string;
  description: string;
  image: string;
  date: string;
  section: string;
}): Node {
  return {
    "@type": "BlogPosting",
    "@id": `${abs(path)}#article`,
    headline,
    description,
    image: [abs(image)],
    datePublished: date,
    dateModified: date,
    author: REF.org,
    publisher: REF.org,
    mainEntityOfPage: { "@id": `${abs(path)}#webpage` },
    isPartOf: REF.website,
    articleSection: section,
    inLanguage: "en-IN",
  };
}
