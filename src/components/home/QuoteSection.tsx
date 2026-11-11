import Image from "next/image";
import { TESTIMONIALS } from "@/lib/site";
import { StarIcon } from "@/components/icons";
import QuoteForm from "./QuoteForm";

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

const AVATAR_BG = ["bg-accent", "bg-navy-600", "bg-[#8a5a2b]", "bg-[#2f5d62]"];

export default function QuoteSection() {
  return (
    <section id="quote" aria-labelledby="quote-title" className="grid bg-navy-950 lg:grid-cols-2">
      <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-full">
        <Image
          src="/images/quote-mover-boxes.webp"
          alt="Trans Cargo mover carrying stacked cartons from the loading bay to the truck"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[center_40%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy-950/30" />
      </div>

      <div className="px-5 py-14 sm:px-10 lg:px-14 lg:py-20 xl:px-20">
        <div className="max-w-[560px]">
          <h2 id="quote-title" className="text-[1.9rem] leading-[1.1] font-medium tracking-[-0.03em] text-white sm:text-[2.3rem]">
            Get your free shifting quote in minutes
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-white/65">
            Tell us where you&rsquo;re moving. Our Chandigarh team calls you back with a detailed, transparent estimate
            tailored to your move, with no hidden charges.
          </p>

          <div className="mt-10">
            <QuoteForm />
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-[3.2rem] leading-none font-medium tracking-[-0.04em] text-white">2,500+</p>
              <p className="mt-3 max-w-[260px] text-[0.88rem] leading-relaxed text-white/65">
                Successful moves for families and businesses that chose a dependable, worry-free shift.
              </p>
            </div>
            <div className="sm:text-right">
              <div className="flex -space-x-2 sm:justify-end" aria-hidden="true">
                {TESTIMONIALS.map((t, i) => (
                  <span
                    key={t.name}
                    className={`grid size-10 place-items-center rounded-full border-2 border-navy-950 text-[0.75rem] font-semibold text-white ${AVATAR_BG[i % AVATAR_BG.length]}`}
                  >
                    {initials(t.name)}
                  </span>
                ))}
                <span className="grid size-10 place-items-center rounded-full border-2 border-navy-950 bg-white text-accent">
                  <StarIcon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-[0.8rem] text-white/60">Trusted by 2,450+ happy clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
