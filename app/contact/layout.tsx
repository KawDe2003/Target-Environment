import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Target Environment Services — Cleaning in Kotahena, Colombo",
  description:
    "Contact Target Environment Services in Kotahena, Colombo 13. Direct WhatsApp booking, phone, operating hours, and location map.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
