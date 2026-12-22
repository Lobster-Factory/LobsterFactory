import type { Metadata } from "next";
import { Inter, Oswald, Playfair_Display, Rye } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { menuSections } from "@/data/menu";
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

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const defaultTitle = `${siteConfig.name} | Luxury Seafood Boils at Local Prices, Toronto`;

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
    "lobster Toronto",
    "crab legs Toronto",
    "king crab",
    "cajun seafood",
    "lobster roll Toronto",
    "steak Yonge and Sheppard",
    "seafood restaurant Toronto",
    "affordable seafood Toronto",
    "seafood boil North York",
    "Yonge and Sheppard restaurant",
    "local seafood restaurant",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: defaultTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/gallery/new/boil-15.jpg",
        width: 960,
        height: 768,
        alt: `${siteConfig.name} seafood boil`,
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: ["/gallery/new/boil-15.jpg"],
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

const toMenuItem = (item: { name: string; price?: string; detail?: string }) => ({
  "@type": "MenuItem",
  name: item.name,
  ...(item.detail ? { description: item.detail } : {}),
  // Only single fixed prices; market-price and multi-size items are listed without one.
  ...(item.price && /^\d+(\.\d+)?$/.test(item.price)
    ? { offers: { "@type": "Offer", price: item.price, priceCurrency: "CAD" } }
    : {}),
});

// Option lists (sauces, heat, temperatures) aren't dishes, so only the dishes are listed.
const menuJsonSections = menuSections
  .filter((s) => s.id !== "boils")
  .map((s) => ({
    "@type": "MenuSection",
    name: [s.title, s.accent].filter(Boolean).join(" ").replace(":", ""),
    ...(s.intro ? { description: s.intro } : {}),
    hasMenuItem: (s.id === "steaks" ? s.blocks.slice(0, 1) : s.blocks)
      .flatMap((b) => (s.id === "feasts" ? [{ name: b.heading ?? "", price: "Market price" }] : b.items))
      .map(toMenuItem),
  }));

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
  image: [`${siteConfig.url}/gallery/new/boil-15.jpg`, `${siteConfig.url}/hero-boil.jpg`],
  logo: `${siteConfig.url}/logo.jpg`,
  acceptsReservations: false,
  hasMap: siteConfig.directionsUrl,
  // Only published while open, so Google never shows hours for a closed restaurant.
  ...(siteConfig.isOpen ? { openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "17:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "12:00",
      closes: "00:00",
    },
  ] } : {}),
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
    hasMenuSection: menuJsonSections,
  },
  sameAs: Object.values(siteConfig.social).filter(Boolean),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-CA"
      className={`${rye.variable} ${oswald.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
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
