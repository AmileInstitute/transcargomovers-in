import type { ReactNode } from "react";
import type { ClimateData } from "@/content/types";

/**
 * A town's year of weather as two small charts that share the month axis:
 * the daily temperature range (min to max) and the monthly rainfall.
 * Two panels instead of one chart with two y-scales, so neither measure distorts
 * the other. Plain HTML/CSS: text stays readable on phones, hover/focus shows each
 * month's values without JavaScript, and a table view carries every number.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

/** Clean axis ticks from 0 (or below) to a round maximum, about four steps. */
function ticks(lo: number, hi: number) {
  const span = hi - lo;
  const step = [5, 10, 20, 25, 50, 100, 200, 250, 500].find((s) => span / s <= 5) ?? 1000;
  const start = Math.floor(lo / step) * step;
  const end = Math.ceil(hi / step) * step;
  const out: number[] = [];
  for (let v = start; v <= end; v += step) out.push(v);
  return { lo: start, hi: end, values: out };
}

/** Contiguous runs of months (1 to 12) for the season bands. */
function runs(months: number[]) {
  const sorted = [...months].sort((a, b) => a - b);
  const out: [number, number][] = [];
  for (const m of sorted) {
    const last = out[out.length - 1];
    if (last && m === last[1] + 1) last[1] = m;
    else out.push([m, m]);
  }
  return out;
}

function Bands({ seasons }: { seasons: ClimateData["seasons"] }) {
  return (
    <>
      {seasons?.flatMap((s) =>
        runs(s.months).map(([a, b]) => (
          <div
            key={`${s.label}-${a}`}
            aria-hidden="true"
            className="absolute inset-y-0 bg-mist-200/70"
            style={{ left: `${((a - 1) / 12) * 100}%`, width: `${((b - a + 1) / 12) * 100}%` }}
          />
        )),
      )}
    </>
  );
}

