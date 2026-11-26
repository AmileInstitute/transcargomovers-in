import { CITY_PAGES } from "@/content/cities";
import { ROUTE_PAGES, routeName } from "@/content/routes";
import { SERVICE_PAGES } from "@/content/services";
import { REGIONS, cityBySlug } from "@/lib/cities";
import { OG_SIZE, OG_TYPE, ogAlt, ogImage, type OgCard } from "@/lib/og";
import { SERVICES } from "@/lib/site";

/** Share cards for the service, city and route pages (see src/lib/og.tsx). */

function card(slug: string): OgCard | null {
  const path = `/${slug}`;

  const service = SERVICES.find((s) => s.slug === path);
  const serviceContent = SERVICE_PAGES.find((c) => c.slug === path);
  if (service && serviceContent)
    return { eyebrow: "Moving service · Chandigarh tricity", title: serviceContent.h1, photo: service.image };

  const city = cityBySlug(path);
  const cityContent = CITY_PAGES.find((c) => c.slug === path);
  if (city && cityContent) {
    const region = REGIONS.find((r) => r.id === city.region)?.name ?? "";
    return { eyebrow: `${region} · ${city.km} km from Chandigarh`, title: cityContent.h1, photo: cityContent.image.src };
  }

  const route = ROUTE_PAGES.find((c) => c.slug === path);
  if (route) return { eyebrow: `${routeName(route)} · about ${route.km} km`, title: route.h1, photo: route.image.src };
  return null;
}

export function generateStaticParams() {
  return [...SERVICE_PAGES, ...CITY_PAGES, ...ROUTE_PAGES].map((c) => ({ slug: c.slug.slice(1) }));
}

export async function generateImageMetadata({ params }: { params: { slug: string } | Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = card(slug);
  return c ? [{ id: "card", alt: ogAlt(c), size: OG_SIZE, contentType: OG_TYPE }] : [];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = card(slug);
  if (!c) return new Response("Not found", { status: 404 });
  return ogImage(c);
}
