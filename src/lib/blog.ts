/**
 * Blog map. Slugs are copied character-for-character from the live site
 * (including commas, "&" and double hyphens), never "clean them up".
 *
 * `target` is the one money page each post exists to support: its first contextual
 * link goes there. `also` is an optional second money page. See SITE-PLAN.md section 5.
 *
 * Titles here are working titles. Final titles are set when the posts are rewritten
 * (Phase 6), after checking Search Console for what each post already ranks for.
 */

export const BLOG_CATEGORIES = [
  "Costs and planning",
  "Packing and claims",
  "Tricity guides",
  "Himachal guides",
  "Work and transfers",
  "Storage",
] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogPost = {
  slug: string;
  title: string;
  target: string;
  also?: string;
  category: BlogCategory;
};

export const BLOG_BASE = "/blog";

export const BLOG_POSTS: BlogPost[] = [
  /* Chandigarh: cost and planning */
  {
    slug: "what-does-it-actually-cost-to-hire-packers-and-movers-in-chandigarh",
    category: "Costs and planning",
    title: "Packers and Movers Charges in Chandigarh: Real Costs",
    target: "/",
  },
  {
    slug: "moving-on-a-budget--shifting-in-chandigarh-under-rupees-10000",
    category: "Costs and planning",
    title: "Moving on a Budget: Chandigarh Shifting Under Rs 10,000",
    target: "/household-shifting-services",
  },
  {
    slug: "trusted-packers-in-chandigarh-for-reliable-shifting-services-at-best-price",
    category: "Costs and planning",
    title: "Trusted Packers and Movers in Chandigarh at Best Price",
    target: "/",
  },
  {
    slug: "top-10-things-to-do-before-hiring-packers-and-movers-in-chandigarh",
    category: "Costs and planning",
    title: "10 Things to Do Before Hiring Packers in Chandigarh",
    target: "/request-quote",
  },
  {
    slug: "how-to-get-the-best-quote-from-packers-and-movers-near-you",
    category: "Costs and planning",
    title: "How to Get the Best Quote from Packers and Movers Near You",
    target: "/request-quote",
  },
  {
    slug: "local-vs-intercity-same-day-packers-and-movers-chandigarh",
    category: "Costs and planning",
    title: "Local vs Intercity Same Day Packers and Movers Chandigarh",
    target: "/",
  },
  {
    slug: "reasons-why-moving-during-the-off-season-in-chandigarh-saves-your-money",
    category: "Costs and planning",
    title: "Why Off-Season Moving in Chandigarh Saves You Money",
    target: "/request-quote",
  },
  {
    slug: "we-moved-a-3bhk-in-chandigarh-in-one-day-here-is-how",
    category: "Costs and planning",
    title: "We Moved a 3BHK in Chandigarh in One Day: Here Is How",
    target: "/household-shifting-services",
  },
  {
    slug: "best-sectors-in-chandigarh-for-families-students",
    category: "Costs and planning",
    title: "Best Sectors in Chandigarh for Families and Students",
    target: "/",
    also: "/mohali",
  },
  {
    slug: "packers-and-movers-chandigarh-vs-diy-shifting-cost-and-safety",
    category: "Costs and planning",
    title: "Packers and Movers Chandigarh vs DIY Shifting: Cost & Safety",
    target: "/",
    also: "/household-shifting-services",
  },

  /* Packing how-tos */
  {
    slug: "how-to-pack-and-move-a-full-kitchen-without-breaking-anything",
    category: "Packing and claims",
    title: "How to Pack and Move a Kitchen Without Breaking Anything",
    target: "/packing-moving-services",
  },
  {
    slug: "how-to-safely-pack-and-transport-your-tv-and-home-theatre-system",
    category: "Packing and claims",
    title: "How to Safely Pack and Move Your TV and Home Theatre",
    target: "/packing-moving-services",
  },
  {
    slug: "how-to-pack-clothes-efficiently-for-a-house-move-trans-cargo-movers",
    category: "Packing and claims",
    title: "How to Pack Clothes Efficiently for a House Move",
    target: "/packing-moving-services",
  },
  {
    slug: "how-to-pack-books,-documents,-and-important-files-for-a-move",
    category: "Packing and claims",
    title: "How to Pack Books, Documents, and Important Files for a Move",
    target: "/office-shifting-services",
  },
  {
    slug: "how-to-move-plants-during-relocation-dos-and-donts",
    category: "Packing and claims",
    title: "How to Move Plants During Relocation: Dos and Don'ts",
    target: "/household-shifting-services",
  },
  {
    slug: "how-to-file-a-claim-if-goods-are-damaged-during-shifting",
    category: "Packing and claims",
    title: "How to File a Claim if Goods Are Damaged During Shifting",
    target: "/household-shifting-services",
    also: "/faq",
  },

  /* Tricity */
  {
    slug: "local-shifting-packers-and-movers-in-mohali-vs-chandigarh-which-is-better",
    category: "Tricity guides",
    title: "Packers and Movers in Mohali vs Chandigarh: Which Is Better",
    target: "/mohali",
  },
  {
    slug: "where-to-shift-mohali-zirakpur-or-panchkula-rent-sectors-moving-tips",
    category: "Tricity guides",
    title: "Where to Shift: Mohali, Zirakpur or Panchkula? Rent & Tips",
    target: "/",
    also: "/mohali",
  },
  {
    slug: "truck-no-entry-timings-house-shifting-chandigarh-mohali-zirakpur",
    category: "Tricity guides",
    title: "Truck No-Entry Timings for House Shifting in Chandigarh Tricity",
    target: "/",
    also: "/zirakpur",
  },
  {
    slug: "e-way-bill-household-goods-chandigarh-mohali-panchkula",
    category: "Tricity guides",
    title: "E-Way Bill for Household Shifting: Chandigarh, Mohali, Panchkula",
    target: "/",
    also: "/household-shifting-services",
  },
  {
    slug: "weekend-office-move-chandigarh-it-park",
    category: "Tricity guides",
    title: "Weekend Office Move in Chandigarh IT Park: 48-Hour Plan",
    target: "/office-shifting-services",
    also: "/mohali",
  },
  {
    slug: "shifting-office-chandigarh-to-mohali-gst-new-registration",
    category: "Tricity guides",
    title: "Shifting Office From Chandigarh to Mohali: GST Registration",
    target: "/office-shifting-services",
    also: "/mohali",
  },
  {
    slug: "shifting-shop-showroom-chandigarh-sector-market",
    category: "Tricity guides",
    title: "Shop Shifting in Chandigarh Sector Market: Night-Move Plan",
    target: "/office-shifting-services",
  },
  {
    slug: "packers-and-movers-panchkula-reviews-and-charges-2026",
    category: "Tricity guides",
    title: "Packers and Movers Panchkula Reviews and Charges 2026",
    target: "/panchkula",
  },
  {
    slug: "top-10-packers-and-movers-in-panchkula",
    category: "Tricity guides",
    title: "Top 10 Packers and Movers in Panchkula",
    target: "/panchkula",
  },
  {
    slug: "packers-and-movers-price-in-zirakpur-trusted-movers-since-2018",
    category: "Tricity guides",
    title: "Packers and Movers Price in Zirakpur",
    target: "/zirakpur",
  },
  {
    slug: "why-choosing-the-best-packes-and-movers-in-zirakpur-matters",
    category: "Tricity guides",
    title: "Why Choosing the Best Packers and Movers in Zirakpur Matters",
    target: "/zirakpur",
  },
  {
    slug: "how-much-do-packers-and-movers-charge-in-dhakoli-zirakpur",
    category: "Tricity guides",
    title: "How Much Do Packers and Movers Charge in Dhakoli Zirakpur",
    target: "/dhakoli",
  },
  {
    slug: "why-bike-transportation-in-dera-bassi-needs-its-own-plan",
    category: "Tricity guides",
    title: "Why Bike Transportation in Dera Bassi Needs Its Own Plan",
    target: "/bike-transportation-services",
    also: "/dera-bassi",
  },
  {
    slug: "packers-and-movers-cost-in-pinjore-kalka-rate-guide",
    category: "Tricity guides",
    title: "Packers and Movers Cost in Pinjore & Kalka 2026: 1 BHK & 2 BHK Rates",
    target: "/pinjore",
    also: "/panchkula",
  },
  {
    slug: "pinjore-kalka-townships-house-shifting-checklist",
    category: "Tricity guides",
    title: "Pinjore, Kalka & Townships House Shifting Checklist",
    target: "/pinjore",
    also: "/packing-moving-services",
  },

  /* Himachal */
  {
    slug: "best-packers-and-movers-services-in-dharamshala-charges,-process-&-tips-2026",
    category: "Himachal guides",
    title: "Packers and Movers in Dharamshala: Charges & Tips 2026",
    target: "/dharamshala",
  },
  {
    slug: "packers-and-movers-in-kangra-complete-guide-to-household-shifting-services",
    category: "Himachal guides",
    title: "Packers and Movers in Kangra: Household Shifting Guide",
    target: "/kangra",
  },
  {
    slug: "packers-and-movers-in-nalagarh--a-complete-relocation-guide",
    category: "Himachal guides",
    title: "Packers and Movers in Nalagarh: A Complete Relocation Guide",
    target: "/nalagarh",
  },
  {
    slug: "relocating-to-baddi-with-transcargo-packers-and-movers-baddi",
    category: "Himachal guides",
    title: "Relocating to Baddi with Transcargo Packers and Movers Baddi",
    target: "/baddi",
  },
  {
    slug: "best-time-to-move-to-kullu-manali-apple-season",
    category: "Himachal guides",
    title: "Best Time to Shift House to Manali or Kullu: Month Guide",
    target: "/kullu",
    also: "/manali",
  },
  {
    slug: "retiring-from-chandigarh-to-the-hills-renting-buying-moving",
    category: "Himachal guides",
    title: "Retiring From Chandigarh to the Hills: Rent, Buy and Move",
    target: "/palampur",
    also: "/dharamshala",
  },
  {
    slug: "himachal-entry-tax-house-shifting-truck",
    category: "Himachal guides",
    title: "Himachal Entry Tax on a House-Shifting Truck (2026-27)",
    target: "/household-shifting-services",
    also: "/manali",
  },
  {
    slug: "chandigarh-se-shimla-manali-shifting-pahadi-raaston-moving-guide",
    category: "Himachal guides",
    title: "Chandigarh se Shimla/Manali Shifting: Pahadi Raaston Guide",
    target: "/",
    also: "/solan",
  },
  {
    slug: "pinjore-se-solan-shimla-parwanoo-shifting-hill-road-moving-guide",
    category: "Himachal guides",
    title: "Pinjore se Solan, Shimla & Parwanoo Shifting: Hill Road Guide",
    target: "/pinjore",
    also: "/dharampur",
  },

  /* Work and transfers */
  {
    slug: "moving-household-goods-to-leh-ladakh-posting",
    category: "Work and transfers",
    title: "Moving Household Goods to Leh for a Posting: Road Windows",
    target: "/household-shifting-services",
    also: "/manali",
  },

  /* Storage */
  {
    slug: "flat-possession-delayed-where-to-keep-household-goods",
    category: "Storage",
    title: "Flat Possession Delayed? Where to Keep Your Household Goods",
    target: "/warehousing-services",
    also: "/new-chandigarh",
  },
];

export const postPath = (p: BlogPost) => `${BLOG_BASE}/${p.slug}`;

/** Posts that support a given money page (used for "Related guides" blocks). */
export const postsFor = (path: string) => BLOG_POSTS.filter((p) => p.target === path || p.also === path);

/**
 * Href of a post, looked up by the start of its slug. Throws at build time if no
 * post (or more than one) matches, so body copy can never link to a missing guide.
 */
export function blogHref(slugStart: string) {
  const matches = BLOG_POSTS.filter((p) => p.slug.startsWith(slugStart));
  if (matches.length !== 1) throw new Error(`blogHref("${slugStart}") matched ${matches.length} posts`);
  return postPath(matches[0]);
}

/** "Related guides" links for a money page: every post whose target (or second target) is that page. */
export const postLinksFor = (path: string) => postsFor(path).map((p) => ({ href: postPath(p), text: p.title }));
