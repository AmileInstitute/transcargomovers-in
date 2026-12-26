import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { COMPANY_LINKS, HEAD_OFFICE, LOCATION_GROUPS, SERVICES, SITE, officeAddress } from "@/lib/site";
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  PinterestIcon,
  XIcon,
} from "@/components/icons";

const SOCIALS = [
  { label: "Facebook", href: SITE.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: SITE.social.instagram, Icon: InstagramIcon },
  { label: "X (Twitter)", href: SITE.social.x, Icon: XIcon },
  { label: "LinkedIn", href: SITE.social.linkedin, Icon: LinkedinIcon },
  { label: "Pinterest", href: SITE.social.pinterest, Icon: PinterestIcon },
];

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="bg-mist text-ink/70">
      <div className="container-x pt-10 pb-8 sm:pt-16 sm:pb-10 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-1 sm:gap-12 lg:grid-cols-12">
          <div className="col-span-2 sm:col-span-1 lg:col-span-4">
            <Link href="/" aria-label={`${SITE.name} — Home`} className="inline-block">
              <Image src="/images/logo.webp" alt={`${SITE.name} logo`} width={340} height={117} sizes="170px" className="h-10 w-auto mix-blend-multiply sm:h-12" />
            </Link>
            <p className="mt-4 max-w-sm text-[0.84rem] leading-relaxed sm:mt-6 sm:text-[0.92rem]">
              Trans Cargo Packers and Movers Chandigarh offers premium packing and moving for homes, offices, vehicles
              and business goods, handled with professionalism, precision and care at every step since {SITE.foundingYear}.
            </p>
            <ul className="mt-4 flex gap-2 sm:mt-6" aria-label="Social media">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${SITE.shortName} on ${label}`}
                    className="grid size-10 place-items-center rounded-full bg-white text-ink/75 shadow-[0_1px_2px_rgba(11,18,36,0.06)] transition-colors hover:bg-navy-800 hover:text-white"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className="text-[0.86rem] font-semibold tracking-tight text-ink sm:text-[0.92rem]">
              Our services
            </h2>
            <ul className="mt-3 space-y-2.5 text-[0.82rem] sm:mt-5 sm:space-y-3 sm:text-[0.92rem]">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={s.slug} className="transition-colors hover:text-ink">
                    {s.title.charAt(0).toUpperCase() + s.title.slice(1)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company" className="lg:col-span-2">
            <h2 id="footer-company" className="text-[0.86rem] font-semibold tracking-tight text-ink sm:text-[0.92rem]">
              Company
            </h2>
            <ul className="mt-3 space-y-2.5 text-[0.82rem] sm:mt-5 sm:space-y-3 sm:text-[0.92rem]">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h2 className="text-[0.86rem] font-semibold tracking-tight text-ink sm:text-[0.92rem]">Contact us</h2>
            <address className="mt-3 space-y-3 text-[0.84rem] not-italic sm:mt-5 sm:space-y-4 sm:text-[0.92rem]">
              <p className="flex gap-3">
                <PinIcon className="mt-0.5 size-[18px] shrink-0 text-accent" />
                <span>{officeAddress(HEAD_OFFICE)}</span>
              </p>
              <p className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 size-[18px] shrink-0 text-accent" />
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a href={`tel:${SITE.phone.tel}`} className="transition-colors hover:text-ink">
                    {SITE.phone.display}
                  </a>
                  <span aria-hidden="true" className="text-ink/30">
                    /
                  </span>
                  <a href={`tel:${SITE.secondaryPhone.tel}`} className="transition-colors hover:text-ink">
                    {SITE.secondaryPhone.display}
                  </a>
                </span>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="flex gap-3 break-all transition-colors hover:text-ink">
                  <MailIcon className="mt-0.5 size-[18px] shrink-0 text-accent" />
                  {SITE.email}
                </a>
              </p>
              <p className="flex gap-3">
                <ClockIcon className="mt-0.5 size-[18px] shrink-0 text-accent" />
                Open 24 hours, 7 days a week
              </p>
              <p>GSTIN: {SITE.gstin}</p>
            </address>
          </div>
        </div>

        <div className="mt-8 border-t border-ink/10 pt-6 sm:mt-14 sm:pt-8">
          <h2 className="text-[0.86rem] font-semibold tracking-tight text-ink sm:text-[0.92rem]">Areas we serve</h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8rem] sm:mt-4 sm:gap-x-5 sm:gap-y-2 sm:text-[0.88rem]">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Chandigarh
              </Link>
            </li>
            {LOCATION_GROUPS.flatMap((g) => g.places).map((p) => (
              <li key={p.slug}>
                <Link href={p.slug} className="transition-colors hover:text-ink">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-ink/10 pt-6 text-[0.76rem] sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pt-8 sm:text-[0.82rem]">
          <p>
            © <CopyrightYear /> {SITE.legalName}. All rights reserved.
          </p>
          <p>
            Designed and Developed by{" "}
            <a
              href="https://www.marketingpulse.in/web-design-development"
              target="_blank"
              rel="noopener"
              className="font-medium text-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              Marketing Pulse
            </a>
          </p>
          <p className="flex gap-5">
            <Link href="/sitemap.xml" className="hover:text-ink" prefetch={false}>
              Sitemap
            </Link>
            <Link href="/contact" className="hover:text-ink">
              Contact
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
