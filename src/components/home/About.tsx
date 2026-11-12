import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { CheckIcon } from "@/components/icons";
import { TextLink } from "@/components/ui";

const POINTS = ["24/7 customer assistance", "Skilled packing staff", "GPS-enabled vehicles", "Damage-free handling"];

/** Inline highlighted link inside the big statement, like a tag dropped into the sentence. */
function Chip({ href, children, tone = "navy" }: { href: string; children: ReactNode; tone?: "navy" | "accent" }) {
  return (
    <Link
      href={href}
      className={`mx-0.5 inline-block rounded-full px-2.5 py-0.5 sm:px-3.5 align-[0.08em] text-[0.82em] leading-[1.35] text-white transition-transform duration-200 hover:-translate-y-0.5 ${
        tone === "navy" ? "bg-navy-800" : "bg-accent"
      }`}
    >
      {children}
    </Link>
  );
}

export default function About() {
  return (
    <section aria-labelledby="about-title" className="bg-white py-10 sm:py-20 lg:py-32">
      <div className="container-x">
        <div className="reveal mx-auto max-w-[920px] text-center">
          <h2 id="about-title" className="display text-[1.55rem] leading-[1.1] text-ink sm:text-[2.4rem] sm:leading-[1.06] lg:text-[2.75rem]">
            About Trans Cargo Packers and Movers Chandigarh.
          </h2>

          <p className="mt-4 text-[1.18rem] leading-[1.42] font-medium tracking-[-0.025em] text-ink sm:mt-8 sm:text-[2rem] sm:leading-[1.35] lg:text-[2.35rem]">
            Since {SITE.foundingYear} we have handled{" "}
            <Chip href="/household-shifting-services">household shifting</Chip> for families,{" "}
            <Chip href="/office-shifting-services">office relocation</Chip> for businesses and{" "}
            <Chip href="/car-transportation-services" tone="accent">
              car transport
            </Chip>{" "}
            <span className="text-ink/45">to 100+ cities, with trained packers and transit insurance on every move.</span>
          </p>

          <p className="mx-auto mt-4 max-w-[620px] text-[0.86rem] leading-[1.65] text-muted sm:mt-8 sm:text-[0.98rem] sm:leading-[1.75]">
            <strong className="font-semibold text-ink">Trans Cargo Packers and Movers Chandigarh</strong> has built its
            name on one rule: do the job right, every single time. Premium packing material, trained crews and
            GPS-enabled vehicles are why families and businesses call us the movers and packers in Chandigarh they trust.
          </p>

          <ul className="mx-auto mt-5 grid max-w-[720px] grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:justify-center">
            {POINTS.map((p) => (
              <li
                key={p}
                className="inline-flex items-center gap-1.5 rounded-xl bg-mist px-3 py-2.5 text-left text-[0.76rem] leading-tight font-medium text-ink sm:gap-2 sm:rounded-full sm:px-3.5 sm:py-2 sm:text-[0.84rem] sm:leading-normal"
              >
                <CheckIcon className="size-3.5 shrink-0 text-accent" strokeWidth={2.6} />
                {p}
              </li>
            ))}
          </ul>

          <TextLink href="/about-us" className="mt-5 sm:mt-9">
            More about Trans Cargo
          </TextLink>
        </div>
      </div>
    </section>
  );
}
