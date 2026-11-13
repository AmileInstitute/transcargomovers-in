import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Everything is open to every crawler, including AI search bots (GPTBot, OAI-SearchBot,
 * ClaudeBot, PerplexityBot, Google-Extended): being quoted in AI answers is a source of
 * enquiries for a local service business. Nothing on the site is private.
 * (No "Host:" line: only Yandex ever read it, and it has dropped it too.)
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
