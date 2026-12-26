import { isValidElement, type ReactNode } from "react";
import type { FaqItem } from "@/components/page/FaqList";
import { BLOG_CONTENT } from "@/content/blog";
import type { BlogContent } from "@/content/blog/types";
import { CITY_PAGES } from "@/content/cities";
import * as aboutPage from "@/content/pages/about-us";
import * as branchesPage from "@/content/pages/branches";
import * as contactPage from "@/content/pages/contact";
import * as faqPage from "@/content/pages/faq";
import * as locationPage from "@/content/pages/location";
import * as ambalaCityRoutePage from "@/content/pages/packers-and-movers-chandigarh-to-ambala-city";
import * as banurRoutePage from "@/content/pages/packers-and-movers-chandigarh-to-banur";
import * as unaRoutePage from "@/content/pages/packers-and-movers-chandigarh-to-una";
import * as quotePage from "@/content/pages/request-quote";
import * as testimonialPage from "@/content/pages/testimonial";
import * as whyPage from "@/content/pages/why-choose-us";
import * as processPage from "@/content/pages/working-process";
import { ROUTE_PAGES, routeName } from "@/content/routes";
import { SERVICE_PAGES } from "@/content/services";
import type { Block, Section } from "@/content/types";
import { BLOG_CATEGORIES, BLOG_POSTS, postPath } from "./blog";
import { BRANCHES, branchForPage } from "./branches";
import { CITIES, REGIONS, cityBySlug, citiesIn } from "./cities";
import { LIVE_ROUTES, SERVICES_UPDATED, SITE_UPDATED } from "./seo";
import {
  CHANDIGARH_AREAS,
  FAQS,
  HEAD_OFFICE,
  HOME_DESCRIPTION,
  INTERCITY_PRICING,
  PRICE_FACTORS,
  PRICING,
  PROCESS,
  RELOCATION_STANDARDS,
  SERVICES,
  SITE,
  STATS,
  TESTIMONIALS,
  WHY_US,
  officeAddress,
} from "./site";

/**
 * Plain-text (Markdown) versions of the site for AI assistants and answer engines,
 * following llmstxt.org:
 *
 * - /llms.txt       a short, curated map: who we are, key facts, and every page with a one-line summary.
 * - /llms-full.txt  the full text of every page in one file, in the same order.
 *
 * Both are built from the same content files as the pages themselves, so they can never
 * drift from what the site says or list a page that does not exist.
 */

const abs = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;
const clean = (s: string) => s.replace(/\s+/g, " ").trim();

/* ------------------------------------------------------------------ */
/* JSX copy -> Markdown                                                */
/* ------------------------------------------------------------------ */

/** Turn body copy (strings, fragments, <A href> links) into one line of Markdown. */
export function md(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(md).join("");
  if (isValidElement<{ children?: ReactNode; href?: unknown }>(node)) {
    const { children, href } = node.props;
    const text = md(children);
    if (typeof href === "string") {
      if (href.startsWith("#")) return text;
      const url = href.startsWith("/") ? abs(href) : href;
      return `[${text}](${url})`;
    }
    return text;
  }
  return "";
}

const line = (node: ReactNode) => clean(md(node));
const cell = (s: string) => clean(s).replace(/\|/g, "\\|");

