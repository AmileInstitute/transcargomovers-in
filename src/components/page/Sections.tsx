import { SectionHeading, cx } from "@/components/ui";
import type { Section } from "@/content/types";
import Blocks from "./Blocks";

/** Alternating section backgrounds, so neighbouring sections never share a colour. */
export const tone = (i: number) => (i % 2 ? "bg-white" : "bg-mist");

/** Sticky "On this page" strip of in-page links under the hero. */
export function OnThisPage({ items }: { items: { id: string; nav: string }[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-14 z-30 border-y border-line/70 bg-white/95 sm:top-16 lg:top-[72px]">
      <div className="container-x flex items-center gap-2 overflow-x-auto py-1.5 text-[0.8rem] whitespace-nowrap [scrollbar-width:none] sm:gap-3 sm:py-2.5 sm:text-[0.84rem]">
        <span className="font-semibold tracking-tight text-ink">On this page</span>
        <ul className="flex items-center gap-1">
          {items.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-flex h-8 items-center rounded-full px-3 text-ink/70 transition-colors hover:bg-mist hover:text-ink"
              >
                {s.nav}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/**
 * Content sections: heading and intro on the left (sticky on desktop), blocks on the right.
 * `start` offsets the background alternation when other sections come first.
 */
export default function Sections({ sections, start = 0 }: { sections: Section[]; start?: number }) {
  return (
    <>
      {sections.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          aria-labelledby={`${s.id}-title`}
          className={cx("py-9 sm:py-16 lg:py-24", tone(start + i))}
        >
          <div className="container-x grid gap-5 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-5">
              <div className="lg:sticky lg:top-40">
                <SectionHeading id={`${s.id}-title`} title={s.title} />
                {s.intro && (
                  <p className="mt-2.5 text-[0.86rem] leading-relaxed text-muted sm:mt-5 sm:text-[0.98rem]">{s.intro}</p>
                )}
              </div>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <Blocks blocks={s.blocks} />
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
