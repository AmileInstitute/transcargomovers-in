import type { MetadataRoute } from "next";
import { ALL_PLACES, COMPANY_LINKS, SERVICES, SITE } from "@/lib/site";

/**
 * Only the homepage exists in this build. Service, location and company
 * routes are listed so the sitemap is ready the moment those pages ship
 * (same slugs as the live site). Remove any route that will not be rebuilt.
 */
const LAST_MODIFIED = "2026-11-10";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: `${SITE.url}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, "weekly"),
    ...SERVICES.map((s) => entry(s.slug, 0.9)),
    ...ALL_PLACES.map((p) => entry(p.slug, 0.8)),
    ...COMPANY_LINKS.map((l) => entry(l.href, l.href === "/blog" ? 0.7 : 0.6, l.href === "/blog" ? "weekly" : "monthly")),
  ];
}
