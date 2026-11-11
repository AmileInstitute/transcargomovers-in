import Image from "next/image";
import { SITE, whatsappLink } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { ButtonAnchor, ButtonLink, Eyebrow } from "@/components/ui";

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-white pb-20 lg:pb-28">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[6px] bg-navy-950 px-6 py-16 text-center text-white sm:px-12 lg:py-24">
          <Image
            src="/images/mover-packing.webp"
            alt=""
            fill
            sizes="(min-width: 1240px) 1180px, 100vw"
            className="-z-20 object-cover opacity-40"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(2,10,31,0.55)_0%,rgba(2,10,31,0.92)_70%)]" />

          <Eyebrow tone="dark" className="justify-center">
            Free quote · No hidden charges
          </Eyebrow>
          <h2 id="cta-title" className="mx-auto mt-5 max-w-[720px] text-[2.3rem] leading-[1.04] font-medium tracking-[-0.035em] sm:text-[3.2rem] lg:text-[3.8rem]">
            Your next move starts here.
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[0.98rem] leading-relaxed text-white/75">
            Thousands of families and businesses have moved with confidence using Trans Cargo. Reach out today and let
            our experts handle every detail, safely, affordably and stress-free.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="#quote">
              Get your free quote <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonAnchor href={`tel:${SITE.phone.tel}`} variant="light">
              <PhoneIcon className="size-4" /> {SITE.phone.display}
            </ButtonAnchor>
            <ButtonAnchor href={whatsappLink()} target="_blank" rel="noopener" variant="whatsapp">
              <WhatsAppIcon className="size-4" /> WhatsApp us
            </ButtonAnchor>
          </div>
        </div>
      </div>
    </section>
  );
}
