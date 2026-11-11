import Link from "next/link";
import type { ComponentProps } from "react";
import type { Block } from "@/content/types";
import { CheckIcon } from "@/components/icons";
import PriceTable from "./PriceTable";

/** Inline contextual link for body copy. */
export function A(props: ComponentProps<typeof Link>) {
  return (
    <Link
      className="font-medium text-ink underline decoration-accent/50 decoration-[1.5px] underline-offset-[3px] transition-colors hover:text-accent hover:decoration-accent"
      {...props}
    />
  );
}

/** Generic data table (item -> how we handle it, option A vs option B, cost factors). */
function DataTable({ caption, head, rows, footnote }: Extract<Block, { kind: "table" }>) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-line bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left">
          <caption className="border-b border-line px-5 py-4 text-left text-[0.95rem] font-semibold tracking-tight text-ink sm:px-6">
            {caption}
          </caption>
          <thead>
            <tr className="bg-cream/60 text-[0.74rem] tracking-[0.08em] text-muted uppercase">
              {head.map((h) => (
                <th key={h} scope="col" className="px-5 py-3.5 font-medium sm:px-6">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r[0]} className="align-top">
                <th scope="row" className="w-[30%] px-5 py-4 text-[0.95rem] font-semibold tracking-tight text-ink sm:px-6">
                  {r[0]}
                </th>
                {r.slice(1).map((cell, i) => (
                  <td key={i} className="px-5 py-4 text-[0.92rem] leading-relaxed text-muted sm:px-6">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote && (
        <p className="border-t border-line bg-cream/60 px-5 py-3.5 text-[0.8rem] leading-relaxed text-muted sm:px-6">
          {footnote}
        </p>
      )}
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "text":
      return (
        <div className="space-y-4 text-[1rem] leading-[1.75] text-ink/80">
          {block.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      );

    case "checklist":
      return (
        <div>
          {block.title && <h3 className="text-[1.08rem] font-semibold tracking-tight text-ink">{block.title}</h3>}
          <ul className={`grid gap-x-8 gap-y-3 sm:grid-cols-2 ${block.title ? "mt-4" : ""}`}>
            {block.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink/85">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <CheckIcon className="size-3" strokeWidth={2.6} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "cards":
      return (
        <ul className="grid gap-4 sm:grid-cols-2">
          {block.items.map((c) => (
            <li key={c.title} className="rounded-[4px] border border-line bg-white p-6">
              <h3 className="text-[1.1rem] leading-snug font-medium tracking-[-0.015em] text-ink">
                <span aria-hidden="true" className="mr-2 inline-block size-1.5 rounded-[1px] bg-accent-bright align-middle" />
                {c.title}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="border-t border-line">
          {block.items.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-6 sm:grid-cols-[4.5rem_1fr]">
              <span
                aria-hidden="true"
                data-step={String(i + 1).padStart(2, "0")}
                className="font-display text-[1.9rem] leading-none font-medium tracking-[-0.04em] text-accent before:content-[attr(data-step)] sm:text-[2.3rem]"
              />
              <div>
                <h3 className="text-[1.15rem] leading-snug font-medium tracking-[-0.015em] text-ink">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "table":
      return <DataTable {...block} />;

    case "price":
      return (
        <PriceTable
          caption={block.caption}
          labelHeading={block.labelHeading}
          rows={block.rows}
          footnote={block.footnote}
        />
      );

    case "note":
      return (
        <div className="rounded-[4px] border-l-[3px] border-accent bg-accent-50 px-6 py-5">
          <p className="text-[0.98rem] font-semibold tracking-tight text-ink">{block.title}</p>
          <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink/80">{block.body}</p>
        </div>
      );
  }
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}
