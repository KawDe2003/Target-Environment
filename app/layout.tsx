import type { Metadata, Viewport } from "next";
import { Sora, Work_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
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
    default: `${SITE_CONFIG.name} | Commercial, Hospital & Residential Cleaning in Colombo`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    `Established in ${SITE_CONFIG.establishedYear}. ${SITE_CONFIG.name} — commercial, hospital, university, and residential cleaning in Grandpass, Colombo 14, Sri Lanka. 550+ permanent police-vetted staff.`,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: siteUrl,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Colombo, Sri Lanka`,
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B5351",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${workSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-teal focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <Nav />

        <div id="main-content" className="flex-1">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}
