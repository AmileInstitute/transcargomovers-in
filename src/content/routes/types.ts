import type { CityContent } from "../cities/types";

/**
 * Content model for a route page ("packers and movers Chandigarh to Kangra"): one
 * move from Chandigarh to one town. It uses the same blocks and layout as a city
 * page, but the copy is about the trip itself: charges for that distance, transit
 * time, the road, packing for it, and the paperwork. Local detail about the town
 * (its streets, areas and weather) stays on the town's own city page, which the
 * route page links to, so the two pages never compete for the same search.
 */
export type RouteContent = CityContent & {
  /** Where the move starts. */
  from: string;
  /** City page of the destination. Must be a city in src/lib/cities.ts. */
  to: string;
  /** Approximate road distance in km (OG card, llms.txt). */
  km: number;
  /** ISO date of the last real content change (sitemap lastmod, llms.txt). */
  updated: string;
};
