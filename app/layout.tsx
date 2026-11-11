import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileStickyBar from "@/components/MobileStickyBar";
import BackToTop from "@/components/BackToTop";
import PlaceholderNotice from "@/components/PlaceholderNotice";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    default: "Target Environment Services | Cleaning in Kotahena, Colombo",
    template: "%s | Target Environment Services — Cleaning in Kotahena, Colombo",
  },
  description:
    "Target Environment Services provides professional residential, office, and deep cleaning services across Kotahena and Greater Colombo, Sri Lanka. Eco-friendly cleaning, vetted staff, and satisfaction guaranteed.",
  keywords: [
    "cleaning services Colombo",
    "house cleaning Kotahena",
    "office cleaning Colombo Sri Lanka",
    "deep cleaning services Colombo",
    "eco-friendly cleaning Sri Lanka",
    "carpet cleaning Colombo",
    "move out cleaning Colombo 7",
    "disinfection services Colombo",
    "commercial cleaning Colombo 1",
  ],
  authors: [{ name: "Target Environment Services" }],
  creator: "Target Environment Services",
  metadataBase: new URL("https://target-env.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "https://target-env.vercel.app",
    siteName: "Target Environment Services",
    title: "Target Environment Services | Cleaning in Kotahena, Colombo",
    description:
      "Eco-friendly residential, commercial, and deep cleaning in Kotahena and Greater Colombo, Sri Lanka.",
    images: [
      {
        url: "/images/og-preview.svg",
        width: 1200,
        height: 630,
        alt: "Target Environment Services Colombo Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Target Environment Services | Cleaning in Kotahena, Colombo",
    description: "Eco-friendly residential & commercial cleaning in Kotahena, Colombo. Satisfaction guaranteed.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org LocalBusiness JSON-LD markup (truthful, verified details only)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "name": SITE_CONFIG.name,
    "alternateName": "Target Services Colombo",
    "image": "https://target-env.vercel.app/images/og-preview.svg",
    "telephone": SITE_CONFIG.contact.phoneRaw || "+94114361614",
    "email": SITE_CONFIG.contact.emailRaw || "target@sltnet.lk",
    "url": "https://target-env.vercel.app",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No. 38, Jethawana Road, Colombo 14",
      "addressLocality": "Colombo",
      "addressRegion": "Western Province",
      "postalCode": "01400",
      "addressCountry": "LK",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 6.9515,
      "longitude": 79.8654,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        "opens": "07:30",
        "closes": "19:30",
      },
    ],
    "priceRange": "LKR 6500 - LKR 45000",
    "areaServed": [
      "Kotahena",
      "Colombo 1",
      "Colombo 2",
      "Colombo 3",
      "Colombo 4",
      "Colombo 5",
      "Colombo 6",
      "Colombo 7",
      "Colombo 8",
      "Colombo 9",
      "Colombo 10",
      "Colombo 11",
      "Colombo 12",
      "Colombo 13",
      "Colombo 14",
      "Colombo 15",
      "Dehiwala",
      "Mount Lavinia",
      "Nugegoda",
      "Rajagiriya",
    ],
  };

  const isDevMode = process.env.NODE_ENV !== "production";

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Work+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-[#1C2B2A] selection:bg-[#EAF6F2] selection:text-[#0B5351]">
        {/* Gate setup notice behind non-production so live visitors never see it */}
        {isDevMode && <PlaceholderNotice />}

        {/* Sticky Header */}
        <Navbar />

        {/* Main Content */}
        {children}

        {/* Footer */}
        <Footer />

        {/* Global Floating Elements */}
        <FloatingWhatsApp />
        <BackToTop />
        <MobileStickyBar />
      </body>
    </html>
  );
}
