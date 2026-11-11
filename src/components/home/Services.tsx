import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/site";
import { ArrowUpRightIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-cream py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Reliable service options"
            title="Packing and moving services in Chandigarh for homes and businesses"
            className="lg:col-span-7"
          />
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.95rem] leading-relaxed text-muted">
              One trusted team for every part of your move, from a single room to a full office, inside the tricity or
              across India.
            </p>
            <Link
              href="/#quote"
              className="mt-4 inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-[0.9rem] font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Get a price for your move <ArrowUpRightIcon className="size-4" />
            </Link>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="reveal">
              <Link
                href={s.slug}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[4px] bg-navy-900 p-6 text-white sm:aspect-[4/4.6] lg:p-7"
              >
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,10,31,0)_25%,rgba(2,10,31,0.55)_55%,rgba(2,10,31,0.94)_100%)]"
                />
                <span className="absolute top-5 left-6 font-display text-[0.8rem] font-medium text-white/80 lg:left-7">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors duration-300 group-hover:bg-accent-bright"
                >
                  <ArrowUpRightIcon className="size-4" />
                </span>
                <div className="relative">
                  <h3 className="text-[1.45rem] leading-tight font-medium tracking-[-0.02em]">
                    {s.title.charAt(0).toUpperCase() + s.title.slice(1)}
                  </h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-white/75">{s.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
