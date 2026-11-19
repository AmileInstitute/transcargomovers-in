import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "../types";

/**
 * Content model for a blog post. One file per post in this folder; `slug` must match a
 * post in src/lib/blog.ts exactly (the live site's slug, commas and all).
 *
 * Writing rules (SITE-PLAN.md section 6 and 4):
 * - `lead` answers the search question in the first two or three sentences.
 * - The first contextual link in the body goes to the post's `target` money page,
 *   inside the first section. Then 1 or 2 related posts and at most 1 more money page.
 * - Facts only from sources listed in the comment at the top of the file. Prices only
 *   where the site already publishes them.
 */
/** A section of a post: an H2 with blocks under it (no "On this page" label needed). */
export type BlogSection = Omit<Section, "nav">;

export type BlogContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Answer-first summary under the H1 (plain text, also the schema description fallback). */
  lead: string;
  /** One or two sentences for the card on the blog index. */
  excerpt: string;
  /**
   * Last real update, shown on the post and its card: "YYYY-MM-DDTHH:mm:ss+05:30" (India time),
   * or a plain "YYYY-MM-DD" when the time is unknown (then only the date is shown).
   */
  updated: string;
  image: { src: string; alt: string };
  sections: BlogSection[];
  faqTitle?: string;
  faqs?: FaqItem[];
};
