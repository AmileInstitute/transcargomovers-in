import { cityBySlug } from "@/lib/cities";
import { chandigarhToDeraBassi } from "./chandigarh-to-dera-bassi";
import { chandigarhToKangra } from "./chandigarh-to-kangra";
import { chandigarhToPatiala } from "./chandigarh-to-patiala";
import type { RouteContent } from "./types";

/**
 * Every route page that has been written, nearest first. A page exists (and is in the
 * sitemap) as soon as it is listed here.
 */
export const ROUTE_PAGES: RouteContent[] = [chandigarhToDeraBassi, chandigarhToPatiala, chandigarhToKangra];

/** Route pages that end in a given town (for links from that town's page). */
export const routesTo = (citySlug: string) => ROUTE_PAGES.filter((r) => r.to === citySlug);

/** Short name of a route, e.g. "Chandigarh to Kangra". */
export const routeName = (r: RouteContent) => `${r.from} to ${cityBySlug(r.to)?.name ?? r.to}`;

/* Build-time guard: unique slugs, and every destination is a real city page. */
{
  const seen = new Set<string>();
  for (const r of ROUTE_PAGES) {
    if (seen.has(r.slug)) throw new Error(`Route page listed twice: ${r.slug}`);
    seen.add(r.slug);
    if (!cityBySlug(r.to)) throw new Error(`Route ${r.slug}: destination "${r.to}" is not a city`);
  }
}
