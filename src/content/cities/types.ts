import type { FaqItem } from "@/components/page/FaqList";
import type { FigureData, Section } from "../types";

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
  h1: string;
  /** Answer-first summary under the H1 (plain text, also used in schema). */
  lead: string;
  points: string[];
  /**
   * Hero photo. A photo of the town itself carries `credit` (openly licensed, shown
   * under the image and in ImageObject schema) plus its size and a caption.
   */
  image: { src: string; alt: string; focus?: string } & Partial<Pick<FigureData, "credit" | "width" | "height" | "caption">>;
  sections: Section[];
  /** One or two sentences above the links to the service pages. */
  servicesIntro: string;
  faqTitle: string;
  faqs: FaqItem[];
  /** Published local price range in INR (feeds Service schema). Leave out where no prices are published. */
  priceRange?: { low: number; high: number };
  /** Other towns this page also serves (added to areaServed in the Service schema), e.g. Kalka on /pinjore. */
  alsoServes?: string[];
  /** ISO date of this page's last real content change. Defaults to SITE_UPDATED (sitemap lastmod, llms-full.txt). */
  updated?: string;
};
