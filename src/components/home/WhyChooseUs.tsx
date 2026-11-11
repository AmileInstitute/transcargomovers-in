import Image from "next/image";
import { STATS, WHY_US } from "@/lib/site";
import { ShieldCheckIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui";

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] lg:sticky lg:top-28">
              <Image
                src="/images/movers-sofa.webp"
                alt="Two Trans Cargo movers carrying a sofa to the moving truck"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover object-[35%_center]"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center gap-4 rounded-[4px] bg-white/95 p-4 shadow-lg sm:right-auto sm:max-w-[300px]">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-50 text-accent">
                  <ShieldCheckIcon className="size-6" />
                </span>
                <p className="text-[0.85rem] leading-snug text-ink">
                  <strong className="block font-semibold">Insured &amp; damage-free</strong>
                  Transit insurance on every local and interstate move.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              id="why-title"
              eyebrow="Why choose us"
              title="Why we're counted among the best packers and movers in Chandigarh"
            />
            <p className="mt-5 max-w-[560px] text-[0.98rem] leading-relaxed text-muted">
              Every move is backed by skilled relocation specialists, premium packing material and a process built to
              prevent delays and damage. The result is a move that is organised, efficient and completely stress-free.
            </p>

            <ol className="mt-10 divide-y divide-line border-y border-line">
              {WHY_US.map((w, i) => (
                <li key={w.title} className="reveal grid gap-2 py-6 sm:grid-cols-[72px_1fr] sm:gap-6">
                  <span className="font-display text-[0.85rem] font-medium text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink">{w.title}</h3>
                    <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{w.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-2 text-[0.82rem] text-muted">{s.label}</dt>
                  <dd className="font-display text-[2.2rem] leading-none font-medium tracking-[-0.04em] text-ink">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
