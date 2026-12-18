import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import QuoteSection from "@/components/home/QuoteSection";
import Services from "@/components/home/Services";
import Highlights from "@/components/home/Highlights";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Process from "@/components/home/Process";
import Pricing from "@/components/home/Pricing";
import ServiceAreas from "@/components/home/ServiceAreas";
import Testimonials from "@/components/home/Testimonials";
import RelocationStandards from "@/components/home/RelocationStandards";
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";
import { homeJsonLd, jsonLdString } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/site";

// No meta keywords: Google ignores them and they only hand competitors the keyword list.
export const metadata: Metadata = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" });

const jsonLd = homeJsonLd({ title: HOME_TITLE, description: HOME_DESCRIPTION });

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <Hero />
      <Highlights />
      <About />
      <Services />
      <QuoteSection />
      <WhyChooseUs />
      <Process />
      <Pricing />
      <ServiceAreas />
      <Testimonials />
      <RelocationStandards />
      <Faq />
      <FinalCta />
    </>
  );
}
