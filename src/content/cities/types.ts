import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "../types";

/**
 * Content model for a city page. Each city has one file in this folder, and its
 * `slug` must match a city in src/lib/cities.ts. Everything here should be specific
 * to that place: its localities, housing, access problems and prices. Copy that
 * would read the same for any town belongs on a service page instead.
 */
export type CityContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  /** Answer-first summary under the H1 (plain text, also used in schema). */
  lead: string;
  points: string[];
  image: { src: string; alt: string };
  sections: Section[];
  /** One or two sentences above the links to the service pages. */
  servicesIntro: string;
  faqTitle: string;
  faqs: FaqItem[];
  /** Published local price range in INR (feeds Service schema). */
  priceRange: { low: number; high: number };
};
