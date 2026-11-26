/**
 * Internal linking engine. Every contextual link between money pages is built here,
 * so anchors stay varied and a link can never point at a page that does not exist.
 *
 * Rules (see SITE-PLAN.md section 4):
 * - A city page links to its geographic neighbours only, each with a different anchor.
 * - City <-> service links are composed from the service's `inCity` templates, so the
 *   anchor names both the service and the place ("bike transport from Mohali").
 * - Other pages (hub, service, blog) draw from the anchors not reserved for neighbours.
 */

import { CITIES, cityBySlug, type City } from "./cities";
import { SERVICES, type Service } from "./site";

export type TextLink = { href: string; text: string };

/** Small stable string hash, so the same source page always gets the same anchor. */
const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

/** City pages that link to `target` as a neighbour. */
const inbound = (target: City) => CITIES.filter((c) => c.near.includes(target.slug));

const must = (slug: string): City => {
  const city = cityBySlug(slug);
  if (!city) throw new Error(`links: unknown city slug "${slug}"`);
  return city;
};

/** City page -> its neighbour cities. Each source page receives its own anchor for the target. */
export function neighbourLinks(city: City): TextLink[] {
  return city.near.map((slug) => {
    const target = must(slug);
    return { href: target.slug, text: target.anchors[inbound(target).indexOf(city)] };
  });
}

/** Any non-city page (hub, service, blog) -> a city page. */
export function cityLink(target: City, from: string): TextLink {
  const spare = target.anchors.slice(inbound(target).length);
  return { href: target.slug, text: spare[hash(from) % spare.length] };
}

/**
 * Company pages that link to every service. Each one gets its own anchor from the
 * service's bank (in this order), so no two of them use the same wording.
 */
const HUB_PAGES = ["/location", "/about-us", "/contact", "/testimonial", "/why-choose-us", "/working-process"];

/**
 * Any page -> a service page, using the service's own anchor bank.
 * Each of the other service pages gets its own anchor; every other source page
 * (hub, city, blog) draws from the anchors left over.
 */
export function serviceLink(service: Service, from: string): TextLink {
  const others = SERVICES.filter((s) => s !== service);
  const i = others.findIndex((s) => s.slug === from);
  if (i >= 0) return { href: service.slug, text: service.anchors[i] };
  const spare = service.anchors.slice(others.length);
  const h = HUB_PAGES.indexOf(from);
  if (h >= 0) return { href: service.slug, text: spare[h] };
  // Blog posts and other pages: the anchors left after the hub pages, when there are any.
  const pool = spare.length > HUB_PAGES.length ? spare.slice(HUB_PAGES.length) : spare;
  return { href: service.slug, text: pool[hash(from) % pool.length] };
}

const fill = (template: string, city: City) => template.replace("{city}", city.name);

/** City page -> every service ("bike transport from Mohali"). */
export function serviceLinksForCity(city: City): TextLink[] {
  const ci = CITIES.indexOf(city);
  return SERVICES.map((s, si) => ({
    href: s.slug,
    text: fill(s.inCity[(ci + si) % s.inCity.length], city),
  }));
}

/** Service page -> city pages ("office relocation in Panchkula"). Never the same wording as the reverse link. */
export function cityLinksForService(service: Service, cities: City[]): TextLink[] {
  const si = SERVICES.indexOf(service);
  return cities.map((c) => ({
    href: c.slug,
    text: fill(service.inCity[(CITIES.indexOf(c) + si + 2) % service.inCity.length], c),
  }));
}

/**
 * Route page -> every service ("car transport from Chandigarh to Kangra"). The anchor
 * names the whole route, so it can never repeat a city page's or a hub page's wording.
 */
const ON_ROUTE: Record<string, string> = {
  "/household-shifting-services": "house shifting from {from} to {to}",
  "/office-shifting-services": "office relocation from {from} to {to}",
  "/packing-moving-services": "packing services for a {from} to {to} move",
  "/car-transportation-services": "car transport from {from} to {to}",
  "/bike-transportation-services": "bike transport from {from} to {to}",
  "/warehousing-services": "storage during a {from} to {to} move",
  "/pet-moving-services": "pet relocation from {from} to {to}",
};

export function serviceLinksForRoute(from: string, to: City): TextLink[] {
  return SERVICES.map((s) => ({
    href: s.slug,
    text: ON_ROUTE[s.slug].replace("{from}", from).replace("{to}", to.name),
  }));
}

/** Capitalise the first letter of an anchor used at the start of a line. */
export const sentenceCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------ */
/* Build-time checks: a mistake in the data fails the build, not SEO.  */
/* ------------------------------------------------------------------ */

function validate() {
  const problems: string[] = [];
  const slugs = new Set(CITIES.map((c) => c.slug));
  if (slugs.size !== CITIES.length) problems.push("duplicate city slug");

  for (const c of CITIES) {
    for (const n of c.near) {
      if (!slugs.has(n)) problems.push(`${c.slug}: neighbour "${n}" is not a city`);
      if (n === c.slug) problems.push(`${c.slug}: lists itself as a neighbour`);
    }
    if (new Set(c.anchors).size !== c.anchors.length) problems.push(`${c.slug}: duplicate anchor`);
    const need = inbound(c).length + 1;
    if (c.anchors.length < need) {
      problems.push(`${c.slug}: needs at least ${need} anchors (has ${c.anchors.length})`);
    }
  }
  for (const s of SERVICES) {
    if (new Set(s.anchors).size !== s.anchors.length) problems.push(`${s.slug}: duplicate anchor`);
    const need = SERVICES.length - 1 + HUB_PAGES.length;
    if (s.anchors.length < need) {
      problems.push(`${s.slug}: needs at least ${need} anchors (has ${s.anchors.length})`);
    }
    if (s.inCity.length < 4) problems.push(`${s.slug}: needs 4 inCity templates`);
    if (s.inCity.some((t) => !t.includes("{city}"))) problems.push(`${s.slug}: inCity template without {city}`);
    if (!ON_ROUTE[s.slug]) problems.push(`${s.slug}: no route-page anchor in ON_ROUTE`);
  }
  if (problems.length) throw new Error(`Internal link data is invalid:\n- ${problems.join("\n- ")}`);
}

validate();