function table(head: string[], rows: string[][]) {
  return [
    `| ${head.map(cell).join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`),
  ].join("\n");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function blockMd(b: Block): string {
  switch (b.kind) {
    case "text":
      return b.body.map(line).join("\n\n");
    case "checklist":
      return [b.title ? `**${b.title}**` : "", ...b.items.map((i) => `- ${line(i)}`)].filter(Boolean).join("\n");
    case "cards":
      return b.items.map((i) => `- **${clean(i.title)}**: ${line(i.text)}`).join("\n");
    case "steps":
      return b.items.map((i, n) => `${n + 1}. **${clean(i.title)}**: ${line(i.text)}`).join("\n");
    case "table":
      return [`**${b.caption}**`, table(b.head, b.rows), b.footnote ? `_${clean(b.footnote)}_` : ""].filter(Boolean).join("\n\n");
    case "price":
      return [
        `**${b.caption}**`,
        table([b.labelHeading, "Price", "Notes"], b.rows.map((r) => [r.label, r.price, r.note ?? ""])),
        b.footnote ? `_${clean(b.footnote)}_` : "",
      ]
        .filter(Boolean)
        .join("\n\n");
    case "note":
      return `> **${clean(b.title)}**: ${line(b.body)}`;
    case "climate":
      return [
        `**Weather in ${b.place} through the year** (monthly averages${b.station !== b.place ? ` at ${b.station}, the nearest weather station` : ""})`,
        table(
          ["Month", "Average high (°C)", "Average low (°C)", "Rainfall (mm)"],
          MONTHS.map((m, i) => [m, String(b.max[i]), String(b.min[i]), String(b.rain[i])]),
        ),
        b.seasons?.length ? `Seasons: ${b.seasons.map((s) => `${s.label} (${s.months.map((n) => MONTHS[n - 1]).join(", ")})`).join("; ")}.` : "",
        b.takeaway ? clean(b.takeaway) : "",
        `Source: [${b.source.label}](${b.source.href})`,
      ]
        .filter(Boolean)
        .join("\n\n");
    case "figure":
      return `_Photo: ${clean(b.caption)} (${b.credit.author}, ${b.credit.license})._`;
    case "route":
      return [
        `**${b.caption}**`,
        b.stops.map((s) => `${s.name} (${s.km} km${s.note ? `, ${s.note}` : ""})`).join(" → "),
        b.footnote ? `_${clean(b.footnote)}_` : "",
      ]
        .filter(Boolean)
        .join("\n\n");
  }
}

function sectionsMd(sections: Section[] | Omit<Section, "nav">[]) {
  return sections
    .map((s) => [`### ${clean(s.title)}`, s.intro ? line(s.intro) : "", ...s.blocks.map(blockMd)].filter(Boolean).join("\n\n"))
    .join("\n\n");
}

function faqsMd(faqs: FaqItem[] | undefined, title = "Frequently asked questions") {
  if (!faqs?.length) return "";
  return [`### ${title}`, ...faqs.map((f) => `**Q: ${clean(f.q)}**\n\nA: ${clean(f.a)}`)].join("\n\n");
}

/* ------------------------------------------------------------------ */
/* One document per page                                               */
/* ------------------------------------------------------------------ */

type Doc = {
  path: string;
  title: string;
  /** One-line summary (the page's meta description). */
  summary: string;
  updated: string;
  body: string;
};

function doc(d: Doc) {
  return [
    `## ${clean(d.title)}`,
    `URL: ${abs(d.path)}\nSummary: ${clean(d.summary)}\nLast updated: ${d.updated}`,
    d.body,
  ]
    .filter(Boolean)
    .join("\n\n");
}

const points = (p?: string[]) => (p?.length ? `Key points: ${p.join("; ")}.` : "");

