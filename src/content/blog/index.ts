import { baddiGuide } from "./baddi";
import { beforeHiring } from "./before-hiring";
import { bestQuote } from "./best-quote";
import { booksDocuments } from "./books";
import { budgetMove } from "./budget";
import { oneDay3bhk } from "./case-3bhk";
import { chandigarhShimlaManali } from "./chandigarh-shimla-manali";
import { clothesPacking } from "./clothes";
import { costGuide } from "./cost-guide";
import { damageClaim } from "./damage-claim";
import { deraBassiBike } from "./dera-bassi-bike";
import { dhakoliCharges } from "./dhakoli";
import { dharamshalaGuide } from "./dharamshala";
import { eWayBillHousehold } from "./e-way-bill";
import { himachalEntryTax } from "./himachal-entry-tax";
import { itParkOfficeMove } from "./it-park-office-move";
import { kangraGuide } from "./kangra";
import { kitchenPacking } from "./kitchen";
import { kulluManaliBestTime } from "./kullu-manali-best-time";
import { lehLadakhPosting } from "./leh-ladakh-posting";
import { localVsIntercity } from "./local-vs-intercity";
import { mohaliVsChandigarh } from "./mohali-vs-chandigarh";
import { mohaliZirakpurPanchkula } from "./mohali-zirakpur-panchkula";
import { truckNoEntryTimings } from "./truck-no-entry-timings";
import { nalagarhGuide } from "./nalagarh";
import { officeMoveGst } from "./office-move-gst";
import { offSeason } from "./off-season";
import { packersVsDiy } from "./packers-vs-diy";
import { panchkulaCharges } from "./panchkula-charges";
import { panchkulaChoose } from "./panchkula-top10";
import { pinjoreKalkaChecklist } from "./pinjore-kalka-checklist";
import { pinjoreKalkaCost } from "./pinjore-kalka-cost";
import { pinjoreShimlaHillGuide } from "./pinjore-shimla-hill-guide";
import { movingPlants } from "./plants";
import { possessionDelayedStorage } from "./possession-delayed-storage";
import { retireToTheHills } from "./retire-to-the-hills";
import { bestSectors } from "./sectors";
import { shopShifting } from "./shop-shifting";
import { trustedMovers } from "./trusted";
import { tvPacking } from "./tv";
import type { BlogContent } from "./types";
import { zirakpurPrice } from "./zirakpur-price";
import { zirakpurSociety } from "./zirakpur-society";

/**
 * Every blog post that has been written. A post exists (and is in the sitemap) as soon as it is
 * listed here. Order follows the blog map in src/lib/blog.ts; the index page sorts by that map anyway.
 */
export const BLOG_CONTENT: BlogContent[] = [
  /* Costs and planning */
  costGuide,
  budgetMove,
  trustedMovers,
  beforeHiring,
  bestQuote,
  localVsIntercity,
  offSeason,
  oneDay3bhk,
  bestSectors,
  packersVsDiy,

  /* Packing and claims */
  kitchenPacking,
  tvPacking,
  clothesPacking,
  booksDocuments,
  movingPlants,
  damageClaim,

  /* Tricity guides */
  mohaliVsChandigarh,
  mohaliZirakpurPanchkula,
  truckNoEntryTimings,
  eWayBillHousehold,
  itParkOfficeMove,
  officeMoveGst,
  shopShifting,
  panchkulaCharges,
  panchkulaChoose,
  zirakpurPrice,
  zirakpurSociety,
  dhakoliCharges,
  deraBassiBike,
  pinjoreKalkaCost,
  pinjoreKalkaChecklist,

  /* Himachal guides */
  dharamshalaGuide,
  kangraGuide,
  nalagarhGuide,
  baddiGuide,
  kulluManaliBestTime,
  retireToTheHills,
  himachalEntryTax,
  chandigarhShimlaManali,
  pinjoreShimlaHillGuide,

  /* Work and transfers */
  lehLadakhPosting,

  /* Storage */
  possessionDelayedStorage,
];

/* Build-time guard: every written post must match exactly one slug in the blog map, once. */
{
  const seen = new Set<string>();
  for (const c of BLOG_CONTENT) {
    if (seen.has(c.slug)) throw new Error(`Blog post listed twice: ${c.slug}`);
    seen.add(c.slug);
  }
}
