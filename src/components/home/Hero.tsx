import Image from "next/image";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon, ShieldCheckIcon } from "@/components/icons";
import { ButtonAnchor, ButtonLink, Eyebrow } from "@/components/ui";

const TAGS = ["Insured", "On-time", "Damage-free"];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image
        src="/images/hero.webp"
        alt="Trans Cargo mover handing a packed carton to a customer at her doorstep in Chandigarh"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover object-[72%_center] lg:object-[center_30%]"
      />
      {/* Readability overlays: navy fade from the left, plus a bottom fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,31,0.92)_0%,rgba(2,10,31,0.72)_42%,rgba(2,10,31,0.15)_78%,rgba(2,10,31,0.05)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(2,10,31,0.35)_0%,rgba(2,10,31,0.75)_45%,rgba(2,10,31,0.95)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950/70 to-transparent" />

      <div className="container-x flex min-h-[640px] flex-col justify-end pt-40 pb-12 sm:min-h-[680px] lg:min-h-[min(86vh,760px)] lg:justify-center lg:pt-16 lg:pb-16">
        <div className="max-w-[720px]">
          <Eyebrow tone="dark">Chandigarh&rsquo;s trusted movers since {SITE.foundingYear}</Eyebrow>

          <h1
            id="hero-title"
            className="mt-5 text-[2.5rem] leading-[1.03] font-medium tracking-[-0.035em] sm:text-[3.3rem] lg:text-[3.9rem]"
          >
            Trusted packers and movers in Chandigarh for local &amp; interstate moves
          </h1>

          <p className="mt-6 max-w-[520px] text-[1.02rem] leading-relaxed text-white/80">
            Insured home shifting, office relocation, car &amp; bike transport and storage, handled end-to-end by
            trained packers. Free quote, no hidden charges.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#quote" className="h-[52px] px-6">
              Get free quote <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonAnchor href={`tel:${SITE.phone.tel}`} variant="outline-light" className="h-[52px] px-6">
              <PhoneIcon className="size-4" /> Call {SITE.phone.display}
            </ButtonAnchor>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[0.85rem] text-white/75">
            <li>
              <strong className="font-semibold text-white">2,500+</strong> successful moves
            </li>
            <li>
              <strong className="font-semibold text-white">7+ years</strong> experience
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheckIcon className="size-4 text-accent-bright" /> Transit insurance
            </li>
          </ul>
        </div>

        <div className="mt-12 hidden max-w-[300px] self-end lg:absolute lg:right-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:bottom-14 lg:mt-0 lg:block">
          <p className="text-[0.88rem] leading-relaxed text-white/85">
            Serving every sector of Chandigarh, Mohali, Panchkula &amp; Zirakpur, and 100+ cities across India.
          </p>
          <ul className="mt-4 flex gap-5 text-[0.8rem] font-medium">
            {TAGS.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 rounded-[1px] bg-accent-bright" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
