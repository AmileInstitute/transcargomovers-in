import Image from "next/image";
import Link from "next/link";
import { NAV, SERVICES, SITE } from "@/lib/site";
import { ChevronDownIcon, PhoneIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import MobileMenu from "./MobileMenu";

const link =
  "flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.86rem] font-medium text-ink/75 transition-colors hover:bg-mist hover:text-ink xl:px-3";

/**
 * Three-part header like a product site: navigation on the left, logo in the
 * middle, call + quote on the right. On mobile: logo left, actions right.
 */
export default function Header() {
  return (
    // Solid background on purpose: backdrop-filter would trap the fixed mobile menu panel.
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white">
      <div className="container-x flex h-14 items-center justify-between gap-4 sm:h-16 lg:grid lg:h-[72px] lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV.filter((i) => i.href !== "/").map((item) =>
              "children" in item ? (
                <li key={item.label} className="group relative">
                  <button type="button" aria-haspopup="true" className={link}>
                    {item.label}
                    <ChevronDownIcon className="size-3.5 transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180" />
                  </button>
                  <div className="invisible absolute top-full left-0 w-[320px] translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="rounded-2xl border border-line bg-white p-2 shadow-lift">
                      {SERVICES.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={s.slug}
                            className="flex flex-col rounded-xl px-3.5 py-2.5 transition-colors hover:bg-mist"
                          >
                            <span className="text-[0.9rem] font-semibold tracking-tight text-ink">{s.name}</span>
                            <span className="mt-0.5 line-clamp-1 text-[0.78rem] text-muted">{s.description}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.label} className={item.href === "/blog" ? "hidden xl:block" : undefined}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <Link href="/" aria-label={`${SITE.name} — Home`} className="shrink-0 lg:justify-self-center">
          <Image
            src="/images/logo.webp"
            alt={`${SITE.name} logo`}
            width={340}
            height={117}
            loading="eager"
            sizes="140px"
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <a
            href={`tel:${SITE.phone.tel}`}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.86rem] font-semibold tracking-tight text-ink transition-colors hover:bg-mist xl:flex"
            aria-label={`Call ${SITE.phone.display}`}
          >
            <PhoneIcon className="size-4 text-accent" />
            {SITE.phone.display}
          </a>
          <a
            href={`tel:${SITE.phone.tel}`}
            aria-label={`Call ${SITE.phone.display}`}
            className="grid size-10 place-items-center rounded-full bg-mist text-ink xl:hidden"
          >
            <PhoneIcon className="size-[18px]" />
          </a>
          <ButtonLink href="/#quote" className="max-sm:hidden">
            Get free quote
          </ButtonLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
