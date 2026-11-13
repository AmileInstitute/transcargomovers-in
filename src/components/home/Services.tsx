import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/site";
import { ArrowUpRightIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-mist py-10 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          align="center"
          title="Packing and moving services in Chandigarh."
          lead="One trusted team for every part of your move, from a single room to a full office, inside the tricity or across India."
        />

        <ul className="mt-6 grid gap-4 max-sm:snap-row max-sm:[--snap-w:78%] sm:mt-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="reveal">
              <Link
                href={s.slug}
                className="group flex h-full flex-col rounded-2xl bg-white p-1.5 shadow-card sm:rounded-[var(--radius-card)] sm:p-2 lift"
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-[0.8rem] bg-mist sm:aspect-[4/3] sm:rounded-[0.9rem]">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 80vw"
                    className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[0.68rem] font-medium text-ink sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[0.72rem]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-2.5 pt-3 pb-2.5 sm:px-4 sm:pt-5 sm:pb-4">
                  <h3 className="flex items-start justify-between gap-3 text-[1rem] leading-snug font-semibold tracking-[-0.02em] text-ink sm:text-[1.18rem]">
                    {s.title.charAt(0).toUpperCase() + s.title.slice(1)}
                    <span
                      aria-hidden="true"
                      className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-ink transition-[background-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:bg-navy-800 group-hover:text-white sm:size-8"
                    >
                      <ArrowUpRightIcon className="size-4" />
                    </span>
                  </h3>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted sm:mt-2 sm:text-[0.9rem]">{s.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
