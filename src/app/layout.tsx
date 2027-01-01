import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { COMPANY } from "@/lib/company";
import { SERVICES } from "@/lib/services";
import { GA_MEASUREMENT_ID, SITE_URL } from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: "../fonts/cormorant-garamond-latin.woff2",
  variable: "--font-display",
  weight: "400 700",
  display: "swap",
});

const body = localFont({
  src: "../fonts/outfit-latin.woff2",
  variable: "--font-body",
  weight: "300 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "RsqN3vZfyG_UydwDOsEfmV0HHmS-vss8cPwbpBlGmPk",
  },
  title: {
    default: "Penny Street Construction, LLC | Naples General Contractor",
    template: "%s | Penny Street Construction",
  },
  description:
    "Licensed Certified General Contractor CGC1540787. Luxury renovations, impact windows, doors, and commercial construction in Naples and surrounding Southwest Florida.",
};

const contractor = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${SITE_URL}/#contractor`,
  name: COMPANY.legalName,
  url: SITE_URL,
  email: COMPANY.email,
  telephone: COMPANY.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: "3135 Andorra Ct",
    addressLocality: "Naples",
    addressRegion: "FL",
    postalCode: "34109",
    addressCountry: "US",
  },
  hasCertification: {
    "@type": "Certification",
    name: "Florida Certified General Contractor License",
    certificationIdentification: COMPANY.license,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 26.242526,
    longitude: -81.747746,
  },
  openingHours: "Mo-Fr 08:00-17:00",
  areaServed: COMPANY.serviceAreaDetails,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Construction services",
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `${SITE_URL}/services/${service.slug}`,
      },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(contractor).replace(/</g, "\\u003c") }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
      <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
    </html>
  );
}
