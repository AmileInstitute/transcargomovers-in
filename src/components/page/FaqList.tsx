import { PlusIcon } from "@/components/icons";

export type FaqItem = { q: string; a: string };

/**
 * Accordion of questions, native <details> so answers are in the HTML for crawlers
 * and work without JavaScript. Pass the same items to `faqJsonLd()`.
 */
export default function FaqList({ faqs, openFirst = true }: { faqs: FaqItem[]; openFirst?: boolean }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => (
        <li key={f.q}>
          <details className="group" open={openFirst && i === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
              <h3 className="text-[1.08rem] leading-snug font-medium tracking-[-0.015em] text-ink">{f.q}</h3>
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white">
                <PlusIcon className="size-4" />
              </span>
            </summary>
            <p className="-mt-1 max-w-[640px] pr-12 pb-6 text-[0.95rem] leading-relaxed text-muted">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
