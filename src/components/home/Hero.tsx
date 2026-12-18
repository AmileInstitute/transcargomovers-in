import type { ReactNode } from "react";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon, PinIcon, ShieldCheckIcon, TruckIcon } from "@/components/icons";
import { ButtonAnchor, ButtonLink } from "@/components/ui";

/**
 * Centered, product-style hero: short headline, one line of support copy, two
 * actions, then a wide photo whose pale sky fades into the white page.
 * Phones and tablets show the three proof points as one inline row; desktop
 * turns them into floating cards (two on the right, one on the left).
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="container-x relative z-10 pt-7 text-center sm:pt-20 lg:pt-24">
        <h1
          id="hero-title"
          className="hero-in display mx-auto max-w-[900px] text-[1.95rem] leading-[1.02] text-ink sm:text-[3.6rem] sm:leading-[0.98] lg:text-[4.6rem]"
        >
          Packers and Movers Chandigarh — Trusted Since {SITE.foundingYear}.
        </h1>

        <p className="hero-in mx-auto mt-3 max-w-[560px] [--d:120ms] text-[0.9rem] leading-relaxed text-ink/70 sm:mt-6 sm:text-[1.08rem]">
          Since {SITE.foundingYear}, insured home shifting, office relocation, car &amp; bike transport and storage across
          Chandigarh tricity. Local shifting from <strong className="font-semibold text-ink">₹4,000</strong> — free quote, no hidden charges.
        </p>

        <div className="hero-in mt-5 grid grid-cols-2 gap-2 [--d:220ms] sm:mt-8 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-3">
          <ButtonLink href="#quote" size="lg" className="w-full sm:w-auto">
            Get free quote <ArrowRightIcon className="size-4" />
          </ButtonLink>
          <ButtonAnchor href={`tel:${SITE.phone.tel}`} variant="outline" size="lg" className="w-full sm:w-auto">
            <PhoneIcon className="size-4 text-accent" /> {SITE.phone.display}
          </ButtonAnchor>
        </div>

        <p className="hero-in mt-3 [--d:280ms] text-[0.8rem] text-muted sm:mt-4 sm:text-[0.84rem]">
          <a href="#pricing" className="font-medium text-navy-800 underline decoration-navy-800/30 underline-offset-4 hover:decoration-navy-800">
            See 2026 Chandigarh shifting charges
          </a>
        </p>

        <ul className="hero-in mt-4 flex flex-wrap [--d:320ms] lg:hidden items-center justify-center gap-x-4 gap-y-1.5 text-[0.78rem] text-muted sm:mt-7 sm:gap-x-6 sm:gap-y-2 sm:text-[0.84rem]">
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

        {/* Desktop only: the same proof points as floating cards around the actions. */}
        <ul aria-label="Why families trust us" className="pointer-events-none absolute inset-0 hidden text-left lg:block">
          <FloatCard
            className="bottom-[18px] left-4 [--d:450ms] [--float-delay:-1.5s] xl:left-[2%]"
            icon={<TruckIcon className="size-5" />}
            iconClass="bg-navy-800 text-white"
            value="2,500+"
            label="moves done"
          />
          <FloatCard
            className="bottom-[118px] right-4 [--d:550ms] [--float-delay:-3s] xl:right-[2%]"
            icon={<PinIcon className="size-5" />}
            iconClass="bg-accent-50 text-accent"
            value="100+"
            label="cities covered"
          />
          <FloatCard
            className="-bottom-[96px] right-[5%] [--d:650ms] [--float-delay:-4.5s] xl:right-[10%]"
            icon={<ShieldCheckIcon className="size-5" />}
            iconClass="bg-navy-50 text-navy-800"
            value="Insured"
            label="Transit insurance"
          />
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
          className="hero-zoom object-cover object-[60%_70%]"
        />
        {/* Melt the pale sky into the page so the photo has no hard top edge. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white via-white/70 to-transparent" />
      </div>
    </section>
  );
}

function FloatCard({
  className,
  icon,
  iconClass,
  value,
  label,
}: {
  className: string;
  icon: ReactNode;
  iconClass: string;
  value: string;
  label: string;
}) {
  return (
    <li className={`hero-in absolute ${className}`}>
      <div className="float-y pointer-events-auto flex items-center gap-3 rounded-2xl bg-white/95 py-3 pr-5 pl-3 shadow-lift ring-1 ring-line/80 transition-[scale,box-shadow] duration-300 ease-out-soft hover:scale-105">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${iconClass}`}>{icon}</span>
        <span className="leading-tight">
          <span className="display block text-[1.25rem] leading-none text-ink">{value}</span>
          <span className="mt-1 block text-[0.78rem] whitespace-nowrap text-muted">{label}</span>
        </span>
      </div>
    </li>
  );
}
