import type { Branch } from "@/lib/branches";
import { ArrowUpRightIcon, PhoneIcon, PinIcon, StarIcon } from "@/components/icons";
import { ButtonAnchor, cx } from "@/components/ui";

export type OfficeInfo = {
  /** Business name as on its Google Business Profile. */
  name: string;
  address: string;
  phone: { display: string; tel: string };
  /** Opens the office in Google Maps (profile link when we have it). */
  directionsUrl: string;
  /** Google Maps embed URL for the map panel. */
  mapSrc: string;
  /** Google Business Profile link, shown as "See our reviews on Google". */
  reviewsUrl?: string;
  /** Rating and review count on that profile. */
  google?: { rating: string; reviews: number };
};

/**
 * Office card (name, address, phone, directions) beside a lazy-loaded map. Used for
 * the head office on the homepage and for a town's branch on its location page.
 */
export function OfficeDetails({
  office,
  title,
  lead,
  headingId,
  headingAs: H = "h2",
}: {
  office: OfficeInfo;
  title: string;
  lead: string;
  headingId: string;
  headingAs?: "h2" | "h3";
}) {
  return (
    <div className="grid gap-2.5 sm:gap-4 lg:grid-cols-12 lg:gap-5">
      <div className="flex min-w-0 flex-col rounded-[1.25rem] bg-mist p-4 sm:rounded-[1.75rem] sm:p-8 lg:col-span-5 lg:p-10">
        <H
          id={headingId}
          className={cx("display leading-[1.06] text-ink", H === "h2" ? "text-[1.55rem] sm:text-[2.4rem]" : "text-[1.35rem] sm:text-[2.1rem]")}
        >
          {title}
        </H>
        <p className="mt-2 text-[0.86rem] leading-relaxed text-muted sm:mt-4 sm:text-[1rem]">{lead}</p>

        <div className="mt-4 rounded-xl bg-white p-3.5 shadow-card sm:mt-8 sm:rounded-2xl sm:p-6">
          <p className="text-[0.9rem] font-semibold tracking-[-0.015em] text-ink sm:text-[1rem]">{office.name}</p>
          <address className="mt-2.5 space-y-2.5 text-[0.84rem] leading-relaxed text-ink/80 not-italic sm:mt-4 sm:space-y-3.5 sm:text-[0.92rem]">
            <span className="flex gap-3">
              <PinIcon className="mt-0.5 size-[18px] shrink-0 text-accent" />
              {office.address}
            </span>
            <a
              href={`tel:${office.phone.tel}`}
              className="flex items-center gap-3 font-semibold text-ink transition-colors hover:text-accent"
            >
              <PhoneIcon className="size-[18px] shrink-0 text-accent" />
              {office.phone.display}
            </a>
          </address>
          {office.reviewsUrl && (
            <a
              href={office.reviewsUrl}
              target="_blank"
              rel="noopener"
              className="mt-3 inline-flex items-center gap-1.5 border-t border-line pt-3 text-[0.8rem] font-medium sm:mt-5 sm:pt-4 sm:text-[0.86rem] text-ink/75 transition-colors hover:text-accent"
            >
              <StarIcon className="size-4 text-accent-bright" />{" "}
              {office.google
                ? `${office.google.rating} on Google from ${office.google.reviews} reviews`
                : "See our reviews on Google"}
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-row sm:gap-3 lg:mt-auto lg:pt-8">
          <ButtonAnchor href={office.directionsUrl} target="_blank" rel="noopener" size="lg">
            <PinIcon className="size-4" /> Get directions
          </ButtonAnchor>
          <ButtonAnchor href={`tel:${office.phone.tel}`} variant="outline" size="lg">
            <PhoneIcon className="size-4 text-accent" /> Call office
          </ButtonAnchor>
        </div>
      </div>

      <div className="relative min-h-[220px] overflow-hidden rounded-[1.25rem] bg-mist sm:min-h-[340px] sm:rounded-[1.75rem] lg:col-span-7 lg:min-h-[480px]">
        <iframe
          title={`Map to ${office.name}`}
          src={office.mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      </div>
    </div>
  );
}

/**
 * A town's local branch on its location page: name, address and phone exactly as on
 * its Google Business Profile. Rendered only on the pages listed in the branch's
 * `pages` (see src/lib/branches.ts).
 */
export default function BranchOffice({ branch, place }: { branch: Branch; place: string }) {
  return (
    <section id="office" aria-labelledby="office-title" className="bg-white py-9 sm:py-16 lg:py-24">
      <div className="container-x">
        <OfficeDetails
          headingId="office-title"
          title={`Packers and movers office in ${branch.area}`}
          lead={`Visit, call or message our local team for a free survey and a written quote for your move in ${place}.`}
          office={{
            name: branch.name,
            address: branch.address,
            phone: branch.phone,
            directionsUrl: branch.mapsUrl,
            reviewsUrl: branch.mapsUrl,
            google: branch.google,
            mapSrc: `https://maps.google.com/maps?q=${branch.geo.lat},${branch.geo.lng}&z=16&output=embed`,
          }}
        />
      </div>
    </section>
  );
}
