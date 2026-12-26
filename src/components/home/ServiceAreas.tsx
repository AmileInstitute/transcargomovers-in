import Image from "next/image";
import Link from "next/link";
import { CHANDIGARH_AREAS, HEAD_OFFICE, LOCATION_GROUPS, SITE, mapEmbed, mapsLink, officeAddress } from "@/lib/site";
import { OfficeDetails } from "@/components/page/BranchOffice";
import { SectionHeading, TextLink } from "@/components/ui";
import { ROUTE_PAGES, routeName } from "@/content/routes";

const CHIP =
  "inline-flex h-10 items-center rounded-full bg-white px-3.5 text-[0.82rem] font-medium whitespace-nowrap text-ink sm:h-9 sm:px-4 sm:text-[0.86rem] shadow-[0_1px_2px_rgba(11,18,36,0.06)] transition-colors hover:bg-navy-800 hover:text-white";

/** Route and room-shifting pages that have their own layout, so they are not in ROUTE_PAGES. */
const MORE_ROUTES = [
  { href: "/packers-and-movers-chandigarh-to-ambala-city", text: "Chandigarh to Ambala City" },
  { href: "/packers-and-movers-chandigarh-to-banur", text: "Chandigarh to Banur" },
  { href: "/packers-and-movers-chandigarh-to-una", text: "Chandigarh to Una" },
  { href: "/room-shifting-in-chandigarh", text: "Room and PG shifting" },
];

/** Region groups of town pages, then the route pages ("Chandigarh to Kangra"). */
const GROUPS = [
  ...LOCATION_GROUPS.map((g) => ({ title: g.region, links: g.places.map((p) => ({ href: p.slug, text: p.name })) })),
  ...(ROUTE_PAGES.length
    ? [{ title: "Popular routes from Chandigarh", links: [...ROUTE_PAGES.map((r) => ({ href: r.slug, text: routeName(r) })), ...MORE_ROUTES] }]
    : []),
];

export default function ServiceAreas() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="bg-white py-10 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="areas-title"
          align="center"
          title="Local shifting across Chandigarh, Mohali, Panchkula and Zirakpur."
          lead="Every sector of Chandigarh and the towns around it for local shifting, plus interstate moves to Delhi NCR, Mumbai, Bengaluru, Pune, Hyderabad and more."
        />

        <div className="mt-6 grid gap-2.5 sm:mt-12 sm:gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          <div className="relative min-h-[170px] overflow-hidden rounded-2xl bg-mist sm:min-h-[300px] sm:rounded-[var(--radius-card)] lg:col-span-5">
            <Image
              src="/images/truck-highway.webp"
              alt="Trans Cargo truck on a highway through the hills, moving household goods from Chandigarh"
              fill
              sizes="(min-width: 1024px) 470px, 100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent" />
            <p className="absolute right-4 bottom-4 left-4 text-[0.98rem] leading-snug font-semibold tracking-[-0.02em] text-white sm:right-6 sm:bottom-6 sm:left-6 sm:text-[1.2rem]">
              From the Chandigarh tricity to the hills of Himachal, and 100+ cities across India.
            </p>
          </div>

          <div className="min-w-0 rounded-2xl bg-mist p-4 sm:rounded-[var(--radius-card)] sm:p-8 lg:col-span-7">
            <div className="space-y-2.5 sm:space-y-7">
              <div>
                <h3 className="text-[0.76rem] font-semibold tracking-tight text-ink/60 sm:text-[0.82rem]">
                  Chandigarh sectors we serve
                </h3>
                <ul className="mt-2 flex flex-wrap gap-2 max-sm:snap-row max-sm:[--snap-w:auto] sm:mt-3">
                  {CHANDIGARH_AREAS.map((area) => (
                    <li
                      key={area}
                      className="inline-flex h-10 items-center rounded-full bg-white px-3.5 text-[0.82rem] font-medium whitespace-nowrap text-ink sm:h-9 sm:px-4 sm:text-[0.86rem] shadow-[0_1px_2px_rgba(11,18,36,0.06)]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 text-[0.78rem] text-muted sm:text-[0.82rem]">
                  Planning a family or student move? Read our{" "}
                  <Link
                    href="/blog/best-sectors-in-chandigarh-for-families-students"
                    className="font-medium text-navy-800 underline decoration-navy-800/30 underline-offset-4 hover:decoration-navy-800"
                  >
                    guide to Chandigarh sectors for families and students
                  </Link>
                  .
                </p>
              </div>
              {GROUPS.map((g) => (
                <div key={g.title}>
                  <h3 className="text-[0.76rem] font-semibold tracking-tight text-ink/60 sm:text-[0.82rem]">{g.title}</h3>
                  <ul className="mt-2 flex flex-wrap gap-2 max-sm:snap-row max-sm:[--snap-w:auto] sm:mt-3">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className={CHIP}>
                          {l.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <TextLink href="/location" className="mt-1.5 sm:mt-8">
              See every area we serve
            </TextLink>
          </div>
        </div>

        <div className="mt-8 sm:mt-20 lg:mt-24">
          <OfficeDetails
            headingId="head-office-title"
            headingAs="h3"
            title="Visit our head office in Manimajra, Chandigarh."
            lead="Walk in, call or WhatsApp our Chandigarh team for a free survey and a written quote. We answer 24/7."
            office={{
              name: "Trans Cargo Packers and Movers Chandigarh",
              address: officeAddress(HEAD_OFFICE),
              phone: SITE.phone,
              directionsUrl: mapsLink(HEAD_OFFICE),
              mapSrc: mapEmbed(HEAD_OFFICE),
            }}
          />
        </div>
      </div>
    </section>
  );
}
