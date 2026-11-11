import { FAQS, SITE, whatsappLink } from "@/lib/site";
import { PhoneIcon, PlusIcon, WhatsAppIcon } from "@/components/icons";
import { ButtonAnchor, SectionHeading } from "@/components/ui";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQs"
              title="Questions about shifting with packers and movers in Chandigarh"
            />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">
              Clear, honest answers about cost, insurance, timing and what to expect on moving day.
            </p>

            <div className="mt-8 rounded-[4px] bg-navy-950 p-7 text-white">
              <p className="font-display text-[1.35rem] font-medium tracking-[-0.02em]">Still have a question?</p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-white/65">
                Talk to a moving expert now. We&rsquo;re available 24/7.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonAnchor href={`tel:${SITE.phone.tel}`}>
                  <PhoneIcon className="size-4" /> Call now
                </ButtonAnchor>
                <ButtonAnchor href={whatsappLink()} target="_blank" rel="noopener" variant="whatsapp">
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </ButtonAnchor>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-line border-y border-line">
            {FAQS.map((f, i) => (
              <li key={f.q}>
                <details className="group" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
                    <h3 className="text-[1.08rem] leading-snug font-medium tracking-[-0.015em] text-ink">{f.q}</h3>
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white">
                      <PlusIcon className="size-4" />
                    </span>
                  </summary>
                  <p className="-mt-1 max-w-[640px] pr-12 pb-6 text-[0.95rem] leading-relaxed text-muted">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
