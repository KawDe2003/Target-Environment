import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/lib/config";
import Hero from "@/components/site/Hero";
import Reveal from "@/components/site/motion/Reveal";
import AccentBar from "@/components/site/motion/AccentBar";
import CountUp from "@/components/site/motion/CountUp";
import ServiceCard from "@/components/site/ServiceCard";
import ClientLogos from "@/components/site/ClientLogos";
import Faq from "@/components/site/Faq";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Commercial, Hospital & Residential Cleaning in Colombo`,
  description: `Established in ${SITE_CONFIG.establishedYear}. ${SITE_CONFIG.vision} 550+ permanent police-vetted staff serving BIA Airport, state hospitals, ministries, universities, and homes across Greater Colombo.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main>
      {/* 1. Signature Scroll-Linked Hero */}
      <Hero />

      {/* 2. Stats Band with Tabular CountUp */}
      <section className="bg-mint border-b border-slate-200 py-10">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center lg:text-left">
            <div className="font-heading text-2xl sm:text-3xl font-bold text-teal">
              Since <CountUp value={SITE_CONFIG.establishedYear} />
            </div>
            <div className="text-xs sm:text-sm text-ink-muted mt-1 font-medium">
              Years of Institutional Trust
            </div>
          </div>

          <div className="text-center lg:text-left">
            <div className="font-heading text-2xl sm:text-3xl font-bold text-teal">
              <CountUp value={550} suffix="+" />
            </div>
            <div className="text-xs sm:text-sm text-ink-muted mt-1 font-medium">
              Permanent Police-Vetted Staff
            </div>
          </div>

          <div className="text-center lg:text-left">
            <div className="font-heading text-2xl sm:text-3xl font-bold text-teal tabular-nums">
              24/7
            </div>
            <div className="text-xs sm:text-sm text-ink-muted mt-1 font-medium">
              Hospital &amp; Facility Shifts
            </div>
          </div>

          <div className="text-center lg:text-left">
            <div className="font-heading text-2xl sm:text-3xl font-bold text-teal tabular-nums">
              Colombo 1–15
            </div>
            <div className="text-xs sm:text-sm text-ink-muted mt-1 font-medium">
              Dedicated Mobile Dispatch
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-x">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <AccentBar />
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-widest text-leaf">
                  Our Services
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink mt-1">
                  Commercial, Hospital &amp; Residential Cleaning
                </h2>
              </Reveal>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-teal hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>View all {SERVICES.length} services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 6).map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Client Logo Marquee */}
      <section className="py-16 bg-mint border-y border-slate-200">
        <div className="container-x">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <AccentBar />
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-widest text-leaf">
                  Institutional Trust
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink mt-1">
                  Trusted by National Facilities &amp; Commercial Leaders
                </h2>
              </Reveal>
            </div>
            <Link
              href="/clients"
              className="text-sm font-semibold text-teal hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>View all clients</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <ClientLogos />
        </div>
      </section>

      {/* 5. FAQ Accordion */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <div className="flex justify-center">
              <AccentBar />
            </div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-widest text-leaf">
                Common Questions
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink mt-1">
                Frequently Asked Questions
              </h2>
            </Reveal>
          </div>

          <Faq limit={5} />
        </div>
      </section>

      {/* 6. Final CTA Band */}
      <CTABand />
    </main>
  );
}
