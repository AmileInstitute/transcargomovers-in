import Image from "next/image";
import Link from "next/link";
import { NAV, SERVICES, SITE } from "@/lib/site";
import { ChevronDownIcon, PhoneIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    // Solid background on purpose: backdrop-filter would trap the fixed mobile menu panel.
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[76px]">
        <Link href="/" aria-label={`${SITE.name} — Home`} className="shrink-0">
          <Image
            src="/images/logo.webp"
            alt={`${SITE.name} logo`}
            width={340}
            height={117}
            loading="eager"
            sizes="150px"
            className="h-10 w-auto lg:h-12"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) =>
              "children" in item ? (
                <li key={item.label} className="group relative">
                  <button
                    type="button"
                    aria-haspopup="true"
                    className="flex items-center gap-1 rounded-[3px] px-3 py-2 text-[0.9rem] font-medium text-ink/80 transition-colors hover:text-ink"
                  >
                    {item.label}
                    <ChevronDownIcon className="size-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                  </button>
                  <div className="invisible absolute left-1/2 top-full w-[300px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="rounded-[4px] border border-line bg-white p-2 shadow-[0_24px_48px_-24px_rgba(2,10,31,0.35)]">
                      {SERVICES.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={s.slug}
                            className="flex items-center justify-between rounded-[3px] px-3 py-2.5 text-[0.9rem] text-ink/80 transition-colors hover:bg-cream hover:text-ink"
                          >
                            {s.title.charAt(0).toUpperCase() + s.title.slice(1)}
                            <span aria-hidden="true" className="size-1.5 rounded-[1px] bg-accent-bright" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="rounded-[3px] px-3 py-2 text-[0.9rem] font-medium text-ink/80 transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${SITE.phone.tel}`}
            className="hidden items-center gap-3 pr-2 xl:flex"
            aria-label={`Call ${SITE.phone.display}`}
          >
            <span className="grid size-10 place-items-center rounded-full bg-accent-50 text-accent">
              <PhoneIcon className="size-[18px]" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.72rem] text-muted">Call us 24/7</span>
              <span className="block text-[0.95rem] font-semibold tracking-tight text-ink">
                {SITE.phone.display}
              </span>
            </span>
          </a>
          <a
            href={`tel:${SITE.phone.tel}`}
            aria-label={`Call ${SITE.phone.display}`}
            className="grid size-10 place-items-center rounded-full bg-accent-50 text-accent xl:hidden"
          >
            <PhoneIcon className="size-[18px]" />
          </a>
          <ButtonLink href="/#quote" className="h-11 max-sm:hidden">
            Get free quote
          </ButtonLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
