import Link from "next/link";
import type { TextLink } from "@/lib/links";
import { sentenceCase } from "@/lib/links";
import { ArrowUpRightIcon } from "@/components/icons";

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

  return (
    <div>
      <h3 className="font-display text-[1.4rem] font-medium tracking-[-0.02em] text-ink">{title}</h3>
      {intro && <p className="mt-3 max-w-[640px] text-[0.95rem] leading-relaxed text-muted">{intro}</p>}
      <ul className={`mt-6 grid gap-x-10 border-t border-line sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
        {links.map((l) => (
          <li key={l.href} className="border-b border-line">
            <Link
              href={l.href}
              className="group flex items-center justify-between gap-4 py-4 text-[0.96rem] font-medium tracking-tight text-ink transition-colors hover:text-accent"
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
