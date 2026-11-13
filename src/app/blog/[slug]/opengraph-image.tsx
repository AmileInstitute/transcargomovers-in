import { BLOG_CONTENT } from "@/content/blog";
import { BLOG_POSTS } from "@/lib/blog";
import { OG_SIZE, OG_TYPE, ogAlt, ogImage, type OgCard } from "@/lib/og";

/** Share cards for blog posts (see src/lib/og.tsx). Slugs may arrive percent-encoded. */

function card(raw: string): OgCard | null {
  let slug = raw;
  try {
    slug = decodeURIComponent(raw);
  } catch {}
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const content = BLOG_CONTENT.find((c) => c.slug === slug);
  return post && content ? { eyebrow: `Moving guide · ${post.category}`, title: content.h1, photo: content.image.src } : null;
}

export function generateStaticParams() {
  return BLOG_CONTENT.map((c) => ({ slug: c.slug }));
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
