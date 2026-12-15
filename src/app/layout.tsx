import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Script from "next/script";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactDock from "@/components/layout/ContactDock";
import { HOME_DESCRIPTION, HOME_TITLE, SITE } from "@/lib/site";
import "./globals.css";

// One variable font (weight + width axes) for body copy and the wide display headings.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

/**
 * Google Tag Manager container, installed with Google's current snippet (async gtm.js +
 * gtag('js') init, no noscript part). Split for speed: the one-line init runs before the
 * framework code, so `dataLayer` exists (and queues events such as the quote form's
 * "generate_lead") from the start; gtm.js (~117 KB even with no tags) loads once the page
 * has finished loading, in idle time. Measured with Lighthouse mobile: loading it right
 * after hydration pushed LCP from ~3 s to 4.5 s; loading it lazily keeps LCP unchanged.
 */
const GTM_ID = "GTM-MN4ZDXD3";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE.name}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Moving and relocation services",
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    site: SITE.twitterHandle,
    creator: SITE.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Google Search Console ownership check: renders
  // <meta name="google-site-verification" content="..."> in the <head> of every page.
  verification: {
    google: "525We2zlLEnNO94CsJrCHAupaw5JQvwrbp8mgV93Nxc",
  },
  other: {
    "geo.region": "IN-CH",
    "geo.placename": "Chandigarh",
  },
};

export const viewport: Viewport = {
  themeColor: "#001a4f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${archivo.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col pb-[calc(3.625rem+env(safe-area-inset-bottom))] sm:pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-navy-800 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ContactDock />

        <Script id="gtm-init" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`}
        </Script>
        <Script id="gtm" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="lazyOnload" />
      </body>
    </html>
  );
}
