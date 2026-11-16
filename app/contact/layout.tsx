import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Free Cleaning Quote in Colombo | Call 011 436 1614",
  description:
    "Get a fast, transparent cleaning quote in Colombo. Call 011 436 1614 or message WhatsApp 077 763 8087. Free on-site inspection for homes, commercial offices, hospitals, and tenders.",
  alternates: { canonical: "https://target-env.vercel.app/contact" },
  openGraph: {
    title: "Get a Free Cleaning Quote in Colombo | Call 011 436 1614",
    description: "Reach our Colombo 14 operations desk directly for fast cleaning estimates, scheduled shifts, and commercial contracts.",
    url: "https://target-env.vercel.app/contact",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.svg",
        width: 1200,
        height: 630,
        alt: "Get a Free Cleaning Quote in Colombo — Target Environmental Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Get a Free Cleaning Quote in Colombo | Call 011 436 1614",
    description: "Direct Colombo dispatch desk: 011 436 1614 / WhatsApp 077 763 8087. No hidden fees.",
    images: ["/images/og-preview.svg"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