function homeDoc(): Doc {
  return {
    path: "/",
    title: "Packers and Movers Chandigarh — Trusted Since 2018",
    summary: HOME_DESCRIPTION,
    updated: "2026-12-17",
    body: [
      `Since ${SITE.foundingYear}, insured home shifting, office relocation, car and bike transport and storage across Chandigarh tricity. Local shifting from ₹4,000 — free quote, no hidden charges.`,
      `In numbers: ${STATS.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(", ")}.`,
      "### Services",
      SERVICES.map((s) => `- [${s.title}](${abs(s.slug)}): ${clean(s.description)}`).join("\n"),
      "### Local shifting charges in the Chandigarh tricity",
      table(["Home size", "Typical price", "Notes"], PRICING.map((p) => [p.size, p.local, p.note])),
      "### Room, office, intercity & vehicle shifting charges from Chandigarh",
      table(["Route / service", "Estimated cost", "Notes"], INTERCITY_PRICING.map((p) => [p.size, p.local, p.note])),
      `What changes the price: ${PRICE_FACTORS.join("; ")}.`,
      "_Indicative prices. The final figure is confirmed in a written quote after a free survey._",
      "### How a move works",
      PROCESS.map((p, i) => `${i + 1}. **${p.title}**: ${p.text}`).join("\n"),
      "### Why customers choose Trans Cargo",
      WHY_US.map((w) => `- **${w.title}**: ${w.text}`).join("\n"),
      "### Packing materials, fleet, GST bills & safety checks",
      RELOCATION_STANDARDS.map((s) => `- **${s.title}**: ${s.text}`).join("\n"),
      "### Chandigarh sectors we serve",
      CHANDIGARH_AREAS.join(", "),
      "### Areas we serve",
      REGIONS.map((r) => `- **${r.name}**: ${citiesIn(r.id).map((c) => `[${c.name}](${abs(c.slug)})`).join(", ")}`).join("\n"),
      "### What customers say",
      TESTIMONIALS.map((t) => `> "${t.text}" (${t.name})`).join("\n\n"),
      faqsMd(FAQS, "Questions about moving with Trans Cargo"),
    ].join("\n\n"),
  };
}

function serviceDocs(): Doc[] {
  return SERVICE_PAGES.map((c) => ({
    path: c.slug,
    title: c.h1,
    summary: c.metaDescription,
    updated: SERVICES_UPDATED,
    body: [
      c.lead,
      points(c.points),
      sectionsMd(c.sections),
      `### ${clean(c.cities.title)}`,
      clean(c.cities.intro),
      c.cities.slugs
        .map((s) => cityBySlug(s))
        .filter((x) => !!x)
        .map((x) => `- [${x.name}](${abs(x.slug)}) (${x.km} km from Chandigarh)`)
        .join("\n"),
      faqsMd(c.faqs, c.faqTitle),
    ]
      .filter(Boolean)
      .join("\n\n"),
  }));
}

function cityDocs(): Doc[] {
  const ordered = REGIONS.flatMap((r) => citiesIn(r.id))
    .map((city) => ({ city, c: CITY_PAGES.find((p) => p.slug === city.slug) }))
    .filter((x) => !!x.c);
  return ordered.map(({ city, c }) => {
    const content = c!;
    const branch = branchForPage(city.slug);
    const region = REGIONS.find((r) => r.id === city.region)?.name;
    return {
      path: city.slug,
      title: content.h1,
      summary: content.metaDescription,
      updated: content.updated ?? SITE_UPDATED,
      body: [
        `Region: ${region}. Distance from Chandigarh: about ${city.km} km by road.`,
        content.lead,
        points(content.points),
        branch
          ? `### Our office in ${city.name}\n\n${branch.name}, ${branch.address}. Phone: ${branch.phone.display}. Google profile and directions: ${branch.mapsUrl}`
          : "",
        sectionsMd(content.sections),
        `### Moving services available in ${city.name}`,
        clean(content.servicesIntro),
        SERVICES.map((s) => `- [${s.title}](${abs(s.slug)})`).join("\n"),
        faqsMd(
          branch
            ? [
                {
                  q: `Do you have an office in ${city.name}?`,
                  a: `Yes. Our local office is ${branch.name}, ${branch.address}. Visit or call ${branch.phone.display} for a free survey and a written quote.`,
                },
                ...content.faqs,
              ]
            : content.faqs,
          content.faqTitle,
        ),
      ]
        .filter(Boolean)
        .join("\n\n"),
    };
  });
}

