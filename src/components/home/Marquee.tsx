import { HIGHLIGHTS } from "@/lib/site";

/** CSS-only scrolling strip of service keywords & trust points. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {HIGHLIGHTS.map((h) => (
        <li key={h} className="flex items-center gap-8 pr-8 font-display text-[1.35rem] font-medium tracking-[-0.02em] whitespace-nowrap text-white sm:text-[1.6rem]">
          {h}
          <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-accent-bright" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden bg-navy-800 py-6" role="region" aria-label="Our services and guarantees">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
