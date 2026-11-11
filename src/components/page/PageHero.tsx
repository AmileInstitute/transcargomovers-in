import Image from "next/image";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon } from "@/components/icons";
import { ButtonAnchor, ButtonLink, Eyebrow } from "@/components/ui";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

/**
 * Hero for every inner page: breadcrumb, eyebrow, the page's single H1, a short
 * answer-first lead and the two main calls to action. The H1 is plain text so the
 * heading stays clean for search engines (the live site wrapped H1s in <strong>).
 */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  image,
  quoteHref = "#quote",
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  lead: ReactNode;
  image?: { src: string; alt: string };
  /** Where "Get free quote" goes. Defaults to the quote form further down the page. */
  quoteHref?: string;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      {image && (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,31,0.94)_0%,rgba(2,10,31,0.8)_48%,rgba(2,10,31,0.35)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(2,10,31,0.72)_0%,rgba(2,10,31,0.9)_100%)]"
          />
        </>
      )}
      {!image && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_0%,rgba(29,60,128,0.55)_0%,rgba(2,10,31,0)_60%)]"
        />
      )}

      <div className="container-x pt-8 pb-14 lg:pt-10 lg:pb-20">
        <Breadcrumbs crumbs={crumbs} />

        <div className="mt-10 max-w-[820px] lg:mt-14">
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1
            id="page-title"
            className="mt-5 text-[2.2rem] leading-[1.06] font-medium tracking-[-0.035em] sm:text-[2.9rem] lg:text-[3.4rem]"
          >
            {title}
          </h1>
          <p className="mt-6 max-w-[640px] text-[1.02rem] leading-relaxed text-white/80">{lead}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={quoteHref} className="h-[52px] px-6">
              Get free quote <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonAnchor href={`tel:${SITE.phone.tel}`} variant="outline-light" className="h-[52px] px-6">
              <PhoneIcon className="size-4" /> Call {SITE.phone.display}
            </ButtonAnchor>
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}
