import { PlusIcon } from "@/components/icons";

export type FaqItem = { q: string; a: string };

/**
 * Accordion of questions, native <details> so answers are in the HTML for crawlers
 * and work without JavaScript. Pass the same items to `faqJsonLd()`.
 */
export default function FaqList({ faqs, openFirst = true }: { faqs: FaqItem[]; openFirst?: boolean }) {
  return (
    <ul className="space-y-2 sm:space-y-2.5">
      {faqs.map((f, i) => (
        <li key={f.q}>
          <details
            className="group rounded-xl bg-white ring-1 ring-line sm:rounded-2xl transition-shadow open:shadow-card open:ring-ink/10"
            open={openFirst && i === 0}
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3.5 text-left sm:gap-6 sm:px-6 sm:py-5">
              <h3 className="text-[0.9rem] leading-snug font-semibold tracking-[-0.015em] text-ink sm:text-[1.02rem]">{f.q}</h3>
              <span className="mt-[-2px] grid size-6 shrink-0 sm:size-7 place-items-center rounded-full bg-mist text-ink transition-all duration-300 group-open:rotate-45 group-open:bg-navy-800 group-open:text-white">
                <PlusIcon className="size-4" />
              </span>
            </summary>
            <p className="-mt-1 max-w-[680px] px-4 pb-4 text-[0.84rem] leading-relaxed text-muted sm:px-6 sm:pr-16 sm:pb-6 sm:text-[0.94rem]">
              {f.a}
            </p>
          </details>
        </li>
      ))}
    </ul>
  );
}
