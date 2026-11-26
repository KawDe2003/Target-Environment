import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Client testimonials and reviews for Target Environmental Services in Grandpass (Colombo 14), Kotahena, Colombo 1–15, and suburbs.",
};

export default function TestimonialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
