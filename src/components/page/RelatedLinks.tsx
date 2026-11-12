import Link from "next/link";
import type { TextLink } from "@/lib/links";
import { sentenceCase } from "@/lib/links";
import { ArrowUpRightIcon } from "@/components/icons";
import { cx } from "@/components/ui";

/**
 * A block of contextual internal links (neighbour cities, services in a city,
 * related guides). Links come from `@/lib/links`, which picks a varied long-tail
 * anchor for each one, so nothing here is hand-typed.
 */
export default function RelatedLinks({
  title,
  intro,
  links,
  columns = 2,
}: {
  title: string;
  intro?: string;
  links: TextLink[];
  columns?: 2 | 3;
}) {
  if (!links.length) return null;

  // Phones: more than three links become a swipeable block of two or three rows.
  const swipe =
    links.length > 3
      ? cx(
          "max-sm:-mx-4 max-sm:grid-flow-col max-sm:auto-cols-[80%] max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-4 max-sm:px-4 max-sm:pb-1 no-scrollbar",
          links.length > 8 ? "max-sm:grid-rows-3" : "max-sm:grid-rows-2",
        )
      : "";

  return (
    // min-w-0: the swipe row must not widen a parent grid track.
    <div className="min-w-0">
      <h3 className="text-[1rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.2rem]">{title}</h3>
      {intro && (
        <p className="mt-1.5 max-w-[640px] text-[0.84rem] leading-relaxed text-muted sm:mt-3 sm:text-[0.95rem]">{intro}</p>
      )}
      <ul className={cx("mt-3 grid gap-2 sm:mt-5 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3", swipe)}>
        {links.map((l) => (
          <li key={l.href} className="max-sm:snap-start">
            <Link
              href={l.href}
              className="group flex h-full min-h-11 items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2.5 text-[0.82rem] leading-snug font-medium tracking-tight text-ink ring-1 ring-line transition-colors hover:ring-ink/25 sm:gap-4 sm:rounded-2xl sm:px-4 sm:py-3.5 sm:text-[0.92rem] sm:leading-normal"
            >
              {sentenceCase(l.text)}
              <ArrowUpRightIcon className="size-4 shrink-0 text-ink/40 transition-colors group-hover:text-accent" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
