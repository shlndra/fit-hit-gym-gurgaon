import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { GYM_INFO } from "@/data/gym";
import { PassProvider } from "@/components/PassContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PassDrawer } from "@/components/PassDrawer";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://fit-hit-gym.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${GYM_INFO.name} | 4.9★ Unisex Strength & Cardio Gym in Sector 52, Gurugram`,
    template: `%s | ${GYM_INFO.name}`,
  },
  description:
    "Fit hit Gym (फिट हिट जिम) on Bank Dhani Road, near Indian Overseas Bank, Saraswati Kunj II, Wazirabad, Sector 52, Gurugram. Rated 4.9★ on Google (56 reviews). Open till 11 PM with free weights, cable machines, cardio, and floor coaching.",
  keywords: [
    "Fit hit Gym Sector 52 Gurugram",
    "Fit and hit gym Wazirabad",
    "Gym near Indian Overseas Bank Sector 52",
    "Bank Dhani Road gym Gurgaon",
    "Saraswati Kunj II gym Sector 52",
    "Late night gym open till 11 PM Gurugram",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: GYM_INFO.name,
    title: `${GYM_INFO.name} — Heavy Iron & Conditioning Till 11 PM in Sector 52`,
    description:
      "4.9★ Google-rated unisex strength, cardio & personal training gym on Bank Dhani Road, Sector 52, Gurugram. Open till 11 PM. Book a free trial today.",
    images: [
      {
        url: "/images/hero-gym-floor.jpg",
        width: 1024,
        height: 683,
        alt: "Fit hit Gym strength floor with red racks, barbells, and kettlebells in Sector 52, Gurugram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${GYM_INFO.name} | Sector 52, Gurugram`,
    description:
      "Strength, dumbbells, cable machines, cardio & personal coaching on Bank Dhani Road, Sector 52. Open till 11 PM.",
    images: ["/images/hero-gym-floor.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: GYM_INFO.name,
    alternateName: [GYM_INFO.legalAltName, GYM_INFO.hindiName],
    description: GYM_INFO.heroSubtitle,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-gym-floor.jpg`,
    telephone: "+91-90157-99676",
    priceRange: "₹₹",
    paymentAccepted: "Cash, UPI, Google Pay",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Bank Dhani Road, Near Indian Overseas Bank, Saraswati Kunj II, Wazirabad, Sector 52",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122003",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: GYM_INFO.coordinates.lat,
      longitude: GYM_INFO.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "06:00",
        closes: "23:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(GYM_INFO.rating),
      reviewCount: String(GYM_INFO.reviewCount),
    },
  };

  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakarta.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F5F2] text-[#111318]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <PassProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <PassDrawer />
        </PassProvider>
      </body>
    </html>
  );
}
