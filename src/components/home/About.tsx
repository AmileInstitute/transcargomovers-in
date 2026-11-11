import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { ArrowUpRightIcon, BadgeCheckIcon, CheckIcon } from "@/components/icons";
import { Eyebrow } from "@/components/ui";

const POINTS = ["24/7 customer assistance", "Professional moving process", "Skilled packing staff", "Damage-free handling"];

export default function About() {
  return (
    <section aria-labelledby="about-title" className="bg-white py-20 lg:py-28">
      <div className="container-x relative lg:min-h-[600px]">
        <div className="reveal relative z-10 mx-auto max-w-[640px] text-center lg:pt-16">
          <h2 id="about-title" className="font-display">
            <Eyebrow as="span" className="justify-center">
              Welcome to Trans Cargo Packers &amp; Movers
            </Eyebrow>
            <span className="mt-5 block text-[4.2rem] leading-[0.9] font-semibold tracking-[-0.055em] text-ink sm:text-[6rem] lg:text-[7.5rem]">
              About us
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-[560px] text-[0.98rem] leading-[1.75] text-muted">
            Since {SITE.foundingYear}, <strong className="font-semibold text-ink">Trans Cargo Packers and Movers Chandigarh</strong>{" "}
            has built its name on one rule: do the job right, every single time. Our trained packers, premium packing
            materials and GPS-enabled vehicles move homes, offices and vehicles across the Chandigarh tricity and 100+
            cities in India, safely and on schedule. That is why families and businesses call us the movers and packers
            in Chandigarh they trust.
          </p>

          <ul className="mx-auto mt-8 grid max-w-[520px] grid-cols-2 gap-x-6 gap-y-3 text-left text-[0.88rem] text-ink">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-50 text-accent">
                  <CheckIcon className="size-3" strokeWidth={2.6} />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <Link
            href="/about-us"
            className="mt-9 inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-[0.9rem] font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            More about Trans Cargo <ArrowUpRightIcon className="size-4" />
          </Link>
        </div>

        {/* Floating media & proof cards (grid on mobile, scattered on desktop like the reference) */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:contents">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-[4px] lg:absolute lg:top-0 lg:left-[4%] lg:aspect-square lg:w-[170px] xl:left-[7%]">
            <Image
              src="/images/about-mover-boxes.webp"
              alt="Smiling Trans Cargo packer with sealed moving cartons"
              fill
              sizes="(min-width: 1024px) 170px, 50vw"
              className="object-cover"
            />
          </figure>

          <div className="flex flex-col items-center justify-center rounded-[4px] bg-cream p-5 text-center lg:absolute lg:top-[16%] lg:right-[6%] lg:w-[170px] xl:right-[9%]">
            <BadgeCheckIcon className="size-7 text-accent" />
            <p className="mt-3 text-[0.82rem] leading-snug font-medium text-ink">
              IBA-approved, verified &amp; trained packers
            </p>
          </div>

          <div className="flex flex-col justify-center rounded-[4px] bg-cream p-5 lg:absolute lg:bottom-[12%] lg:left-[2%] lg:w-[180px] xl:left-[5%]">
            <p className="flex items-start font-display text-[2.6rem] leading-none font-medium tracking-[-0.04em] text-ink">
              7+
              <span aria-hidden="true" className="mt-1 ml-1 size-2.5 rounded-full bg-accent-bright" />
            </p>
            <p className="mt-2 text-[0.82rem] font-medium text-muted">Years of moving experience</p>
          </div>

          <figure className="relative aspect-[4/3] overflow-hidden rounded-[4px] lg:absolute lg:right-[3%] lg:bottom-0 lg:aspect-[4/5] lg:w-[180px] xl:right-[6%]">
            <Image
              src="/images/about-fragile-box.webp"
              alt="Mover carrying a carton labelled fragile with care"
              fill
              sizes="(min-width: 1024px) 180px, 50vw"
              className="object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
