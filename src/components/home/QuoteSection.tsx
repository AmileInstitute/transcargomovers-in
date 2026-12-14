import Image from "next/image";
import { SITE, TESTIMONIALS, whatsappLink } from "@/lib/site";
import { PhoneIcon, StarIcon, WhatsAppIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui";
import QuoteForm from "./QuoteForm";

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

const AVATAR_BG = ["bg-navy-800", "bg-accent", "bg-navy-600", "bg-[#7a5a3a]"];

/**
 * Full-width navy band (same colour as the closing CTA) holding the quote form.
 * `place` names the town in the heading, so a city page asks for a quote in that city.
 */
export default function QuoteSection({
  place = "Chandigarh",
  defaultFrom,
  defaultTo,
}: {
  place?: string;
  defaultFrom?: string;
  defaultTo?: string;
}) {
  return (
    <section id="quote" aria-labelledby="quote-title" className="quote-band relative isolate overflow-hidden bg-navy-800 py-10 text-white sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="quote-title"
          align="center"
          tone="dark"
          title={`Get a free shifting quote in ${place}.`}
          lead="Tell us where you are moving. Our team calls you back with a detailed, transparent estimate, with no hidden charges."
        />

        <div className="mt-6 grid gap-3 sm:mt-12 sm:gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          <div className="reveal group relative min-h-[200px] overflow-hidden rounded-[1.25rem] bg-navy-700 sm:min-h-[420px] sm:rounded-[1.75rem] lg:col-span-5 lg:min-h-0">
            <Image
              src="/images/doorstep.webp"
              alt="Trans Cargo mover handing a sealed carton to a couple at the door of their new home"
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover object-[center_30%] transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
            />
            <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-4 rounded-xl bg-white/95 px-3.5 py-2.5 shadow-card backdrop-blur sm:right-auto sm:bottom-3 sm:left-3 sm:min-w-[300px] sm:rounded-2xl sm:p-4">
              <div>
                <p className="display text-[1.3rem] leading-none text-ink sm:text-[1.6rem]">2,500+</p>
                <p className="mt-1 text-[0.72rem] text-muted sm:mt-1.5 sm:text-[0.78rem]">Happy, worry-free moves</p>
              </div>
              <div className="flex -space-x-2" aria-hidden="true">
                {TESTIMONIALS.slice(0, 3).map((t, i) => (
                  <span
                    key={t.name}
                    className={`grid size-8 place-items-center rounded-full border-2 border-white text-[0.66rem] font-semibold text-white sm:size-9 sm:text-[0.7rem] ${AVATAR_BG[i % AVATAR_BG.length]}`}
                  >
                    {initials(t.name)}
                  </span>
                ))}
                <span className="grid size-8 place-items-center rounded-full border-2 border-white bg-accent-50 text-accent sm:size-9">
                  <StarIcon className="size-3.5" />
                </span>
              </div>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <div className="rounded-[1.25rem] bg-white p-4 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] sm:rounded-[1.75rem] sm:p-8 lg:p-10">
              <QuoteForm defaultFrom={defaultFrom} defaultTo={defaultTo} />
            </div>

            <div className="mt-3 flex flex-col gap-2.5 rounded-[1.25rem] bg-white/[0.07] p-3 ring-1 ring-white/10 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:p-4 sm:px-6">
              <p className="text-center text-[0.82rem] text-white/75 sm:text-left sm:text-[0.88rem]">Prefer to talk? We answer 24/7.</p>
              <div className="flex gap-2">
                <a
                  href={`tel:${SITE.phone.tel}`}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 text-[0.84rem] font-semibold text-ink ring-1 ring-line transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift sm:flex-none"
                >
                  <PhoneIcon className="size-4 text-accent" /> Call
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-[0.84rem] font-semibold text-white transition-[translate,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:flex-none"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
