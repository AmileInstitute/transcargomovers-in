import type { Metadata } from "next";
import { BLOG_CONTENT } from "@/content/blog";
import { CITY_PAGES } from "@/content/cities";
import { ROUTE_PAGES } from "@/content/routes";
import { SERVICE_PAGES } from "@/content/services";
import { BLOG_BASE } from "./blog";
import { SERVICES, SITE } from "./site";

type Route = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
  /** ISO date of the last real content change (Google uses lastmod only when it is accurate). */
  lastModified: string;
  /** Main photos on the page (site paths), listed in the image sitemap. */
  images?: string[];
};

/** Last content update of the pages that have no date of their own. Bump it when they change. */
export const SITE_UPDATED = "2026-12-11";

/** Last content update of the service pages. */
export const SERVICES_UPDATED = "2026-12-26";

const serviceImage = (slug: string) => SERVICES.find((s) => s.slug === slug)?.image;

/**
 * Routes that have actually been built. The sitemap is generated from this list, so it
 * can never advertise a 404. Service, city and blog pages are picked up automatically from
 * their content files; add any other page here in the same commit that ships it.
 * Must contain all 68 planned URLs (SITE-PLAN.md).
 */
export const LIVE_ROUTES: Route[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-26", images: ["/images/hero.webp"] },
  ...SERVICE_PAGES.map(
    (p): Route => ({
      path: p.slug,
      priority: 0.9,
      changeFrequency: "monthly",
      lastModified: SERVICES_UPDATED,
      images: [serviceImage(p.slug)].filter((x): x is string => !!x),
    }),
  ),
  ...CITY_PAGES.map(
    (p): Route => ({
      path: p.slug,
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: p.updated ?? SITE_UPDATED,
      images: [p.image.src],
    }),
  ),
  ...ROUTE_PAGES.map(
    (p): Route => ({
      path: p.slug,
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: p.updated,
      images: [p.image.src],
    }),
  ),
  ...(
    [
      ["/location", 0.7],
      ["/request-quote", 0.7],
      ["/room-shifting-in-chandigarh", 0.8],
      ["/packers-and-movers-chandigarh-to-banur", 0.8],
      ["/contact", 0.6],
      ["/about-us", 0.6],
      ["/branches", 0.6],
      ["/faq", 0.6],
      ["/why-choose-us", 0.5],
      ["/working-process", 0.5],
      ["/testimonial", 0.5],
    ] as const
  ).map(([path, priority]): Route => ({ path, priority, changeFrequency: "monthly", lastModified: SITE_UPDATED })),
  {
    path: "/packers-and-movers-chandigarh-to-ambala-city",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-16",
    images: ["/images/truck-side.webp"],
  },
  {
    path: "/packers-and-movers-chandigarh-to-una",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-17",
    images: ["/images/truck-highway.webp"],
  },
  ...(BLOG_CONTENT.length
    ? [
        {
          path: BLOG_BASE,
          priority: 0.6,
          changeFrequency: "weekly",
          lastModified: BLOG_CONTENT.map((p) => p.updated).sort().at(-1) ?? SITE_UPDATED,
        } as Route,
      ]
    : []),
  ...BLOG_CONTENT.map(
    (p): Route => ({
      path: `${BLOG_BASE}/${p.slug}`,
      priority: 0.5,
      changeFrequency: "monthly",
      lastModified: p.updated,
      images: [p.image.src],
    }),
  ),
];

export const absoluteUrl = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;

/**
 * Metadata for a page. Page-level openGraph/twitter objects replace the layout's, so the
 * shared fields are repeated here once for every page.
 *
 * Share images are NOT set here: every page has an opengraph-image route next to it
 * (src/lib/og.tsx), and Next.js adds og:image and twitter:image from that file.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  article,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Blog posts: dates (ISO) and section, written as article:* tags. */
  article?: { published: string; modified: string; section: string };
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "en_IN",
      siteName: SITE.name,
      url,
      title,
      description,
      ...(article && {
        publishedTime: article.published,
        modifiedTime: article.modified,
        section: article.section,
        authors: [`${SITE.url}/about-us`],
      }),
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitterHandle,
      creator: SITE.twitterHandle,
      title,
      description,
    },
  };
}
