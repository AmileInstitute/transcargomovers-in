import { FAQS, SITE, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import FaqList from "@/components/page/FaqList";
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
          <FaqList faqs={FAQS} />
        </div>
      </div>
    </section>
  );
}
