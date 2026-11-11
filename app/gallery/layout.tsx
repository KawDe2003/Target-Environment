import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Before & After Gallery",
  description:
    "Interactive before and after cleaning comparisons from Colombo residential apartments, kitchens, bathrooms, and commercial carpets.",
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