function Panel({
  label,
  scale,
  unit,
  seasons,
  children,
}: {
  label: string;
  scale: ReturnType<typeof ticks>;
  unit: string;
  seasons: ClimateData["seasons"];
  children: ReactNode;
}) {
  const pos = (v: number) => ((v - scale.lo) / (scale.hi - scale.lo)) * 100;
  return (
    <div>
      <p className="text-[0.78rem] font-semibold tracking-tight text-ink sm:text-[0.86rem]">{label}</p>
      <div className="mt-2 grid grid-cols-[2rem_1fr] gap-2 sm:grid-cols-[2.5rem_1fr]">
        <div className="relative h-36 sm:h-44" aria-hidden="true">
          {scale.values.map((v) => (
            <span
              key={v}
              className="absolute right-0 translate-y-1/2 text-[0.66rem] text-muted tabular-nums sm:text-[0.72rem]"
              style={{ bottom: `${pos(v)}%` }}
            >
              {v}
              {unit}
            </span>
          ))}
        </div>
        <div className="relative h-36 sm:h-44">
          <Bands seasons={seasons} />
          {scale.values.map((v) => (
            <div
              key={v}
              aria-hidden="true"
              className="absolute inset-x-0 border-t border-line"
              style={{ bottom: `${pos(v)}%` }}
            />
          ))}
          <div className="absolute inset-0 flex">{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Where a month's tooltip sits against its column. Edge months anchor to the inner side,
 * so the (hidden but laid-out) tooltip never sticks out past the chart and widens the page on phones.
 */
const tipAlign = (i: number) =>
  i < 3 ? "left-0" : i > 8 ? "right-0" : "left-1/2 -translate-x-1/2";

function Column({
  month,
  index,
  bottom,
  height,
  tip,
  label,
  labelAt,
  className,
}: {
  month: string;
  /** 0 to 11, for tooltip placement. */
  index: number;
  bottom: number;
  height: number;
  tip: string;
  label?: string;
  labelAt?: "top" | "bottom";
  className: string;
}) {
  return (
    <div tabIndex={0} aria-label={`${month}: ${tip}`} className="group relative h-full flex-1 outline-none">
      <div
        className={`absolute left-1/2 w-[55%] max-w-6 -translate-x-1/2 transition-opacity group-hover:opacity-80 ${className}`}
        style={{ bottom: `${bottom}%`, height: `${Math.max(height, 0.8)}%` }}
      />
      {label && (
        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 text-[0.64rem] font-semibold whitespace-nowrap text-ink tabular-nums sm:text-[0.72rem]"
          style={
            labelAt === "bottom"
              ? { bottom: `calc(${bottom}% - 1.15rem)` }
              : { bottom: `calc(${bottom + height}% + 0.2rem)` }
          }
        >
          {label}
        </span>
      )}
      <span
        role="tooltip"
        className={`pointer-events-none absolute -top-2 z-10 ${tipAlign(index)} -translate-y-full rounded-lg bg-navy-800 px-2.5 py-1.5 text-[0.72rem] whitespace-nowrap text-white opacity-0 shadow-card transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100`}
      >
        <span className="font-semibold">{month}</span> {tip}
      </span>
    </div>
  );
}

export default function ClimateChart({ place, station, source, max, min, rain, seasons, takeaway }: ClimateData) {
  const t = ticks(Math.min(0, ...min), Math.max(...max));
  const r = ticks(0, Math.max(...rain));
  const tPos = (v: number) => ((v - t.lo) / (t.hi - t.lo)) * 100;
  const rPos = (v: number) => (v / r.hi) * 100;

  const hottest = max.indexOf(Math.max(...max));
  const coldest = min.indexOf(Math.min(...min));
  const wettest = rain.indexOf(Math.max(...rain));

  return (
    <figure className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-line/70 sm:rounded-[var(--radius-card)] sm:p-6">
      <figcaption>
        <span className="block text-[0.95rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.08rem]">
          Weather in {place} through the year
        </span>
        <span className="mt-1 block text-[0.76rem] leading-relaxed text-muted sm:text-[0.84rem]">
          Monthly averages{station !== place ? ` at ${station}, the nearest weather station` : ""}. Hover or tap a month
          for its values.
        </span>
      </figcaption>

      <div className="mt-5 space-y-6 sm:mt-6 sm:space-y-7">
        <Panel label="Daily temperature range" scale={t} unit="°" seasons={seasons}>
          {MONTHS.map((m, i) => (
            <Column
              key={m}
              month={m}
              index={i}
              bottom={tPos(min[i])}
              height={tPos(max[i]) - tPos(min[i])}
              tip={`${fmt(min[i])}°C to ${fmt(max[i])}°C`}
              className="rounded-[4px] bg-chart-temp"
              label={
                i === hottest
                  ? `${fmt(max[i])}°`
                  : i === coldest && tPos(min[i]) > 15 // label below the bar only when it fits
                    ? `${fmt(min[i])}°`
                    : undefined
              }
              labelAt={i === hottest ? "top" : "bottom"}
            />
          ))}
        </Panel>

        <Panel label="Rainfall" scale={r} unit="" seasons={seasons}>
          {MONTHS.map((m, i) => (
            <Column
              key={m}
              month={m}
              index={i}
              bottom={0}
              height={rPos(rain[i])}
              tip={`${fmt(rain[i])} mm of rain`}
              className="rounded-t-[4px] bg-chart-rain"
              label={i === wettest ? `${fmt(rain[i])} mm` : undefined}
            />
          ))}
        </Panel>
      </div>

      <div className="mt-2 grid grid-cols-[2rem_1fr] gap-2 sm:grid-cols-[2.5rem_1fr]" aria-hidden="true">
        <span />
        <div>
          <div className="flex">
            {MONTHS.map((m) => (
              <span key={m} className="flex-1 text-center text-[0.64rem] text-muted sm:text-[0.74rem]">
                <span className="sm:hidden">{m[0]}</span>
                <span className="max-sm:hidden">{m}</span>
              </span>
            ))}
          </div>
          {seasons && seasons.length > 0 && (
            <div className="relative mt-1.5 h-5">
              {seasons.flatMap((s) =>
                runs(s.months).map(([a, b]) => (
                  <span
                    key={`${s.label}-${a}`}
                    className="absolute top-0 truncate border-t-2 border-ink/25 pt-0.5 text-center text-[0.64rem] font-medium text-ink/70 sm:text-[0.72rem]"
                    style={{ left: `${((a - 1) / 12) * 100}%`, width: `${((b - a + 1) / 12) * 100}%` }}
                  >
                    {s.label}
                  </span>
                )),
              )}
            </div>
          )}
        </div>
      </div>

      {takeaway && (
        <p className="mt-4 rounded-xl bg-mist px-3.5 py-3 text-[0.82rem] leading-relaxed text-ink/80 sm:mt-6 sm:px-4 sm:text-[0.9rem]">
          {takeaway}
        </p>
      )}

      <details className="group mt-3 sm:mt-4">
        <summary className="cursor-pointer text-[0.8rem] font-medium text-ink underline decoration-accent/50 underline-offset-[3px] sm:text-[0.86rem]">
          Show the numbers
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[300px] text-left text-[0.78rem] tabular-nums sm:text-[0.85rem]">
            <caption className="sr-only">
              Monthly average temperature and rainfall for {place}
            </caption>
            <thead className="text-muted">
              <tr>
                <th scope="col" className="py-1.5 pr-3 font-medium">Month</th>
                <th scope="col" className="py-1.5 pr-3 font-medium">Avg high</th>
                <th scope="col" className="py-1.5 pr-3 font-medium">Avg low</th>
                <th scope="col" className="py-1.5 font-medium">Rainfall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink/85">
              {MONTHS.map((m, i) => (
                <tr key={m}>
                  <th scope="row" className="py-1.5 pr-3 font-medium text-ink">{m}</th>
                  <td className="py-1.5 pr-3">{fmt(max[i])}°C</td>
                  <td className="py-1.5 pr-3">{fmt(min[i])}°C</td>
                  <td className="py-1.5">{fmt(rain[i])} mm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <p className="mt-3 text-[0.7rem] leading-relaxed text-muted sm:text-[0.76rem]">
        Source:{" "}
        <a href={source.href} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-accent">
          {source.label}
        </a>
      </p>
    </figure>
  );
}
