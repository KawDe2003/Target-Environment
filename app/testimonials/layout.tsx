import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials & Reviews | Target Environment Services — Cleaning in Kotahena, Colombo",
  description:
    "Client testimonials and reviews for Target Environment Services in Kotahena, Colombo 1–15, and suburbs.",
};

export default function TestimonialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
