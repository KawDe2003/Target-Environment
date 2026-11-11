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
    default: "Target Environment Services | Eco-Friendly Cleaning in Colombo, Sri Lanka",
    template: "%s | Target Environment Services Colombo",
  },
  description:
    "Colombo's trusted eco-friendly cleaning service based in Kotahena. Professional residential house cleaning, corporate office cleaning, deep sanitization, carpet & sofa restoration across Colombo 1–15 and suburbs.",
  keywords: [
    "cleaning services Colombo",
    "house cleaning Kotahena",
    "office cleaning Colombo Sri Lanka",
    "deep cleaning services Colombo",
    "eco-friendly cleaning Sri Lanka",
    "carpet cleaning Colombo",
    "move out cleaning Colombo 7",
    "disinfection services Colombo",
    "maid service Colombo",
    "commercial cleaning Colombo 1",
  ],
  authors: [{ name: "Target Environment Services" }],
  creator: "Target Environment Services",
  metadataBase: new URL("https://targetenvironmentservices.lk"),
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "https://targetenvironmentservices.lk",
    siteName: "Target Environment Services",
    title: "Target Environment Services | Professional Cleaning in Colombo",
    description:
      "Spotless homes and offices with zero harsh chemicals. Serving Kotahena, Colombo 1–15, Dehiwala, and Nugegoda. Get a free instant WhatsApp quote today.",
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
    title: "Target Environment Services | Cleaning Experts Colombo",
    description: "Eco-friendly residential & commercial cleaning in Colombo. 100% satisfaction guaranteed.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org LocalBusiness JSON-LD markup
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "name": SITE_CONFIG.name,
    "alternateName": "Target Cleaning Colombo",
    "image": "https://targetenvironmentservices.lk/images/og-preview.svg",
    "telephone": SITE_CONFIG.contact.phoneRaw,
    "email": SITE_CONFIG.contact.emailRaw,
    "url": SITE_CONFIG.url,
    "founder": {
      "@type": "Person",
      "name": SITE_CONFIG.owner.name,
      "jobTitle": SITE_CONFIG.owner.title,
    },
    "brand": [
      { "@type": "Brand", "name": "Target Environment Services" },
      { "@type": "Brand", "name": "Target Fitness Cleaning Service" },
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SITE_CONFIG.contact.address,
      "addressLocality": "Kotahena",
      "addressRegion": "Colombo",
      "postalCode": "01300",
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

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-slate-800 selection:bg-teal-100 selection:text-teal-900">
        {/* Placeholder banner notifying client about input tags */}
        <PlaceholderNotice />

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
