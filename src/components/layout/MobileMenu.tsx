"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV, SERVICES, SITE, whatsappLink } from "@/lib/site";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-10 place-items-center rounded-full bg-navy-800 text-white"
      >
        {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-14 bottom-0 z-50 overflow-y-auto border-t border-line bg-white sm:top-16"
      >
        <nav aria-label="Mobile" className="container-x py-4 sm:py-6">
          <ul className="divide-y divide-line">
            {NAV.filter((i) => !("children" in i)).map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="display block py-3 text-[1.15rem] text-ink sm:py-3.5 sm:text-[1.35rem]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[0.78rem] font-medium text-muted sm:mt-8 sm:text-[0.8rem]">Services</p>
          <ul className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.slug}
                  onClick={close}
                  className="flex min-h-11 items-center rounded-xl bg-mist px-3.5 py-2.5 text-[0.84rem] leading-snug font-medium text-ink sm:block sm:min-h-0 sm:rounded-2xl sm:px-4 sm:py-3.5 sm:text-[0.9rem] sm:leading-normal"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-5 grid gap-2.5 sm:mt-8 sm:gap-3">
            <Link
              href="/#quote"
              onClick={close}
              className="flex h-11 items-center justify-center rounded-full bg-navy-800 text-[0.9rem] font-semibold text-white sm:h-12 sm:text-base"
            >
              Get free quote
            </Link>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <a
                href={`tel:${SITE.phone.tel}`}
                className="flex h-11 items-center justify-center gap-2 rounded-full text-[0.9rem] font-semibold text-ink ring-1 ring-inset ring-line sm:h-12 sm:text-base"
              >
                <PhoneIcon className="size-4" /> Call
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener"
                className="flex h-11 items-center justify-center gap-2 rounded-full bg-whatsapp text-[0.9rem] font-semibold text-white sm:h-12 sm:text-base"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
