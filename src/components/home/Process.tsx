import { PROCESS } from "@/lib/site";
import { SectionHeading } from "@/components/ui";

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-navy-950 py-20 text-white lg:py-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="process-title"
            tone="dark"
            eyebrow="How we work"
            title="A simple, structured process for a smooth move"
            className="lg:col-span-7"
          />
          <p className="text-[0.95rem] leading-relaxed text-white/65 lg:col-span-4 lg:col-start-9">
            From your first call to the last box unpacked, our Chandigarh movers follow the same four proven steps on
            every job.
          </p>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-[4px] bg-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="reveal flex flex-col bg-navy-950 p-7 lg:min-h-[300px] lg:p-8">
              {/* Decorative step number rendered via CSS content (the <ol> already conveys order). */}
              <span
                aria-hidden="true"
                data-step={String(i + 1).padStart(2, "0")}
                className="font-display text-[3.5rem] leading-none font-medium tracking-[-0.05em] text-white/15 before:content-[attr(data-step)]"
              />
              <h3 className="mt-auto pt-10 text-[1.3rem] font-medium tracking-[-0.02em]">
                <span aria-hidden="true" className="mr-2 inline-block size-2 rounded-[1px] bg-accent-bright align-middle" />
                {p.title}
              </h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-white/65">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
