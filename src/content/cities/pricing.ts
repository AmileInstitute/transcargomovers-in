import type { PriceRow } from "@/components/page/PriceTable";
import type { Block } from "../types";

/**
 * Indicative charges, taken from the price tables already published on the live
 * site's location pages. Confirm with the owner before launch (SITE-PLAN.md section 8).
 */
export const TRICITY_PRICES: PriceRow[] = [
  { label: "Room or PG shifting", price: "₹1,500 – ₹4,000", note: "Local, a few items or one room" },
  { label: "1 BHK flat", price: "₹3,500 – ₹8,000", note: "Local or within the tricity" },
  { label: "2 or 3 BHK flat", price: "₹6,500 – ₹15,000", note: "Local or within the tricity" },
  { label: "House move to another city", price: "₹9,000 – ₹24,000", note: "Within Punjab, Haryana or Himachal" },
  { label: "Office shifting", price: "₹12,000 – ₹42,000", note: "Local to intercity, by office size" },
  { label: "Car transport", price: "₹4,500 – ₹16,000", note: "To other cities in India" },
  { label: "Bike transport", price: "₹1,500 – ₹5,500", note: "To other cities in India" },
];

export const priceBlock = (city: string, rows: PriceRow[] = TRICITY_PRICES): Block => ({
  kind: "price",
  caption: `Packers and movers charges in ${city}`,
  labelHeading: "Type of move",
  rows,
  footnote:
    "Indicative 2026 prices. The exact cost depends on the volume of goods, distance, floor and lift access, and is confirmed in a written quote before you book.",
});
