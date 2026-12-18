import Image from "next/image";
import { SITE, whatsappLink } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { ButtonAnchor, ButtonLink } from "@/components/ui";

/** Full-width navy closing band, with the truck photo rising from the bottom edge. */
export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="overflow-hidden bg-navy-800 pt-10 text-center text-white sm:pt-20 lg:pt-28">
      <div className="container-x">
        <h2 id="cta-title" className="display mx-auto max-w-[720px] text-[1.75rem] leading-[1.05] sm:text-[3.1rem] sm:leading-[1.02] lg:text-[3.6rem]">
          Get your free moving quote today.
        </h2>
        <p className="mx-auto mt-3 max-w-[540px] text-[0.86rem] leading-relaxed text-white/70 sm:mt-5 sm:text-[1rem]">
          No hidden charges and no obligation. Thousands of families and businesses have moved with Trans Cargo; let
          our experts handle every detail of yours, safely and stress-free.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-9 sm:flex sm:flex-row sm:justify-center sm:gap-3">
          <ButtonLink href="/request-quote" variant="accent" size="lg" className="col-span-2">
            Get your free quote <ArrowRightIcon className="size-4" />
          </ButtonLink>
          <ButtonAnchor href={`tel:${SITE.phone.tel}`} variant="light" size="lg">
            <PhoneIcon className="size-4 text-accent" /> {SITE.phone.display}
          </ButtonAnchor>
          <ButtonAnchor href={whatsappLink()} target="_blank" rel="noopener" variant="outline-light" size="lg">
            <WhatsAppIcon className="size-4" /> WhatsApp us
          </ButtonAnchor>
        </div>

        <div className="relative mx-auto mt-7 aspect-[16/8] max-w-[960px] overflow-hidden rounded-t-[1.25rem] sm:mt-16 sm:aspect-[16/7] sm:rounded-t-[1.5rem]">
          <Image
            src="/images/truck-side.webp"
            alt="Trans Cargo closed moving truck ready for household shifting in Chandigarh"
            fill
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-cover object-[center_70%]"
          />
        </div>
      </div>
    </section>
  );
}
