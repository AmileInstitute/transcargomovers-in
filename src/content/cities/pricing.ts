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

/*
 * Himachal towns: each table copies the figures published on that town's live
 * location page (checked 2026-11-13). Towns whose live page had no prices get a
 * cost-factor table instead (see `hillCostFactors`). Confirm with the owner before launch.
 */
const row = (label: string, price: string, note: string): PriceRow => ({ label, price, note });

export const SHIMLA_PRICES: PriceRow[] = [
  row("Room shifting", "₹3,000 – ₹6,500", "Within Shimla"),
  row("1 BHK home", "₹5,000 – ₹10,000", "Within Shimla"),
  row("2 BHK home", "₹8,000 – ₹16,000", "Within Shimla"),
  row("3 BHK home", "₹12,000 – ₹25,000", "Within Shimla"),
  row("Office shifting", "₹10,000 – ₹40,000+", "By office size"),
  row("Car transport", "₹6,000 – ₹14,000", "Shimla to Delhi"),
  row("Bike transport", "₹2,500 – ₹7,000", "By distance"),
];

export const SOLAN_PRICES: PriceRow[] = [
  row("Room shifting", "₹2,500 – ₹6,000", "Within Solan"),
  row("1 BHK home", "₹4,000 – ₹9,000", "Within Solan"),
  row("2 BHK home", "₹7,000 – ₹15,000", "Within Solan"),
];

export const BADDI_PRICES: PriceRow[] = [
  row("Room shifting", "₹2,500 – ₹6,000", "Within the BBN area"),
  row("1 BHK home", "₹4,500 – ₹9,000", "Within the BBN area"),
  row("2 BHK home", "₹7,000 – ₹15,000", "Within the BBN area"),
  row("3 BHK home", "₹11,000 – ₹24,000", "Within the BBN area"),
  row("Office shifting", "₹9,000 – ₹40,000+", "By office size"),
  row("Car transport", "₹4,500 – ₹14,000", "To other cities"),
  row("Bike transport", "₹2,000 – ₹7,000", "To other cities"),
];

export const NALAGARH_PRICES: PriceRow[] = [
  row("Room shifting", "₹2,500 – ₹5,500", "Within Nalagarh"),
  row("1 BHK home", "₹4,000 – ₹9,000", "Within Nalagarh"),
  row("2 BHK home", "₹7,000 – ₹16,000", "Within Nalagarh"),
  row("3 BHK home", "₹11,000 – ₹24,000", "Within Nalagarh"),
];

export const MANDI_PRICES: PriceRow[] = [
  row("Room shifting", "₹2,500 – ₹6,000", "Within Mandi"),
  row("1 BHK home", "₹4,500 – ₹9,500", "Within Mandi"),
  row("2 BHK home", "₹7,500 – ₹16,000", "Within Mandi"),
  row("3 BHK home", "₹12,000 – ₹25,000", "Within Mandi"),
  row("Office shifting", "₹10,000 – ₹45,000+", "By office size"),
  row("Car transport", "₹5,000 – ₹15,000", "To other cities"),
  row("Bike transport", "₹2,500 – ₹7,500", "To other cities"),
];

export const MANALI_PRICES: PriceRow[] = [
  row("Room shifting", "₹1,500 – ₹3,000", "Within Kullu or Manali"),
  row("Household, local", "₹4,000 – ₹7,000", "Within Manali"),
  row("Full household, long distance", "₹12,000 – ₹35,000", "From or to Manali"),
  row("Small office, 5 to 10 desks", "₹6,000 – ₹15,000", "Local move"),
  row("Bike transport, local", "From ₹1,800", "Within the valley"),
  row("Bike transport, long distance", "From ₹3,500", "To other cities"),
];

/** For towns without published prices: what a hill move's cost is built from. */
export const hillCostFactors = (city: string): Block => ({
  kind: "table",
  caption: `What decides the cost of a move in ${city}`,
  head: ["Factor", "How it affects the price"],
  rows: [
    ["Volume of goods", "Decides the size of the vehicle and the number of packers."],
    ["Distance and route", "Hill roads take longer per kilometre than the plains, so the same distance costs more."],
    ["Access at the house", "Steps, a steep path or a lane too narrow for a truck mean goods are carried by hand."],
    ["Floors", "Stairs take more people and time than a lift."],
    ["Season", "Monsoon and snow months may need a spare day in the plan."],
    ["Add-ons", "Car or bike transport, storage and unpacking are priced separately."],
  ],
});

export const DHARAMSHALA_PRICES: PriceRow[] = [
  row("Room shifting", "₹3,000 – ₹8,000", "Within Dharamshala"),
  row("1 BHK flat", "₹6,000 – ₹15,000", "Within Dharamshala"),
  row("2 or 3 BHK home", "₹12,000 – ₹30,000", "Within Dharamshala"),
  row("Office shifting", "₹15,000 – ₹50,000+", "By office size"),
  row("Car transport", "₹5,000 – ₹18,000", "To other cities"),
  row("Bike transport", "₹2,500 – ₹7,000", "To other cities"),
];

export const PALAMPUR_PRICES: PriceRow[] = [
  row("Household, local", "₹3,000 – ₹8,000", "Within Palampur"),
  row("Household, to another city", "₹10,000 – ₹40,000+", "By distance and volume"),
];

/*
 * Punjab and Haryana towns (checked 2026-11-13). Patiala copies the table on the
 * live /patiala page. Ambala Cantt and Firozpur published no table, so they get a
 * cost-factor table (`plainsCostFactors`) and only the figures the live page states.
 */
export const PATIALA_PRICES: PriceRow[] = [
  row("Room shifting", "₹1,500 – ₹4,000", "Within Patiala"),
  row("1 BHK flat", "₹3,000 – ₹7,000", "Within Patiala"),
  row("2 or 3 BHK flat", "₹6,000 – ₹14,000", "Within Patiala"),
  row("Household, to another city", "₹8,000 – ₹20,000", "Within Punjab, e.g. Patiala to Chandigarh"),
  row("Office shifting", "₹10,000 – ₹35,000", "Local to intercity, by office size"),
  row("Car transport", "₹4,000 – ₹15,000", "To other cities in India"),
  row("Bike transport", "₹1,500 – ₹5,000", "To other cities in India"),
];

/** For plains towns without a published table: what the cost of a move is built from. */
export const plainsCostFactors = (city: string, distance: string): Block => ({
  kind: "table",
  caption: `What decides the cost of a move in ${city}`,
  head: ["Factor", "How it affects the price"],
  rows: [
    ["Volume of goods", "Decides the size of the truck and the number of packers. A free survey gives the real figure."],
    ["Distance", distance],
    ["Packing", "Fragile items, glassware, electronics and large furniture take more material and time to pack safely."],
    ["Access at both ends", "Floors without a lift, and lanes a truck cannot enter, add carrying time and people."],
    ["Timing", "Night loading where trucks are barred by day, and a spare day in the monsoon, are planned into the quote."],
    ["Add-ons", "Car or bike transport, storage, and unpacking at the new home are priced separately."],
  ],
});
