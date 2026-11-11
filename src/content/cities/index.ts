import { deraBassi } from "./dera-bassi";
import { dhakoli } from "./dhakoli";
import { kharar } from "./kharar";
import { mohali } from "./mohali";
import { newChandigarh } from "./new-chandigarh";
import { panchkula } from "./panchkula";
import { pinjore } from "./pinjore";
import type { CityContent } from "./types";
import { zirakpur } from "./zirakpur";

/** Every city page that has been written. A page exists as soon as it is listed here. */
export const CITY_PAGES: CityContent[] = [
  mohali,
  panchkula,
  zirakpur,
  kharar,
  newChandigarh,
  dhakoli,
  deraBassi,
  pinjore,
];
