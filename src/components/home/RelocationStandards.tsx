import Link from "next/link";
import { RELOCATION_STANDARDS } from "@/lib/site";
import { SectionHeading } from "@/components/ui";

export default function RelocationStandards() {
  return (
    <section aria-labelledby="standards-title" className="bg-white py-10 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="standards-title"
          align="center"
          title="What every move includes: packing, closed trucks and paperwork."
          lead="The packing layers, GPS-tracked vehicles, paperwork and verification steps included on every local and interstate move."
        />

        <div className="mt-6 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:mt-14">
          {RELOCATION_STANDARDS.map((item) => (
            <article
              key={item.tag}
              className="reveal lift flex flex-col rounded-2xl bg-mist p-5 shadow-card sm:rounded-[var(--radius-card)] sm:p-7"
            >
              <span className="w-fit rounded-full bg-white px-2.5 py-0.5 text-[0.7rem] font-medium text-ink/70 sm:px-3 sm:py-1 sm:text-[0.74rem]">
                {item.tag}
              </span>
              <h3 className="mt-3 text-[1rem] leading-snug font-semibold tracking-[-0.02em] text-ink sm:mt-5 sm:text-[1.18rem]">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-muted sm:text-[0.9rem]">{item.text}</p>
              <p className="mt-4 text-[0.8rem] sm:text-[0.86rem]">
                <Link
                  href={item.href}
                  className="font-medium text-navy-800 underline decoration-navy-800/30 underline-offset-4 hover:decoration-navy-800"
                >
                  {item.linkText} →
                </Link>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
