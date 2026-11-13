import { BLOG_CONTENT } from "@/content/blog";
import { CITY_PAGES } from "@/content/cities";
import { SERVICE_PAGES } from "@/content/services";
import { BLOG_POSTS, postPath } from "@/lib/blog";
import { REGIONS, cityBySlug } from "@/lib/cities";
import { HEAD_OFFICE, HOME_DESCRIPTION, SITE, officeAddress } from "@/lib/site";

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI assistants and answer
 * engines. Built from the same data as the pages, so it never lists a page that does not
 * exist. Google does not use it; some AI tools do, and it costs nothing to serve.
 */

const abs = (path: string) => `${SITE.url}${path}`;
const line = (title: string, path: string, note: string) => `- [${title}](${abs(path)}): ${note}`;

function body() {
  const services = SERVICE_PAGES.map((p) => line(p.h1, p.slug, p.metaDescription));

  const cities = REGIONS.flatMap((r) => {
    const pages = CITY_PAGES.filter((p) => cityBySlug(p.slug)?.region === r.id);
    return pages.length ? [`\n### ${r.name}\n`, ...pages.map((p) => line(p.h1, p.slug, p.metaDescription))] : [];
  });

  const guides = BLOG_POSTS.flatMap((post) => {
    const c = BLOG_CONTENT.find((x) => x.slug === post.slug);
    return c ? [line(c.h1, postPath(post), c.metaDescription)] : [];
  });

  return [
    `# ${SITE.name}`,
    "",
    `> ${HOME_DESCRIPTION}`,
    "",
    `Packers and movers based in Chandigarh, India, since ${SITE.foundingYear}. Head office: ${officeAddress(HEAD_OFFICE)}. Phone and WhatsApp: ${SITE.phone.display}. Email: ${SITE.email}. Local offices in Zirakpur, Kharar, Patiala and Firozpur (addresses on ${abs("/branches")}). Prices on the site are indicative; every move gets a free survey and a written quote.`,
    "",
    "## Main pages",
    "",
    line("Packers and movers in Chandigarh", "/", "Services, local charges by home size, service areas and FAQs."),
    line("Request a free quote", "/request-quote", "Send addresses, floors and dates for a written quote."),
    line("Contact", "/contact", "Phone, WhatsApp, email and the head office."),
    line("Offices", "/branches", "Every office with its address, phone and map."),
    line("Service areas", "/location", "All towns served, grouped by region."),
    line("Moving FAQ", "/faq", "Charges, booking, packing, insurance, claims, vehicles, storage and pets."),
    line("How a move works", "/working-process", "Enquiry, survey, quote, packing, transport, delivery."),
    line("About us", "/about-us", "The company, its offices and how it works."),
    "",
    "## Services",
    "",
    ...services,
    "",
    "## Packers and movers by town",
    ...cities,
    "",
    "## Moving guides",
    "",
    ...guides,
    "",
  ].join("\n");
}

export function GET() {
  return new Response(body(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
