import React from "react";
import type { Metadata } from "next";
import { SERVICES } from "@/lib/config";
import PageHeader from "@/components/site/PageHeader";
import ServiceCard from "@/components/site/ServiceCard";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: "Cleaning & Facility Services",
  description:
    "Explore commercial, hospital, university, post-construction, carpet, and residential cleaning services across Greater Colombo.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Our Services"
        title="Commercial, Institutional & Residential Cleaning"
        description="Delivered by 550+ permanent, police-vetted staff equipped with industrial-grade machinery and eco-safe detergents."
      />

      <section className="py-16 bg-white">
        <div className="container-x grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>
      </section>

      <CTABand />
    </main>
  );
}
