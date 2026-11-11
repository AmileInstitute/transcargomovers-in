import type { MetadataRoute } from "next";
import { LIVE_ROUTES, absoluteUrl } from "@/lib/seo";

/**
 * Generated from LIVE_ROUTES (src/lib/seo.ts), which lists only pages that are built,
 * so the sitemap never advertises a 404. Add each new page there when it ships.
 */
const LAST_MODIFIED = "2026-11-11";

export default function sitemap(): MetadataRoute.Sitemap {
  return LIVE_ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: LAST_MODIFIED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
