import type { FaqItem } from "@/components/page/FaqList";
import { BRANCHES, type Branch } from "@/lib/branches";
import { cityBySlug } from "@/lib/cities";
import { SITE } from "@/lib/site";

/**
 * Content of /branches: metadata, headline, sections and FAQs. The page file
 * (src/app/branches/page.tsx) lays it out; /llms-full.txt reads the same data.
 */

/*
 * The one page that lists every office together. Elsewhere a branch's NAP appears only
 * on its own location pages (see src/lib/branches.ts); the owner approved this page as
 * the exception on 2026-11-13.
 */
export const PATH = "/branches";

export const TITLE = "Trans Cargo Offices: Chandigarh, Zirakpur, Kharar, Patiala";

export const DESCRIPTION =
  "Addresses, phone numbers and maps for all Trans Cargo Packers and Movers offices: Manimajra (Chandigarh), Dhakoli (Zirakpur), Kharar, Patiala and Firozpur.";

export const CRUMBS = [{ name: "Branches", path: PATH }];

export const branchAreas = (b: Branch) =>
  b.pages.map((p) => cityBySlug(p)?.name).filter((n): n is string => !!n);

export const FAQS: FaqItem[] = [
  {
    q: "Which Trans Cargo office should I contact?",
    a: `Contact the office nearest the home or office you are moving out of, because that team will do the survey and the packing. For a move that starts anywhere else, call the head office in Manimajra on ${SITE.phone.display}.`,
  },
  {
    q: "Can I visit a branch without an appointment?",
    a: "You can, but please call first. Our teams are often out on surveys and moves, and a quick call makes sure someone is at the office to sit down with you.",
  },
  {
    q: "Are the branch offices part of Trans Cargo?",
    a: "Yes. They are Trans Cargo's own local offices, each listed under the Trans Cargo name on Google Maps with the address and phone number shown on this page. Use those details, or the head office number, to make sure you are dealing with us.",
  },
];

/** The page's H1 and the answer-first lead under it. */
export const H1 = "Our offices in Chandigarh, Zirakpur, Kharar, Patiala and Firozpur";

export const LEAD = `Trans Cargo has ${BRANCHES.length + 1} offices: the head office in Manimajra, Chandigarh, and local branches in Dhakoli (Zirakpur), Kharar, Patiala and Firozpur. Each team can survey your home and give you a written quote.`;
