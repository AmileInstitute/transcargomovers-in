import Image from "next/image";
import { STATS, WHY_US } from "@/lib/site";
import { ShieldCheckIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui";

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="bg-mist py-10 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          align="center"
          title="Why choose Trans Cargo as your packers and movers in Chandigarh."
          lead="Skilled relocation specialists, premium packing material and a process built to prevent delays and damage."
        />

        <div className="mt-6 grid gap-2.5 sm:mt-12 sm:gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-5">
          <div className="relative min-h-[220px] overflow-hidden rounded-2xl bg-white sm:min-h-[420px] sm:rounded-[var(--radius-card)]">
            <Image
              src="/images/team.webp"
              alt="The Trans Cargo moving crew in navy uniforms standing in front of their moving truck in Chandigarh"
              fill
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover"
            />
            <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2.5 shadow-card backdrop-blur sm:right-auto sm:bottom-3 sm:left-3 sm:max-w-[320px] sm:gap-3.5 sm:rounded-2xl sm:p-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-50 text-accent sm:size-10">
                <ShieldCheckIcon className="size-5" />
              </span>
              <p className="text-[0.76rem] leading-snug text-muted sm:text-[0.84rem]">
                <strong className="block font-semibold text-ink">Insured &amp; damage-free</strong>
                Transit insurance on every local and interstate move.
              </p>
            </div>
          </div>

          <ol className="grid grid-cols-2 gap-2.5 sm:gap-4">
            {WHY_US.map((w, i) => (
              <li key={w.title} className="reveal lift flex flex-col rounded-2xl bg-white p-3.5 shadow-card sm:rounded-[var(--radius-card)] sm:p-6">
                <span className="w-fit rounded-full bg-mist px-2 py-0.5 text-[0.66rem] font-medium text-ink/70 sm:px-2.5 sm:py-1 sm:text-[0.72rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[0.9rem] leading-snug font-semibold tracking-[-0.02em] text-ink sm:mt-8 sm:text-[1.12rem]">{w.title}</h3>
                <p className="mt-1.5 text-[0.76rem] leading-snug text-muted sm:mt-2 sm:text-[0.88rem] sm:leading-relaxed">{w.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <dl className="mt-2.5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-card sm:mt-4 sm:rounded-[var(--radius-card)] lg:mt-5 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-white px-3 py-4 text-center sm:px-6 sm:py-7">
              <dt className="mt-1.5 text-[0.74rem] text-muted sm:mt-2 sm:text-[0.84rem]">{s.label}</dt>
              <dd className="display text-[1.6rem] leading-none text-ink sm:text-[2.1rem] lg:text-[2.4rem]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