function routeDocs(): Doc[] {
  return [
    ...ROUTE_PAGES.map((c) => ({
      path: c.slug,
      title: c.h1,
      summary: c.metaDescription,
      updated: c.updated,
      body: [
        `Route: ${routeName(c)}, about ${c.km} km by road. Town page: [${cityBySlug(c.to)?.name}](${abs(c.to)}).`,
        c.lead,
        points(c.points),
        sectionsMd(c.sections),
        `### Moving services on this route`,
        clean(c.servicesIntro),
        SERVICES.map((s) => `- [${s.title}](${abs(s.slug)})`).join("\n"),
        faqsMd(c.faqs, c.faqTitle),
      ]
        .filter(Boolean)
        .join("\n\n"),
    })),
    infoDoc(banurRoutePage, [points(banurRoutePage.POINTS)], banurRoutePage.FAQ_TITLE),
    {
      ...infoDoc(ambalaCityRoutePage, [points(ambalaCityRoutePage.POINTS)], ambalaCityRoutePage.FAQ_TITLE),
      updated: "2026-12-16",
    },
    {
      ...infoDoc(unaRoutePage, [points(unaRoutePage.POINTS)], unaRoutePage.FAQ_TITLE),
      updated: "2026-12-17",
    },
  ];
}

type InfoModule = {
  PATH: string;
  DESCRIPTION: string;
  H1: ReactNode;
  LEAD: ReactNode;
  SECTIONS?: Section[];
  FAQS?: FaqItem[];
};

function infoDoc(m: InfoModule, extra: string[] = [], faqTitle?: string): Doc {
  return {
    path: m.PATH,
    title: line(m.H1),
    summary: m.DESCRIPTION,
    updated: SITE_UPDATED,
    body: [line(m.LEAD), ...extra, m.SECTIONS ? sectionsMd(m.SECTIONS) : "", faqsMd(m.FAQS, faqTitle)].filter(Boolean).join("\n\n"),
  };
}

function companyDocs(): Doc[] {
  const offices = [
    `### Head office: Manimajra, Chandigarh\n\n${SITE.name}, ${officeAddress(HEAD_OFFICE)}. Phone and WhatsApp: ${SITE.phone.display}. Email: ${SITE.email}. Phone answered 24/7.`,
    ...BRANCHES.map(
      (b) =>
        `### Branch office: ${b.area}\n\n${b.name}, ${b.address}. Phone: ${b.phone.display}. Serves: ${branchesPage
          .branchAreas(b)
          .join(", ")}. Google profile and directions: ${b.mapsUrl}`,
    ),
  ];

  const areas = REGIONS.map((r) =>
    [
      `### ${r.heading}`,
      clean(r.intro),
      citiesIn(r.id)
        .map((c) => `- [${c.name}](${abs(c.slug)}): about ${c.km} km from Chandigarh. ${clean(c.areas)}`)
        .join("\n"),
    ].join("\n\n"),
  );

  const faqGroups = faqPage.GROUPS.map((g) =>
    [`### ${g.title}`, ...g.items.map((q) => `**Q: ${clean(q.q)}**\n\nA: ${clean(q.a)} More: [${q.more.text}](${abs(q.more.href)})`)].join("\n\n"),
  );

  return [
    infoDoc(aboutPage, [`In numbers: ${STATS.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(", ")}.`], "Questions about Trans Cargo"),
    infoDoc(whyPage),
    infoDoc(processPage),
    infoDoc(locationPage, areas, "Questions about our service areas"),
    infoDoc(branchesPage, offices),
    infoDoc(contactPage, [
      "### Ways to reach us",
      contactPage.METHODS.map((c) => `- **${c.label}**: ${c.value} (${c.note})`).join("\n"),
    ]),
    infoDoc(quotePage),
    infoDoc(testimonialPage, [
      "### What customers told us",
      TESTIMONIALS.map((t) => `> "${t.text}" (${t.name})`).join("\n\n"),
      "### Read our reviews on Google",
      testimonialPage.GOOGLE_LINKS.map((l) => `- ${l.label}: ${l.href}`).join("\n"),
    ]),
    { ...infoDoc(faqPage, faqGroups) },
  ];
}

