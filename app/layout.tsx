import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Sora, Work_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileStickyBar from "@/components/MobileStickyBar";
import BackToTop from "@/components/BackToTop";
import RouteProgressBar from "@/components/RouteProgressBar";
import FullScreenLoader from "@/components/FullScreenLoader";
import { SITE_CONFIG } from "@/lib/config";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-worksans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://target-env.vercel.app";

export const metadata: Metadata = {
  title: {
    default: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
    template: "%s | Target Environmental Services — Colombo, Sri Lanka",
  },
  description:
    "Established in 1999. Target Environmental Services Company (Pvt) Ltd. — professional commercial, hospital, university, and residential cleaning in Grandpass, Colombo 14, Sri Lanka. Vision: A cleaner, healthier Sri Lanka, built on trust. 550+ vetted permanent staff. Clients include BIA Airport, Ministry of Public Administration, SJGH Hospital, and Rajarata University.",
  keywords: [
    "cleaning services Colombo Sri Lanka",
    "commercial cleaning Colombo",
    "hospital cleaning Sri Lanka",
    "university cleaning Sri Lanka",
    "office cleaning Kotahena",
    "house cleaning Colombo 14",
    "deep cleaning services Sri Lanka",
    "environmental services company Colombo",
    "facility management Colombo",
    "BIA airport cleaning",
    "institutional cleaning Sri Lanka",
    "move out cleaning Colombo",
    "disinfection services Colombo",
    "eco-friendly cleaning Sri Lanka",
    "contract cleaning Colombo",
    "Target Environmental Services",
  ],
  authors: [{ name: "Target Environmental Services Company (Pvt) Ltd." }],
  creator: "Target Environmental Services",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: siteUrl,
    siteName: "Target Environmental Services",
    title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
    description:
      "Established in 1999. 550+ vetted permanent staff. Cleaning services for BIA Airport, government ministries, state hospitals, and universities across Sri Lanka. Based in Grandpass, Colombo 14.",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Target Environmental Services Company (Pvt) Ltd. — Colombo, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
    description: "Established in 1999. Commercial, hospital & residential cleaning in Sri Lanka. 550+ staff. Colombo 14.",
    images: ["/images/og-preview.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Target Cleaning",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2557",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org LocalBusiness & ProfessionalService JSON-LD markup
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "HomeAndConstructionBusiness"],
    "@id": `${siteUrl}/#organization`,
    "name": "Target Environmental Services Company (Pvt) Ltd.",
    "alternateName": ["Target Environmental Services", "Target Services Colombo", "Target Cleaning Services"],
    "description": "Target Environmental Services Company (Pvt) Ltd. provides professional commercial, hospital, university, and residential cleaning in Sri Lanka with 550+ vetted permanent staff.",
    "foundingDate": "1999",
    "slogan": "A cleaner, healthier Sri Lanka, built on trust.",
    "image": `${siteUrl}/images/og-preview.svg`,
    "logo": `${siteUrl}/images/og-preview.svg`,
    "telephone": "+94-11-436-1614",
    "email": SITE_CONFIG.contact.emailRaw,
    "faxNumber": SITE_CONFIG.contact.fax,
    "url": siteUrl,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No. 38, Jethawana Road, Grandpass",
      "addressLocality": "Colombo 14",
      "addressRegion": "Western Province",
      "postalCode": "01400",
      "addressCountry": "LK",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 6.9515,
      "longitude": 79.8654,
    },
    "openingHours": "Mo-Su 07:30-19:30",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday",
          "Friday", "Saturday", "Sunday",
        ],
        "opens": "07:30",
        "closes": "19:30",
      },
    ],
    "priceRange": "$$",
    "currenciesAccepted": "LKR",
    "paymentAccepted": "Cash, Bank Transfer, LankaQR",
    "areaServed": [
      "Colombo 1", "Colombo 2", "Colombo 3", "Colombo 4", "Colombo 5",
      "Colombo 6", "Colombo 7", "Colombo 8", "Colombo 9", "Colombo 10",
      "Colombo 11", "Colombo 12", "Colombo 13", "Colombo 14", "Colombo 15",
      "Sri Jayawardenepura Kotte", "Dehiwala", "Mount Lavinia", "Nugegoda", "Rajagiriya", "Sri Lanka",
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Cleaning Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Residential Cleaning", "description": "Home and apartment cleaning in Colombo" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Office & Commercial Cleaning", "description": "Corporate and commercial office cleaning" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Hospital & Institutional Cleaning", "description": "Healthcare facility and hospital environmental services" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Deep Cleaning", "description": "Intensive deep cleaning for homes and offices" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Post-Construction Cleaning", "description": "Post-renovation and construction cleanup" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Disinfection & Sanitization", "description": "ULV fogging and antimicrobial treatment" } },
      ],
    },
    "numberOfEmployees": { "@type": "QuantitativeValue", "minValue": 500, "maxValue": 600 },
    "foundingLocation": { "@type": "Place", "name": "Colombo, Sri Lanka" },
  };

  const isDevMode = process.env.NODE_ENV !== "production";

  return (
    <html lang="en" className={`scroll-smooth ${sora.variable} ${workSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-[#0B1B3D] selection:bg-[#F8FAFC] selection:text-[#0F2557] overflow-x-hidden min-h-screen flex flex-col font-sans">
        {/* Full-Screen Branded Initial Loading Animation */}
        <FullScreenLoader />

        {/* Top-Level Slim Route Transition Progress Bar */}
        <Suspense fallback={null}>
          <RouteProgressBar />
        </Suspense>

        {/* Sticky Header */}
        <Navbar />

        {/* Main Content with padding on mobile to never collide with bottom tab bar */}
        <div className="flex-1 pb-16 md:pb-0 overflow-x-hidden">
          {children}
        </div>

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
