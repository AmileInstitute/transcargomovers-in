import type { RouteData } from "@/content/types";

/**
 * The road from Chandigarh to a town as a strip of stops: a vertical timeline on
 * phones, a horizontal one from tablets up. Stops are evenly spaced (labels never
 * collide); the distance of each leg is printed between the dots.
 */
export default function RouteStrip({ caption, stops, footnote }: RouteData) {
  const total = stops[stops.length - 1]?.km ?? 0;
  return (
    <figure className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-line/70 sm:rounded-[var(--radius-card)] sm:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-[0.95rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.08rem]">{caption}</span>
        <span className="text-[0.78rem] text-muted sm:text-[0.86rem]">About {total} km by road</span>
      </figcaption>

      <ol className="mt-5 sm:mt-7 sm:flex">
        {stops.map((s, i) => {
          const first = i === 0;
          const last = i === stops.length - 1;
          const leg = first ? 0 : s.km - stops[i - 1].km;
          return (
            <li key={s.name} className="relative flex gap-3 pb-5 last:pb-0 sm:block sm:flex-1 sm:pb-0 sm:text-center">
              {/* connector to the next stop */}
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute top-3 bottom-0 left-[0.6875rem] w-0.5 bg-line sm:top-[0.6875rem] sm:right-[-50%] sm:bottom-auto sm:left-1/2 sm:h-0.5 sm:w-auto"
                />
              )}
              <span
                aria-hidden="true"
                className={`relative z-[1] mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ring-4 ring-white sm:mx-auto sm:mt-0 ${
                  first || last ? "bg-navy-800" : "bg-white ring-offset-0 outline-2 outline-navy-800 outline-solid"
                }`}
              >
                {(first || last) && <span className="size-2 rounded-full bg-white" />}
              </span>
              <div className="min-w-0 sm:mt-3 sm:px-1.5">
                <p className="text-[0.88rem] font-semibold tracking-tight text-ink sm:text-[0.92rem]">{s.name}</p>
                <p className="text-[0.74rem] text-muted tabular-nums sm:text-[0.8rem]">
                  {first ? "Start" : `${s.km} km`}
                  {!first && leg !== s.km && (
                    <span className="text-muted sm:block">
                      <span className="sm:hidden"> · </span>+{leg} km
                    </span>
                  )}
                </p>
                {s.note && (
                  <p className="mt-1 text-[0.76rem] leading-snug text-ink/70 sm:text-[0.8rem]">{s.note}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {footnote && (
        <p className="mt-5 border-t border-line pt-3 text-[0.72rem] leading-relaxed text-muted sm:mt-6 sm:text-[0.8rem]">
          {footnote}
        </p>
      )}
    </figure>
  );
}