function blogDocs(): Doc[] {
  const posts = BLOG_POSTS.flatMap((p) => {
    const c = BLOG_CONTENT.find((x) => x.slug === p.slug);
    return c ? [{ p, c }] : [];
  });
  const index: Doc = {
    path: "/blog",
    title: "Moving guides from the Trans Cargo team",
    summary: "Shifting costs, packing how-tos, damage claims, and local guides for the Chandigarh tricity and Himachal towns.",
    updated: posts.map((x) => x.c.updated).sort().at(-1) ?? SITE_UPDATED,
    body: BLOG_CATEGORIES.map((cat) =>
      [`### ${cat}`, posts.filter((x) => x.p.category === cat).map((x) => `- [${x.c.h1}](${abs(postPath(x.p))}): ${clean(x.c.excerpt)}`).join("\n")].join("\n\n"),
    ).join("\n\n"),
  };
  const post = ({ p, c }: { p: (typeof BLOG_POSTS)[number]; c: BlogContent }): Doc => ({
    path: postPath(p),
    title: c.h1,
    summary: c.metaDescription,
    updated: c.updated,
    body: [`Category: ${p.category}. By the Trans Cargo team.`, c.lead, sectionsMd(c.sections), faqsMd(c.faqs, c.faqTitle)].filter(Boolean).join("\n\n"),
  });
  return [index, ...posts.map(post)];
}

/** Every page, in site order: home, services, towns by region, routes, company pages, guides. */
export const allDocs = (): Doc[] => [homeDoc(), ...serviceDocs(), ...cityDocs(), ...routeDocs(), ...companyDocs(), ...blogDocs()];

/* ------------------------------------------------------------------ */
/* The two files                                                       */
/* ------------------------------------------------------------------ */

/** Facts an answer engine is most often asked about a moving company. Every line is on the site. */
function keyFacts() {
  const local = PRICING.filter((p) => !p.size.startsWith("Intercity"));
  return [
    `- Business: ${SITE.name} (also "Trans Cargo Packers and Movers Chandigarh", "TCPM"), packers and movers founded in Chandigarh, India, in ${SITE.foundingYear}.`,
    `- Head office: ${officeAddress(HEAD_OFFICE)}.`,
    `- Phone and WhatsApp: ${SITE.phone.display} (answered 24/7). Email: ${SITE.email}.`,
    `- Branch offices: ${BRANCHES.map((b) => b.area).join("; ")}. Addresses and phone numbers: ${abs("/branches")}.`,
    `- Services: ${SERVICES.map((s) => s.name.toLowerCase()).join(", ")}.`,
    `- Service area: Chandigarh (${CHANDIGARH_AREAS.join(", ")}) plus ${CITIES.length} towns in the tricity, Himachal Pradesh, Punjab and Haryana, and moves to 100+ cities across India.`,
    `- Local shifting charges in the tricity (indicative): ${local.map((p) => `${p.size} ${p.local}`).join("; ")}. Room shifting from ₹1,500; intercity from ₹8,000; Chandigarh to Delhi NCR 1 BHK ₹8,000 – ₹18,000. A free survey, written quote, GST invoice and transit insurance are available on every move.`,
    "- Booking: 3 to 7 days ahead for a local move, about 2 weeks for long distance; same-day moves when a crew is free. No minimum size of move.",
    `- Track record: ${STATS.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(", ")}.`,
    `- Quote: ${abs("/request-quote")} or call/WhatsApp ${SITE.phone.display}.`,
  ].join("\n");
}

const entry = (title: string, path: string, note: string) => `- [${clean(title)}](${abs(path)}): ${clean(note)}`;

