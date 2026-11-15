import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Target Environmental Services Colombo",
  description:
    "Contact Target Environmental Services Company (Pvt) Ltd. at No. 38, Jethawana Road, Colombo 14. Direct WhatsApp booking, hotlines 011 436 1614 / 077 763 8087, and custom cleaning quote requests.",
  alternates: { canonical: "https://target-env.vercel.app/contact" },
  openGraph: {
    title: "Contact Target Environmental Services | Colombo, Sri Lanka",
    description: "Reach our Colombo 14 operations desk directly for fast cleaning estimates, scheduled shifts, and commercial contracts.",
    url: "https://target-env.vercel.app/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
