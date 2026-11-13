import type { ReactNode } from "react";
import type { PriceRow } from "@/components/page/PriceTable";

/**
 * Building blocks shared by service pages and city pages. Body copy is JSX so that
 * paragraphs can carry contextual links (use <A href>); anything that also feeds
 * structured data (FAQ answers, meta) stays a plain string in the page content type.
 */

export type Block =
  | { kind: "text"; body: ReactNode[] }
  | { kind: "checklist"; title?: string; items: ReactNode[] }
  | { kind: "cards"; items: { title: string; text: ReactNode }[] }
  | { kind: "steps"; items: { title: string; text: ReactNode }[] }
  | { kind: "table"; caption: string; head: string[]; rows: string[][]; footnote?: string }
  | {
      kind: "price";
      caption: string;
      labelHeading: string;
      rows: PriceRow[];
      footnote?: string;
    }
  | { kind: "note"; title: string; body: ReactNode }
  | ({ kind: "climate" } & ClimateData)
  | ({ kind: "figure" } & FigureData)
  | ({ kind: "route" } & RouteData);

/** Monthly climate normals for a town, drawn as two small charts (temperature, rainfall). */
export type ClimateData = {
  /** Town the page is about. */
  place: string;
  /** Weather station the numbers come from (may be a nearby town). */
  station: string;
  source: { label: string; href: string };
  /** Mean daily maximum and minimum temperature, °C, January to December. */
  max: number[];
  min: number[];
  /** Mean monthly rainfall/precipitation, mm, January to December. */
  rain: number[];
  /** Named periods shown under the months, e.g. snow or monsoon. Months are 1 to 12. */
  seasons?: { label: string; months: number[] }[];
  /** One or two sentences under the charts that say what the numbers mean for a move. */
  takeaway?: string;
};

/** A photo with a visible credit (used for openly licensed photos of a town). */
export type FigureData = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  credit: { author: string; license: string; licenseUrl: string; sourceUrl: string };
};

/** The road from Chandigarh to a town, as a strip of stops with distances. */
export type RouteData = {
  caption: string;
  /** Cumulative road distance from Chandigarh, in km. The first stop is Chandigarh (0). */
  stops: { name: string; km: number; note?: string }[];
  footnote?: string;
};

export type Section = {
  /** Used for the #anchor and the "On this page" links. */
  id: string;
  /** Short label for the "On this page" strip. */
  nav: string;
  title: string;
  intro?: ReactNode;
  blocks: Block[];
};
