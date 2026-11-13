import type { MetadataRoute } from "next";
import { LIVE_ROUTES, absoluteUrl } from "@/lib/seo";

/**
 * Generated from LIVE_ROUTES (src/lib/seo.ts), which lists only pages that are built,
 * so the sitemap never advertises a 404. Each URL carries its own lastmod and its main
 * photo (image sitemap), so Google can find the town and service photos for Image search.
 */

/** Next.js writes <loc> as given, so XML special characters (one blog slug has "&") are escaped here. */
const xmlEscape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default function sitemap(): MetadataRoute.Sitemap {
  return LIVE_ROUTES.map((r) => ({
    url: xmlEscape(absoluteUrl(r.path)),
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
    ...(r.images?.length && { images: r.images.map((src) => xmlEscape(absoluteUrl(src))) }),
  }));
}
