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
  | { kind: "note"; title: string; body: ReactNode };

export type Section = {
  /** Used for the #anchor and the "On this page" links. */
  id: string;
  /** Short label for the "On this page" strip. */
  nav: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  blocks: Block[];
};
