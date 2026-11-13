import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Everything is open to every crawler. AI search and assistant bots are also named one by
 * one: being read and quoted by ChatGPT, Claude, Perplexity, Gemini, Copilot and Apple
 * Intelligence is a source of enquiries for a local service business, and nothing on the
 * site is private. A bot that matches a named group ignores the `*` group, so each group
 * repeats the same rule. (No "Host:" line: only Yandex ever read it.)
 */
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_BOTS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