export function llmsTxt() {
  const docs = allDocs();
  const byPath = (p: string) => docs.find((d) => d.path === p)!;
  const company = ["/about-us", "/why-choose-us", "/working-process", "/testimonial"];

  return [
    `# ${SITE.name}`,
    "",
    `> ${HOME_DESCRIPTION}`,
    "",
    "Packers and movers in Chandigarh, India. This file lists every page on the site with a one-line summary. The full text of all pages is in a single file: " +
      `${abs("/llms-full.txt")}. Prices are indicative; every move gets a free survey and a written quote.`,
    "",
    "Key facts:",
    "",
    keyFacts(),
    "",
    "## Main pages",
    "",
    entry("Packers and movers in Chandigarh (home)", "/", byPath("/").summary),
    entry("Service areas", "/location", byPath("/location").summary),
    entry("Request a free quote", "/request-quote", byPath("/request-quote").summary),
    entry("Contact", "/contact", byPath("/contact").summary),
    entry("Offices and branches", "/branches", byPath("/branches").summary),
    entry("Moving FAQ", "/faq", byPath("/faq").summary),
    "",
    "## Services",
    "",
    ...SERVICE_PAGES.map((p) => entry(p.h1, p.slug, p.metaDescription)),
    "",
    // One H2 per region (llmstxt.org sections are H2 headings followed by a link list).
    ...REGIONS.flatMap((r) => [
      `## Packers and movers in ${r.name === "Chandigarh tricity" ? "the Chandigarh tricity" : r.name}`,
      "",
      ...citiesIn(r.id).map((c) => {
        const summary = byPath(c.slug).summary;
        return entry(byPath(c.slug).title, c.slug, /km from Chandigarh/.test(summary) ? summary : `${c.km} km from Chandigarh. ${summary}`);
      }),
      "",
    ]),
    ...(ROUTE_PAGES.length
      ? [
          "## Moving routes from Chandigarh",
          "",
          ...ROUTE_PAGES.map((r) => entry(r.h1, r.slug, r.metaDescription)),
          entry(banurRoutePage.H1, banurRoutePage.PATH, banurRoutePage.DESCRIPTION),
          entry(ambalaCityRoutePage.H1, ambalaCityRoutePage.PATH, ambalaCityRoutePage.DESCRIPTION),
          entry(unaRoutePage.H1, unaRoutePage.PATH, unaRoutePage.DESCRIPTION),
          "",
        ]
      : []),
    "## About the company",
    "",
    ...company.map((p) => entry(byPath(p).title, p, byPath(p).summary)),
    "",
    "## Moving guides",
    "",
    ...BLOG_POSTS.flatMap((p) => {
      const c = BLOG_CONTENT.find((x) => x.slug === p.slug);
      return c ? [entry(c.h1, postPath(p), c.metaDescription)] : [];
    }),
    "",
    "## Optional",
    "",
    entry("Full text of every page", "/llms-full.txt", `All ${LIVE_ROUTES.length} pages as Markdown in one file, for loading the whole site at once.`),
    entry("Guides index", "/blog", byPath("/blog").summary),
    entry("XML sitemap", "/sitemap.xml", "Every URL with its last-modified date."),
    "",
  ].join("\n");
}

export function llmsFullTxt() {
  const docs = allDocs();
  return [
    `# ${SITE.name}: full site content`,
    "",
    `> ${HOME_DESCRIPTION}`,
    "",
    `This file holds the complete text of all ${docs.length} pages of ${SITE.url}, as Markdown, in site order: home, services, towns by region, routes from Chandigarh, company pages, then moving guides. Each page starts with a level-2 heading, its URL, a one-line summary and its last-updated date. A shorter index is at ${abs("/llms.txt")}.`,
    "",
    "Key facts:",
    "",
    keyFacts(),
    "",
    ...docs.flatMap((d) => ["---", "", doc(d), ""]),
  ].join("\n");
}
