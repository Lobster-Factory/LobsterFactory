import type { Metadata } from "next";
import { Rye, Oswald } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { boilProteins, menuExtras } from "@/data/menu";
import { Analytics } from "@/components/analytics";

const rye = Rye({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-rye",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const locationLabel = `${siteConfig.address.neighbourhood}, ${siteConfig.address.city}`;
const defaultTitle = `${siteConfig.name} | Seafood Boil & Grill at ${locationLabel}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "seafood boil",
    "seafood boil Toronto",
    "seafood boil North York",
    "Yonge and Sheppard restaurant",
    "lobster Toronto",
    "crab legs Toronto",
    "king crab",
    "cajun seafood",
    "takeout seafood",
    "seafood restaurant North York",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: defaultTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/brand-banner.jpg",
        width: 2048,
        height: 768,
        alt: `${siteConfig.name} seafood boil at ${locationLabel}`,
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: ["/brand-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  other: {
    "geo.region": `${siteConfig.address.country}-${siteConfig.address.state}`,
    "geo.placename": siteConfig.address.city,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

const toMenuItem = (item: { label: string; price?: number; detail?: string }) => ({
  "@type": "MenuItem",
  name: item.label,
  ...(item.detail ? { description: item.detail } : {}),
  ...(item.price
    ? { offers: { "@type": "Offer", price: item.price.toFixed(2), priceCurrency: "CAD" } }
    : {}),
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SeafoodRestaurant",
  "@id": `${siteConfig.url}/#restaurant`,
  name: siteConfig.name,
  description: siteConfig.description,
  servesCuisine: ["Seafood", "Cajun"],
  priceRange: "$$",
  telephone: siteConfig.phone,
  email: siteConfig.email,
  url: siteConfig.url,
  image: [`${siteConfig.url}/brand-banner.jpg`, `${siteConfig.url}/hero-boil.jpg`],
  logo: `${siteConfig.url}/logo.jpg`,
  acceptsReservations: false,
  hasMap: siteConfig.directionsUrl,
  areaServed: [siteConfig.address.neighbourhood, "North York", siteConfig.address.city],
  openingHoursSpecification: siteConfig.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line1,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    addressCountry: siteConfig.address.country,
    ...(siteConfig.address.zip ? { postalCode: siteConfig.address.zip } : {}),
  },
  hasMenu: {
    "@type": "Menu",
    url: `${siteConfig.url}/#menu`,
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Seafood Boils",
        description: "Every bucket comes with corn and potatoes. Choose your sauce and heat.",
        hasMenuItem: boilProteins.map(toMenuItem),
      },
      {
        "@type": "MenuSection",
        name: "Sides & Shareables",
        hasMenuItem: menuExtras.map(toMenuItem),
      },
    ],
  },
  sameAs: Object.values(siteConfig.social),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-CA"
      className={`${rye.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-black">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Analytics />
      </body>
    </html>
  );
}
