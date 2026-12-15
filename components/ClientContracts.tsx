"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Building, Users, MapPin, CheckCircle2, Award, ArrowRight, ShieldCheck, Phone, MessageSquare, FileText } from "@/components/icons";
import { VERIFIED_CLIENTS, getWhatsAppUrl } from "@/lib/config";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";
import InstitutionalTenderModal from "@/components/InstitutionalTenderModal";
import MobileCarouselIndicators from "@/components/MobileCarouselIndicators";

interface ClientContractsProps {
  title?: string;
  subtitle?: string;
  isHomeView?: boolean;
  hideHeader?: boolean;
}

export default function ClientContracts({
  title = "Our Trusted Client Base & Major Ongoing Contracts",
  subtitle = "Our 550+ permanent team maintains major national aviation hubs, state ministries, universities, hospitals, and industrial facilities in Sri Lanka.",
  isHomeView = false,
  hideHeader = false,
}: ClientContractsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isTenderModalOpen, setIsTenderModalOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: "All", label: "All Contracts (12)" },
    { id: "Aviation & Transport", label: "Aviation & Transport" },
    { id: "Government & Ministries", label: "Government Ministries" },
    { id: "Higher Education", label: "State Universities" },
    { id: "Healthcare & Hospitals", label: "Healthcare & Hospitals" },
    { id: "Industrial & Commercial", label: "Industrial & Manufacturing" },
  ];

  const filteredClients = isHomeView
    ? VERIFIED_CLIENTS.slice(0, 6)
    : selectedCategory === "All"
    ? VERIFIED_CLIENTS
    : VERIFIED_CLIENTS.filter((client) => client.category === selectedCategory);

  return (
    <section className="py-10 sm:py-16 md:py-24 bg-white border-b border-slate-200 scroll-mt-20" id="clients">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#0F2557]/15">
              <Award className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Verified Corporate &amp; Institutional Customer Base</span>
            </div>

            <h2 className="fluid-h2 font-bold text-[#0B1B3D] tracking-tight">
              {title}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {subtitle}
            </p>
          </div>
        )}

        {/* Real Metrics Strip (Verified from Company Ongoing Contracts) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
          <div className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F8FAFC]/80 border border-[#0F2557]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-black text-[#0F2557] block leading-none mb-1">
              550+
            </span>
            <span className="text-[11px] sm:text-xs font-bold text-[#0B1B3D] block">
              Permanent Staff Deployed
            </span>
            <span className="text-[10px] sm:text-[11px] text-slate-500">
              Active across ongoing contracts
            </span>
          </div>

          <div className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F8FAFC]/80 border border-[#0F2557]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-black text-[#0F2557] block leading-none mb-1">
              10+
            </span>
            <span className="text-[11px] sm:text-xs font-bold text-[#0B1B3D] block">
              Major National Facilities
            </span>
            <span className="text-[10px] sm:text-[11px] text-slate-500">
              Ministries, airports, hospitals
            </span>
          </div>

          <div className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F8FAFC]/80 border border-[#0F2557]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-black text-[#0F2557] block leading-none mb-1">
              190
            </span>
            <span className="text-[11px] sm:text-xs font-bold text-[#0B1B3D] block">
              BIA Arrival Terminal Crew
            </span>
            <span className="text-[10px] sm:text-[11px] text-slate-500">
              24/7 high-traffic airport sanitation
            </span>
          </div>

          <div className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F8FAFC]/80 border border-[#0F2557]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-black text-[#0F2557] block leading-none mb-1">
              100%
            </span>
            <span className="text-[11px] sm:text-xs font-bold text-[#0B1B3D] block">
              Insured &amp; Trained
            </span>
            <span className="text-[10px] sm:text-[11px] text-slate-500">
              Complete liability &amp; compliance
            </span>
          </div>
        </div>

        {/* Moving Client Logos Marquee Strip (Left-to-Right / Right-to-Left Ticker) */}
        <div className="mb-8 sm:mb-14 p-2 sm:p-6 bg-slate-50/70 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-2xs">
          <ClientLogoMarquee initialDirection="left" showControls={true} />
        </div>

        {/* Category Filter Chips (Only shown on full /clients page) */}
        {!isHomeView && (
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold btn-pressable transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? "bg-[#0F2557] text-white shadow-xs scale-102"
                    : "bg-[#F8FAFC] text-[#0F2557] hover:bg-[#E2EAF8] border border-[#E2E8F0]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Mobile Swipe Hint */}
        <div className="sm:hidden flex items-center justify-between text-xs text-slate-500 mb-3 px-1">
          <span className="font-semibold">Swipe to inspect verified institutional contracts</span>
          <span className="text-[#0F2557] font-bold text-[11px]">12 Contracts →</span>
        </div>

        {/* Client Cards: Swipe Carousel on Mobile (<640px), 3-col Grid on Desktop */}
        <div
          ref={carouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 scrollbar-none"
        >
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="shrink-0 w-[84vw] max-w-[340px] sm:w-auto snap-center rounded-2xl bg-white border border-[#E2E8F0] shadow-xs hover:border-[#0F2557]/40 hover:shadow-md card-hover-lift flex flex-col animate-fade-in overflow-hidden group"
            >
              {/* Large Logo Area — full-width banner */}
              <div className="w-full h-36 sm:h-40 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-center p-5 group-hover:bg-[#F8FAFC] transition-colors">
                {client.logo ? (
                  <Image
                    src={client.logo}
                    alt={`${client.name} official logo`}
                    width={280}
                    height={130}
                    className="max-w-full max-h-full object-contain drop-shadow-xs group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-[#0F2557]/10 border border-[#0F2557]/20 flex items-center justify-center">
                    <span className="text-lg font-bold tracking-wider text-[#0F2557]">
                      {(client.shortName || client.name)
                        .split(/\s+/)
                        .filter((w) => /^[A-Za-z]/.test(w))
                        .slice(0, 3)
                        .map((w) => w[0].toUpperCase())
                        .join("")}
                    </span>
                  </div>
                )}
              </div>

              {/* Client Info */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  {/* Category Badge */}
                  <span className="inline-block text-[10px] font-extrabold text-[#0F2557] bg-[#F8FAFC] px-2.5 py-1 rounded-full border border-[#E2E8F0] mb-2">
                    {client.category}
                  </span>

                  {/* Client Name — prominent */}
                  <h3 className="text-base font-black text-[#0B1B3D] mb-1 font-heading leading-snug group-hover:text-[#0F2557] transition-colors">
                    {client.name}
                  </h3>

                  <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                    {client.scope}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-600 text-[11px] min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-[#0F2557] shrink-0" />
                    <span className="break-words leading-tight">{client.location}</span>
                  </div>

                  <div className="flex items-center gap-1 font-bold text-xs bg-[#F8FAFC] px-2.5 py-1 rounded-lg shrink-0 border border-[#E2E8F0]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span className="text-[#0B1B3D]">Active Contract</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <MobileCarouselIndicators containerRef={carouselRef} total={filteredClients.length} className="mb-2" />

        {/* View All Clients CTA Button (On Home Screen) */}
        {isHomeView && (
          <div className="mt-12 text-center">
            <Link
              href="/clients"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-md hover:shadow-lg transition-all duration-200 active:scale-98"
            >
              <span>View All Clients &amp; Ongoing Contracts (12)</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-xs text-slate-500 mt-2.5">
              Browse our complete national portfolio across state ministries, airports, universities, and hospitals.
            </p>
          </div>
        )}

        {/* Corporate Tenders & Institutional Facility Consultation Callout */}
        {!isHomeView && (
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#0B1B3D] text-white flex flex-col lg:flex-row items-center justify-between gap-6 border border-slate-800 shadow-xl">
            <div className="text-center lg:text-left space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs text-slate-200 font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                <span>Government Tenders &amp; Enterprise Facility Maintenance</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
                Need Reliable Environmental &amp; Sanitation Staff for Your Facility?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                We provide fully-supervised, permanent cleaning crew deployments for corporate headquarters, factories, universities, and commercial complexes nationwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsTenderModalOpen(true)}
                className="w-full sm:w-auto min-h-[44px] px-5 py-3 rounded-lg font-bold text-xs text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-sm transition-colors flex items-center justify-center gap-2 active:scale-98"
              >
                <FileText className="w-4 h-4 text-white" />
                <span>Request Tender Proposal (PDF)</span>
              </button>

              <a
                href={getWhatsAppUrl("Hello Target Environmental Services! We would like to inquire about commercial cleaning and facility contract services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] px-5 py-3 rounded-lg font-semibold text-xs text-white bg-white/10 hover:bg-white/15 border border-white/25 transition-colors flex items-center justify-center gap-2 active:scale-98"
              >
                <MessageSquare className="w-4 h-4 text-[#4ADE80]" />
                <span>WhatsApp Tender Desk</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Institutional Tender & Corporate Dossier Modal */}
      <InstitutionalTenderModal
        isOpen={isTenderModalOpen}
        onClose={() => setIsTenderModalOpen(false)}
      />
    </section>
  );
}