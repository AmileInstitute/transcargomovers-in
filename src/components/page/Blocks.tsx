import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import type { Block } from "@/content/types";
import { CheckIcon } from "@/components/icons";
import ClimateChart from "./ClimateChart";
import PriceTable from "./PriceTable";
import RouteStrip from "./RouteStrip";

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
    <div className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line/70 sm:rounded-[var(--radius-card)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left sm:min-w-[520px]">
          <caption className="border-b border-line px-4 py-3 text-left text-[0.86rem] font-semibold tracking-tight text-ink sm:px-6 sm:py-4 sm:text-[0.95rem]">
            {caption}
          </caption>
          <thead>
            <tr className="bg-mist/70 text-[0.72rem] text-muted sm:text-[0.76rem]">
              {head.map((h) => (
                <th key={h} scope="col" className="px-4 py-2.5 font-medium sm:px-6 sm:py-3.5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r[0]} className="align-top">
                <th scope="row" className="w-[30%] px-4 py-3 text-[0.86rem] font-semibold tracking-tight text-ink sm:px-6 sm:py-4 sm:text-[0.95rem]">
                  {r[0]}
                </th>
                {r.slice(1).map((cell, i) => (
                  <td key={i} className="px-4 py-3 text-[0.82rem] leading-relaxed text-muted sm:px-6 sm:py-4 sm:text-[0.92rem]">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote && (
        <p className="border-t border-line bg-mist/70 px-4 py-3 text-[0.72rem] leading-relaxed text-muted sm:px-6 sm:py-3.5 sm:text-[0.8rem]">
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
        <div className="space-y-3 text-[0.9rem] leading-[1.7] text-ink/80 sm:space-y-4 sm:text-[1rem] sm:leading-[1.75]">
          {block.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      );

    case "checklist":
      return (
        <div>
          {block.title && <h3 className="text-[0.95rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.05rem]">{block.title}</h3>}
          <ul className={`grid gap-x-8 gap-y-2 sm:grid-cols-2 sm:gap-y-3 ${block.title ? "mt-3 sm:mt-4" : ""}`}>
            {block.items.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[0.86rem] leading-relaxed text-ink/85 sm:gap-3 sm:text-[0.95rem]">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-navy-800 text-white">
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
        <ul className="grid gap-4 max-sm:snap-row max-sm:[--snap-w:80%] sm:grid-cols-2">
          {block.items.map((c) => (
            <li key={c.title} className="reveal lift rounded-2xl bg-white p-4 shadow-card ring-1 ring-line/70 sm:rounded-[var(--radius-card)] sm:p-6">
              <span aria-hidden="true" className="block size-2 rounded-full bg-accent-bright" />
              <h3 className="mt-3 text-[0.95rem] leading-snug font-semibold tracking-[-0.02em] text-ink sm:mt-5 sm:text-[1.08rem]">{c.title}</h3>
              <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted sm:mt-2.5 sm:text-[0.93rem]">{c.text}</p>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="space-y-2 sm:space-y-3">
          {block.items.map((s, i) => (
            <li
              key={s.title}
              className="reveal lift grid grid-cols-[2rem_1fr] gap-x-3 rounded-2xl bg-white p-3.5 shadow-card ring-1 ring-line/70 sm:grid-cols-[2.5rem_1fr] sm:gap-x-4 sm:rounded-[var(--radius-card)] sm:p-6"
            >
              <span
                aria-hidden="true"
                data-step={i + 1}
                className="grid size-8 place-items-center rounded-full bg-navy-800 text-[0.8rem] font-semibold text-white before:content-[attr(data-step)] sm:size-10 sm:text-[0.85rem]"
              />
              <div>
                <h3 className="text-[0.95rem] leading-snug font-semibold tracking-[-0.02em] text-ink sm:text-[1.08rem]">{s.title}</h3>
                <p className="mt-1 text-[0.84rem] leading-relaxed text-muted sm:mt-2 sm:text-[0.95rem]">{s.text}</p>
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

    case "climate":
      return <ClimateChart {...block} />;

    case "route":
      return <RouteStrip {...block} />;

    case "figure":
      return (
        <figure className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line/70 sm:rounded-[var(--radius-card)]">
          <Image
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="px-4 py-3 sm:px-6 sm:py-4">
            <span className="block text-[0.84rem] leading-relaxed text-ink/80 sm:text-[0.92rem]">{block.caption}</span>
            <span className="mt-1 block text-[0.7rem] text-muted sm:text-[0.76rem]">
              Photo:{" "}
              <a href={block.credit.sourceUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-accent">
                {block.credit.author}
              </a>
              ,{" "}
              <a href={block.credit.licenseUrl} target="_blank" rel="noopener license" className="underline underline-offset-2 hover:text-accent">
                {block.credit.license}
              </a>
              , via Wikimedia Commons
            </span>
          </figcaption>
        </figure>
      );

    case "note":
      return (
        <div className="rounded-2xl bg-accent-50 px-4 py-3.5 ring-1 ring-accent/15 sm:rounded-[var(--radius-card)] sm:px-6 sm:py-5">
          <p className="text-[0.9rem] font-semibold tracking-tight text-ink sm:text-[0.98rem]">{block.title}</p>
          <p className="mt-1 text-[0.84rem] leading-relaxed text-ink/80 sm:mt-1.5 sm:text-[0.93rem]">{block.body}</p>
        </div>
      );
  }
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 sm:space-y-8">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}
