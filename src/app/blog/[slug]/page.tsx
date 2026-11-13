import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/page/BlogArticle";
import { BLOG_CONTENT } from "@/content/blog";
import { BLOG_POSTS, postPath } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

/**
 * Blog posts, at the live site's exact URLs. Some slugs contain "," "&" or "--";
 * params may arrive percent-encoded, so they are decoded before the lookup.
 */

const WRITTEN = new Set(BLOG_CONTENT.map((c) => c.slug));

const find = (raw: string) => {
  let slug = raw;
  try {
    slug = decodeURIComponent(raw);
  } catch {}
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const content = BLOG_CONTENT.find((c) => c.slug === slug);
  return post && content ? { post, content } : null;
};

/** Fully static: unknown slugs return a real 404 (see src/app/[slug]/page.tsx). */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return BLOG_CONTENT.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = find(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.content.metaTitle,
    description: page.content.metaDescription,
    path: postPath(page.post),
    type: "article",
    article: { published: page.content.updated, modified: page.content.updated, section: page.post.category },
  });
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  return <BlogArticle post={page.post} content={page.content} written={WRITTEN} />;
}
