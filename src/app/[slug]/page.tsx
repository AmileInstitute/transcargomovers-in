import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityPage from "@/components/page/CityPage";
import RoutePage from "@/components/page/RoutePage";
import ServicePage from "@/components/page/ServicePage";
import { CITY_PAGES } from "@/content/cities";
import type { CityContent } from "@/content/cities/types";
import { ROUTE_PAGES } from "@/content/routes";
import type { RouteContent } from "@/content/routes/types";
import { SERVICE_PAGES } from "@/content/services";
import type { ServiceContent } from "@/content/services/types";
import { cityBySlug, type City } from "@/lib/cities";
import { pageMetadata } from "@/lib/seo";
import { SERVICES, type Service } from "@/lib/site";

/**
 * Top-level money pages that share a layout: service pages, city pages and route pages.
 * Slugs are fixed by the live site (e.g. /household-shifting-services, /mohali), which is
 * why they sit at the root instead of under /services or /locations. Route pages
 * (/packers-and-movers-chandigarh-to-kangra) are new and follow the same pattern.
 */

type Found =
  | { kind: "service"; service: Service; content: ServiceContent }
  | { kind: "city"; city: City; content: CityContent }
  | { kind: "route"; content: RouteContent };

const find = (slug: string): Found | null => {
  const path = `/${slug}`;

  const service = SERVICES.find((s) => s.slug === path);
  const serviceContent = SERVICE_PAGES.find((c) => c.slug === path);
  if (service && serviceContent) return { kind: "service", service, content: serviceContent };

  const city = cityBySlug(path);
  const cityContent = CITY_PAGES.find((c) => c.slug === path);
  if (city && cityContent) return { kind: "city", city, content: cityContent };

  const routeContent = ROUTE_PAGES.find((c) => c.slug === path);
  if (routeContent) return { kind: "route", content: routeContent };

  return null;
};

/**
 * Every page on this route is fully static. For a slug that was not prerendered, Next.js
 * then waits for the render instead of streaming a shell first, so notFound() below
 * returns a real 404 status (a streamed "soft 404" would answer 200 with a noindex tag).
 */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return [...SERVICE_PAGES, ...CITY_PAGES, ...ROUTE_PAGES].map((c) => ({ slug: c.slug.slice(1) }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = find(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.content.metaTitle,
    description: page.content.metaDescription,
    path: `/${slug}`,
  });
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  if (page.kind === "service") return <ServicePage service={page.service} content={page.content} />;
  if (page.kind === "city") return <CityPage city={page.city} content={page.content} />;
  return <RoutePage content={page.content} />;
}
