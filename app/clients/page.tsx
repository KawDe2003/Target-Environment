import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { VERIFIED_CLIENTS } from "@/lib/config";
import { BLUR_DATA_URL } from "@/lib/motion";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: "Our Institutional & Commercial Clients",
  description:
    "Trusted by Bandaranaike International Airport, state hospitals, government ministries, universities, and commercial leaders across Sri Lanka.",
  alternates: { canonical: "/clients" },
};

export default function ClientsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Verified Portfolio"
        title="Trusted by National & Commercial Institutions"
        description="Ongoing facility management and janitorial contracts backed by 550+ permanent, police-vetted personnel."
      />

      <section className="py-16 bg-white">
        <div className="container-x grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VERIFIED_CLIENTS.map((client) => (
            <div
              key={client.id}
              className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200 bg-white hover:border-teal/30 transition-colors"
            >
              <div className="relative w-16 h-16 shrink-0 rounded-xl bg-mint p-2 border border-slate-100">
                <Image
                  src={client.logo || "/images/logo.png"}
                  alt={client.name}
                  fill
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-contain p-1.5"
                  sizes="64px"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-heading text-sm font-bold text-ink">
                  {client.name}
                </h2>
                <p className="text-xs text-leaf font-medium mt-1">
                  {client.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABand />
    </main>
  );
}
