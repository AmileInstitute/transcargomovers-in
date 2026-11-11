import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { COMPANY_LINKS, LOCATION_GROUPS, OFFICES, SERVICES, SITE, officeAddress } from "@/lib/site";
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
  const [head] = OFFICES;
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-x pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${SITE.name} — Home`} className="inline-block rounded-[4px] bg-white p-2">
              <Image src="/images/logo.webp" alt={`${SITE.name} logo`} width={340} height={117} sizes="170px" className="h-12 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-[0.92rem] leading-relaxed">
              Trans Cargo Packers and Movers Chandigarh offers premium packing and moving for homes, offices, vehicles
              and business goods, handled with professionalism, precision and care at every step since {SITE.foundingYear}.
            </p>
            <ul className="mt-6 flex gap-2" aria-label="Social media">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${SITE.shortName} on ${label}`}
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-accent-bright hover:bg-accent-bright hover:text-white"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className="text-[0.95rem] font-semibold tracking-tight text-white">
              Our services
            </h2>
            <ul className="mt-5 space-y-3 text-[0.92rem]">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={s.slug} className="transition-colors hover:text-white">
                    {s.title.charAt(0).toUpperCase() + s.title.slice(1)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company" className="lg:col-span-2">
            <h2 id="footer-company" className="text-[0.95rem] font-semibold tracking-tight text-white">
              Company
            </h2>
            <ul className="mt-5 space-y-3 text-[0.92rem]">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[0.95rem] font-semibold tracking-tight text-white">Contact us</h2>
            <address className="mt-5 space-y-4 text-[0.92rem] not-italic">
              <p className="flex gap-3">
                <PinIcon className="mt-0.5 size-[18px] shrink-0 text-accent-bright" />
                <span>{officeAddress(head)}</span>
              </p>
              <p>
                <a href={`tel:${SITE.phone.tel}`} className="flex gap-3 transition-colors hover:text-white">
                  <PhoneIcon className="mt-0.5 size-[18px] shrink-0 text-accent-bright" />
                  {SITE.phone.display}
                </a>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="flex gap-3 break-all transition-colors hover:text-white">
                  <MailIcon className="mt-0.5 size-[18px] shrink-0 text-accent-bright" />
                  {SITE.email}
                </a>
              </p>
              <p className="flex gap-3">
                <ClockIcon className="mt-0.5 size-[18px] shrink-0 text-accent-bright" />
                Open 24 hours, 7 days a week
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <h2 className="text-[0.95rem] font-semibold tracking-tight text-white">Packers and movers near you</h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.88rem]">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Chandigarh
              </Link>
            </li>
            {LOCATION_GROUPS.flatMap((g) => g.places).map((p) => (
              <li key={p.slug}>
                <Link href={p.slug} className="transition-colors hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 text-[0.82rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {SITE.legalName}. All rights reserved.
          </p>
          <p className="flex gap-5">
            <Link href="/sitemap.xml" className="hover:text-white" prefetch={false}>
              Sitemap
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
