import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Clock,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
  Building,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { SITE_CONFIG, COVERAGE_ZONES } from "@/lib/config";
import ServiceAreaMap from "@/components/ServiceAreaMap";

export const metadata: Metadata = {
  title: "Service Areas & Coverage Matrix | Target Environmental Services Colombo",
  description:
    "Fast mobile dispatch across Kotahena, Colombo 1–15 & Western Province suburbs from our No. 38, Jethawana Road, Grandpass, Colombo 14 headquarters. 550+ police-vetted staff.",
  alternates: {
    canonical: "https://target-env.vercel.app/areas",
  },
  openGraph: {
    title: "Service Areas & Colombo Coverage Matrix | Target Environmental Services",
    description:
      "Rapid dispatch across Colombo 1–15 and Western Province suburbs from our Grandpass HQ. Discover dispatch times, key landmarks, and tailored cleaning scopes.",
    url: "https://target-env.vercel.app/areas",
  },
};

export default function ServiceAreasHubPage() {
  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-10 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-4">
            <Link href="/" className="hover:text-[#0F2557] font-semibold transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#0B1B3D] font-bold">Service Areas</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold mb-4 border border-[#E2E8F0] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
            <span>Central Depot &amp; Mobile Crew Base: Colombo 14</span>
          </div>

          <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight max-w-3xl mx-auto">
            Comprehensive Cleaning Coverage Across Colombo &amp; Suburbs
          </h1>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Headquartered at <strong className="text-[#0B1B3D] font-bold">No. 38, Jethawana Road, Grandpass, Colombo 14 (Postal Code 01400)</strong>, our 550+ permanent personnel deploy daily across all 15 Colombo postal zones and major Western Province suburban routes.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F2557] hover:bg-[#0B1B3D] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
            >
              <Phone className="w-4 h-4 text-[#FCA5A5]" />
              <span>Call Hotline: 011 436 1614</span>
            </a>
            <a
              href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                "Hello Target Environmental Services! I would like to check service availability for my property."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3 Core Operational Zones Matrix */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-black uppercase tracking-wider text-[#DC2626] block mb-2">
              Operational Fleet Zones
            </span>
            <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
              Three Dedicated Dispatch Corridors
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Each operational zone features dedicated supervisors, equipped service vans, and itemized zero-travel-surcharge pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {COVERAGE_ZONES.map((zone) => (
              <div
                key={zone.id}
                className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-7 border border-[#E2E8F0] shadow-xs hover:border-[#0F2557]/40 card-hover-lift flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black uppercase tracking-wider text-[#DC2626] bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
                      Zone {zone.id === "colombo-1-8" ? "1–8" : zone.id === "colombo-9-15" ? "9–15" : "Suburbs"}
                    </span>
                    <span className="text-[11px] font-bold text-[#0F2557] bg-white px-2.5 py-1 rounded-md border border-slate-200">
                      {zone.dispatchTime.split(" ")[0]} {zone.dispatchTime.split(" ")[1]}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2">
                    {zone.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">
                    {zone.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-600 block">
                      Suburbs &amp; Districts Included:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {zone.suburbs.map((s) => (
                        <span
                          key={s.name}
                          className="text-[11px] font-semibold text-[#0B1B3D] bg-white px-2.5 py-1 rounded-lg border border-slate-200"
                        >
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/70">
                  <Link
                    href={`/areas/${zone.slug}`}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-xs transition-all active:scale-95"
                  >
                    <span>View {zone.name} Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Service Area Map Component */}
      <ServiceAreaMap />

      {/* Featured Micro-Districts Strip */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-xl font-bold text-[#0B1B3D] font-heading">
              Dedicated Local Neighborhood Landing Pages
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Explore dedicated cleaning guides for high-demand residential and commercial hubs:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <Link
              href="/areas/kotahena"
              className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0F2557] hover:bg-white transition-all card-hover-lift flex items-center justify-between group"
            >
              <div>
                <h3 className="font-bold text-sm text-[#0B1B3D] group-hover:text-[#DC2626]">
                  Kotahena (Colombo 13)
                </h3>
                <p className="text-[11px] text-slate-500">Adjacent to Grandpass HQ</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#DC2626] transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/areas/dehiwala-mount-lavinia"
              className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0F2557] hover:bg-white transition-all card-hover-lift flex items-center justify-between group"
            >
              <div>
                <h3 className="font-bold text-sm text-[#0B1B3D] group-hover:text-[#DC2626]">
                  Dehiwala &amp; Mount Lavinia
                </h3>
                <p className="text-[11px] text-slate-500">Coastal Residencies &amp; Hotels</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#DC2626] transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/areas/nugegoda"
              className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0F2557] hover:bg-white transition-all card-hover-lift flex items-center justify-between group"
            >
              <div>
                <h3 className="font-bold text-sm text-[#0B1B3D] group-hover:text-[#DC2626]">
                  Nugegoda &amp; Kohuwala
                </h3>
                <p className="text-[11px] text-slate-500">Southeast Residential Basin</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#DC2626] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
