import Image from "next/image";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon, ShieldCheckIcon } from "@/components/icons";
import { ButtonAnchor, ButtonLink } from "@/components/ui";

/**
 * Centered, product-style hero: short headline, one line of support copy, two
 * actions, then a wide photo whose pale sky fades into the white page.
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="container-x relative z-10 pt-7 text-center sm:pt-20 lg:pt-24">
        <h1
          id="hero-title"
          className="display mx-auto max-w-[900px] text-[1.95rem] leading-[1.02] text-ink sm:text-[3.6rem] sm:leading-[0.98] lg:text-[4.6rem]"
        >
          Trusted packers and movers in Chandigarh.
        </h1>

        <p className="mx-auto mt-3 max-w-[540px] text-[0.9rem] leading-relaxed text-ink/70 sm:mt-6 sm:text-[1.08rem]">
          Since {SITE.foundingYear}, insured home shifting, office relocation, car &amp; bike transport and storage,
          handled end-to-end by trained packers. Free quote, no hidden charges.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-3">
          <ButtonLink href="#quote" size="lg" className="w-full sm:w-auto">
            Get free quote <ArrowRightIcon className="size-4" />
          </ButtonLink>
          <ButtonAnchor href={`tel:${SITE.phone.tel}`} variant="outline" size="lg" className="w-full sm:w-auto">
            <PhoneIcon className="size-4 text-accent" /> {SITE.phone.display}
          </ButtonAnchor>
        </div>

        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[0.78rem] text-muted sm:mt-7 sm:gap-x-6 sm:gap-y-2 sm:text-[0.84rem]">
          <li>
            <strong className="font-semibold text-ink">2,500+</strong> moves done
          </li>
          <li aria-hidden="true" className="hidden size-1 rounded-full bg-ink/20 sm:block" />
          <li>
            <strong className="font-semibold text-ink">100+</strong> cities covered
          </li>
          <li aria-hidden="true" className="hidden size-1 rounded-full bg-ink/20 sm:block" />
          <li className="flex items-center gap-1.5">
            <ShieldCheckIcon className="size-4 text-accent" /> Transit insurance
          </li>
        </ul>
      </div>

      <div className="relative -mt-2 aspect-[3/2] w-full sm:-mt-8 sm:aspect-[16/8] lg:-mt-12 lg:aspect-auto lg:h-[clamp(520px,44vw,760px)]">
        <Image
          src="/images/hero.webp"
          alt="Trans Cargo moving truck with a navy cab and white container on a highway near the Shivalik hills"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[60%_70%]"
        />
        {/* Melt the pale sky into the page so the photo has no hard top edge. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white via-white/70 to-transparent" />
      </div>
    </section>
  );
}
