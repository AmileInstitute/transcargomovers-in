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
        className="grid size-10 place-items-center rounded-full border border-line text-ink"
      >
        {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-line bg-white"
      >
        <nav aria-label="Mobile" className="container-x py-6">
          <ul className="divide-y divide-line">
            {NAV.filter((i) => !("children" in i)).map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-3.5 font-display text-xl font-medium tracking-tight text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[0.8rem] font-medium uppercase tracking-[0.12em] text-muted">Services</p>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.slug}
                  onClick={close}
                  className="block rounded-[3px] bg-cream px-3 py-3 text-[0.9rem] font-medium text-ink"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3">
            <Link
              href="/#quote"
              onClick={close}
              className="flex h-12 items-center justify-center rounded-[3px] bg-accent font-semibold text-white"
            >
              Get free quote
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${SITE.phone.tel}`}
                className="flex h-12 items-center justify-center gap-2 rounded-[3px] border border-line font-semibold text-ink"
              >
                <PhoneIcon className="size-4" /> Call
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener"
                className="flex h-12 items-center justify-center gap-2 rounded-[3px] bg-whatsapp font-semibold text-white"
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
