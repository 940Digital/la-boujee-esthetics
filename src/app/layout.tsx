import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Josefin_Sans } from "next/font/google";
import "./globals.css";
import { business, images, linkServicePages, priceMenu } from "@/site.config";
import { MotionProvider } from "@/components/motion";
import { JsonLd } from "@/components/JsonLd";
import { bookingHref, directionsHref, isPlaceholder, priceRange } from "@/lib/site";
import { areaServed, businessId, postalAddress } from "@/lib/schema";
import { SiteHeader } from "@/components/editorial/SiteHeader";
import { SiteFooter } from "@/components/editorial/SiteFooter";
import { MobileBookBar } from "@/components/MobileBookBar";
import { Analytics } from "@/components/Analytics";

/* Bodoni: the high-contrast Didone of 1940s and 50s fashion magazines. */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-josefin",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.SITE_URL),
  title: {
    default: `Esthetician in ${business.CITY}, ${business.STATE} | ${business.name}`,
    template: "%s",
  },
  description: `${business.name}: a licensed and insured esthetician in ${business.CITY}, ${business.STATE}, offering facials, peels, waxing and lash lifts in the studio or at your home.`,
  applicationName: business.name,
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Lá Boujee Esthetics logo" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

/** Site-wide business schema. Every value comes from site.config.ts; placeholders are left out. */
function businessSchema() {
  const url = business.SITE_URL;
  const digits = business.PHONE.replace(/\D/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": businessId,
    name: business.name,
    url,
    image: [`${url}/og.png`, `${url}${images.ownerPortrait.src}`],
    logo: `${url}/brand/logo-pink.png`,
    description: `Licensed and insured esthetician in ${business.CITY}, ${business.STATE} offering facials, chemical peels, waxing, lash lifts, tinting and makeup, in the studio or at clients' homes.`,
    telephone: `+1-${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`,
    email: business.EMAIL,
    address: postalAddress(),
    // geo (latitude/longitude) is left out: no coordinates are on file yet. Add
    // geo: { "@type": "GeoCoordinates", latitude, longitude } once confirmed.
    ...(directionsHref() ? { hasMap: directionsHref() } : {}),
    // Denton, Denton County and every town she travels to for home visits.
    areaServed: areaServed(true),
    // Days only for now. Once her times are known, switch to
    // openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: [...], opens: "09:00", closes: "17:00" }.
    openingHours: "Mo-Sa",
    paymentAccepted: "Cash, Venmo, Zelle, Visa, Mastercard",
    priceRange: priceRange(),
    founder: { "@type": "Person", name: business.OWNER_NAME, jobTitle: "Licensed Esthetician" },
    ...(isPlaceholder(business.INSTAGRAM_URL) ? {} : { sameAs: [business.INSTAGRAM_URL] }),
    potentialAction: {
      "@type": "ReserveAction",
      target: isPlaceholder(business.BOOKING_URL) ? `${url}${bookingHref()}` : business.BOOKING_URL,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services and prices",
      itemListElement: priceMenu.map((g) => ({
        "@type": "OfferCatalog",
        name: g.title,
        itemListElement: g.items.map((i) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: i.name,
            ...(linkServicePages ? { url: `${url}/${g.service}` } : {}),
          },
          ...(i.price === null ? {} : { price: String(i.price), priceCurrency: "USD" }),
        })),
      })),
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${josefin.variable}`}>
      <body>
        <JsonLd data={businessSchema()} />
        <MotionProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <MobileBookBar />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
