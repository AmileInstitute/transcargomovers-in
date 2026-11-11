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
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="grid grid-cols-3">
          <a
            href={`tel:${SITE.phone.tel}`}
            className="flex h-16 flex-col items-center justify-center gap-1 text-[0.75rem] font-semibold text-navy-800"
          >
            <PhoneIcon className="size-5" />
            Call now
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
            className="flex h-16 flex-col items-center justify-center gap-1 border-x border-line text-[0.75rem] font-semibold text-whatsapp"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
          <Link
            href="/#quote"
            className="flex h-16 flex-col items-center justify-center gap-1 bg-accent text-[0.75rem] font-semibold text-white"
          >
            <span aria-hidden="true" className="text-lg leading-5">
              ₹
            </span>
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
