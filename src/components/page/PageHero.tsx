import Image from "next/image";
import type { ReactNode } from "react";
import type { FigureData } from "@/content/types";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon } from "@/components/icons";
import { ButtonAnchor, ButtonLink } from "@/components/ui";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

/**
 * Hero for every inner page, in the same centered style as the homepage:
 * breadcrumb, the page's single H1, a short answer-first lead, the two
 * main calls to action, then (optionally) a wide rounded photo.
 */
export default function PageHero({
  crumbs,
  title,
  lead,
  image,
  quoteHref = "#quote",
  phone = SITE.phone,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  lead: ReactNode;
  /**
   * `credit` adds a visible photo credit under the image (openly licensed photos).
   * `focus` is a CSS object-position for photos whose subject is not near the centre.
   */
  image?: { src: string; alt: string; credit?: FigureData["credit"]; focus?: string };
  /** Where "Get free quote" goes. Defaults to the quote form further down the page. */
  quoteHref?: string;
  /** Number on the call button. Location pages with a local office pass that office's number. */
  phone?: { display: string; tel: string };
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="bg-white">
      <div className="container-x pt-4 text-center sm:pt-8 lg:pt-10">
        <Breadcrumbs crumbs={crumbs} tone="light" className="flex justify-center" />

        <div className="mx-auto mt-4 max-w-[880px] sm:mt-10 lg:mt-14">
          <h1
            id="page-title"
            className="display text-[1.75rem] leading-[1.06] text-ink sm:text-[3rem] sm:leading-[1.02] lg:text-[3.6rem]"
          >
            {title}
          </h1>
          <p className="mx-auto mt-3 max-w-[640px] text-[0.88rem] leading-relaxed text-ink/70 sm:mt-6 sm:text-[1.02rem]">{lead}</p>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-3">
            <ButtonLink href={quoteHref} size="lg" className="w-full sm:w-auto">
              Get free quote <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonAnchor href={`tel:${phone.tel}`} variant="outline" size="lg" className="w-full sm:w-auto">
              <PhoneIcon className="size-4 text-accent" /> {phone.display}
            </ButtonAnchor>
          </div>

          {children}
        </div>
      </div>

      {image ? (
        <div className="container-x mt-6 pb-8 sm:mt-12 sm:pb-14 lg:mt-16 lg:pb-20">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-mist sm:aspect-[16/8] sm:rounded-[1.75rem] lg:aspect-[16/7]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1200px) 1136px, 100vw"
              className="object-cover object-[center_40%]"
              style={image.focus ? { objectPosition: image.focus } : undefined}
            />
          </div>
          {image.credit && (
            <p className="mt-2 text-right text-[0.7rem] text-muted sm:text-[0.76rem]">
              Photo:{" "}
              <a href={image.credit.sourceUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-accent">
                {image.credit.author}
              </a>
              ,{" "}
              <a href={image.credit.licenseUrl} target="_blank" rel="noopener license" className="underline underline-offset-2 hover:text-accent">
                {image.credit.license}
              </a>
              , via Wikimedia Commons
            </p>
          )}
        </div>
      ) : (
        <div className="pb-8 sm:pb-14 lg:pb-20" />
      )}
    </section>
  );
}
