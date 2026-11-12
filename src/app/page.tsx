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
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";
import { homeJsonLd, jsonLdString } from "@/lib/schema";
import { SITE } from "@/lib/site";

const TITLE = "Packers and Movers Chandigarh | Trans Cargo – Trusted Since 2018";
const DESCRIPTION =
  "Trans Cargo Packers and Movers Chandigarh offers insured household shifting, office relocation, car & bike transport and storage. 2,500+ moves. Get a free quote!";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "packers and movers Chandigarh",
    "movers and packers Chandigarh",
    "best packers and movers in Chandigarh",
    "household shifting services in Chandigarh",
    "office shifting services Chandigarh",
    "car transportation services Chandigarh",
    "bike transportation Chandigarh",
    "warehousing services Chandigarh",
    "packers and movers Chandigarh charges",
    "packers and movers Mohali Panchkula Zirakpur",
  ],
  alternates: { canonical: `${SITE.url}/` },
  // Page-level openGraph/twitter objects replace the layout's, so repeat the shared fields.
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    url: `${SITE.url}/`,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    site: SITE.twitterHandle,
    creator: SITE.twitterHandle,
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(homeJsonLd()) }} />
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
      <Faq />
      <FinalCta />
    </>
  );
}
