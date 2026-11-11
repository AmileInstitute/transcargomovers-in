import type { Metadata } from "next";
import { CITY_PAGES } from "@/content/cities";
import { SERVICE_PAGES } from "@/content/services";
import { SITE } from "./site";

type Route = { path: string; priority: number; changeFrequency: "weekly" | "monthly" };

/**
 * Routes that have actually been built. The sitemap is generated from this list, so it
 * can never advertise a 404. Service and city pages are picked up automatically from their
 * content files; add any other page here in the same commit that ships it.
 * Before the domain switch this must contain all 68 planned URLs (SITE-PLAN.md).
 */
export const LIVE_ROUTES: Route[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  ...SERVICE_PAGES.map((p): Route => ({ path: p.slug, priority: 0.9, changeFrequency: "monthly" })),
  ...CITY_PAGES.map((p): Route => ({ path: p.slug, priority: 0.8, changeFrequency: "monthly" })),
  { path: "/location", priority: 0.7, changeFrequency: "monthly" },
];

export const absoluteUrl = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;

/**
 * Metadata for an inner page. Page-level openGraph/twitter objects replace the
 * layout's, so the shared fields are repeated here once for every page.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type, locale: "en_IN", siteName: SITE.name, url, title, description },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitterHandle,
      creator: SITE.twitterHandle,
      title,
      description,
    },
  };
}
