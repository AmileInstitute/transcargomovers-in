import Link from "next/link";
import { SITE, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

/**
 * Conversion dock:
 *  - mobile/tablet: fixed bottom bar with Call · WhatsApp · Quote
 *  - desktop: floating WhatsApp button
 */
export default function ContactDock() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-2.5 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-16px_rgba(11,18,36,0.25)] sm:px-3 sm:pt-2 sm:pb-[calc(0.5rem+env(safe-area-inset-bottom))] lg:hidden">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <a
            href={`tel:${SITE.phone.tel}`}
            className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-mist text-[0.8rem] font-semibold text-ink sm:h-12"
          >
            <PhoneIcon className="size-4" />
            Call
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
            className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-whatsapp text-[0.8rem] font-semibold text-white sm:h-12"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
          <Link
            href="/#quote"
            className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-navy-800 text-[0.8rem] font-semibold text-white sm:h-12"
          >
            Free quote
          </Link>
        </div>
      </div>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat with Trans Cargo on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-8px_rgba(31,168,85,0.6)] transition-transform hover:scale-105 lg:grid"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}
