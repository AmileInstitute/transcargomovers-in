import { FAQS, SITE, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import FaqList from "@/components/page/FaqList";
import { ButtonAnchor, SectionHeading, TextLink } from "@/components/ui";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist py-10 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="faq-title"
          align="center"
          title="Frequently asked questions about shifting in Chandigarh."
          lead="Clear, honest answers about cost, insurance, timing and what to expect on moving day."
        />

        <div className="mx-auto mt-6 max-w-[820px] sm:mt-12 lg:mt-14">
          <FaqList faqs={FAQS} />

          <TextLink href="/faq" className="mt-4 sm:mt-6">
            All questions about booking, packing, insurance and storage
          </TextLink>

          <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-mist p-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:rounded-[var(--radius-card)] sm:p-7">
            <div>
              <p className="text-[0.98rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.1rem]">Still have a question?</p>
              <p className="mt-0.5 text-[0.82rem] text-muted sm:mt-1 sm:text-[0.9rem]">Talk to a moving expert now. We&rsquo;re available 24/7.</p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-row">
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
    </section>
  );
}
