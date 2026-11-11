import Image from "next/image";
import Link from "next/link";
import { LOCATION_GROUPS, OFFICES, mapsLink, officeAddress } from "@/lib/site";
import { ArrowUpRightIcon, PinIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui";

export default function ServiceAreas() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative min-h-[320px] overflow-hidden rounded-[4px] lg:col-span-5 lg:min-h-full">
            <Image
              src="/images/truck-highway.webp"
              alt="Goods carrier truck on a mountain highway, moving household goods from Chandigarh to Himachal"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
            <p className="absolute right-6 bottom-6 left-6 font-display text-[1.35rem] leading-snug font-medium tracking-[-0.02em] text-white">
              From the Chandigarh tricity to the hills of Himachal, and 100+ cities across India.
            </p>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              id="areas-title"
              eyebrow="Areas we serve"
              title="Packers and movers near you, across the tricity and beyond"
            />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">
              We cover every sector of Chandigarh and the surrounding region for local shifting, and handle interstate
              relocation from Chandigarh to Delhi NCR, Mumbai, Bengaluru, Pune, Hyderabad and other major cities.
            </p>

            <div className="mt-10 space-y-8">
              {LOCATION_GROUPS.map((g) => (
                <div key={g.region}>
                  <h3 className="text-[0.8rem] font-semibold tracking-[0.1em] text-muted uppercase">{g.region}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {g.places.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={p.slug}
                          className="inline-flex h-9 items-center rounded-full border border-line px-4 text-[0.88rem] text-ink transition-colors hover:border-navy-800 hover:bg-navy-800 hover:text-white"
                        >
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-20">
          <h3 className="font-display text-[1.4rem] font-medium tracking-[-0.02em] text-ink">Visit our Chandigarh offices</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {OFFICES.map((o) => (
              <li key={o.id} className="flex flex-col rounded-[4px] bg-cream p-6">
                <p className="flex items-center gap-2 text-[0.8rem] font-semibold tracking-tight text-accent-600">
                  <PinIcon className="size-4" /> {o.label}
                </p>
                <address className="mt-3 text-[0.9rem] leading-relaxed text-ink/85 not-italic">{officeAddress(o)}</address>
                <a
                  href={mapsLink(o)}
                  target="_blank"
                  rel="noopener"
                  className="mt-auto inline-flex items-center gap-1 pt-4 text-[0.85rem] font-semibold text-ink hover:text-accent"
                >
                  Get directions <ArrowUpRightIcon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
