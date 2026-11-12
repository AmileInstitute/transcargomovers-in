import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon } from "@/components/icons";
import { ButtonAnchor, ButtonLink, TextLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-white py-24 text-center lg:py-32">
      <div className="container-x">
        <h1 id="nf-title" className="display mx-auto max-w-[720px] text-[2.4rem] leading-[1.02] text-ink sm:text-[3.4rem]">
          Sorry, this page could not be found.
        </h1>
        <p className="mx-auto mt-5 max-w-[480px] text-[1rem] leading-relaxed text-muted">
          The link may be old or mistyped. Head back home, or tell us about your move and we&rsquo;ll get you a free
          quote.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to home <ArrowRightIcon className="size-4" />
          </ButtonLink>
          <ButtonAnchor href={`tel:${SITE.phone.tel}`} variant="outline" size="lg">
            <PhoneIcon className="size-4 text-accent" /> {SITE.phone.display}
          </ButtonAnchor>
        </div>
        <TextLink href="/location" className="mt-8">
          See every area we serve
        </TextLink>
      </div>
    </section>
  );
}
