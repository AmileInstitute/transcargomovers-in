import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "../types";

/**
 * Content model for a service page. Each service has one file in this folder.
 * Sections are built from the shared blocks in ../types.
 */

export type ServiceContent = {
  /** Must equal the slug in SERVICES (site.ts). */
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  /** Answer-first summary shown under the H1 (plain text, also used in schema). */
  lead: string;
  /** Three or four short proof points under the hero buttons. */
  points: string[];
  sections: Section[];
  /** City pages this service links to, in order. */
  cities: { title: string; intro: string; slugs: string[] };
  faqTitle: string;
  faqs: FaqItem[];
  /** Published price range in INR, only where real figures exist (feeds Service schema). */
  priceRange?: { low: number; high: number };
};
