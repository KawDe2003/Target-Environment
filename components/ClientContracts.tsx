"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Building, Users, MapPin, CheckCircle2, Award, ArrowRight, ShieldCheck, Phone, MessageSquare } from "@/components/icons";
import { VERIFIED_CLIENTS, SITE_CONFIG } from "@/lib/config";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";

interface ClientContractsProps {
  title?: string;
  subtitle?: string;
  isHomeView?: boolean;
}

export default function ClientContracts({
  title = "Our Trusted Client Base & Major Ongoing Contracts",
  subtitle = "Target Environmental Services Company (Pvt) Ltd. deploys over 550+ vetted personnel across major national aviation hubs, state ministries, universities, hospitals, and industrial facilities in Sri Lanka.",
  isHomeView = false,
}: ClientContractsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    { id: "All", label: "All Contracts (11)" },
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
    <section className="py-16 md:py-24 bg-white border-b border-slate-200 scroll-mt-20" id="clients">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4FA] text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15">
            <Award className="w-3.5 h-3.5 text-[#D9252A]" />
            <span>Verified Corporate &amp; Institutional Customer Base</span>
          </div>

          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            {title}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Real Metrics Strip (Verified from Company Ongoing Contracts) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="p-5 rounded-2xl bg-[#F0F4FA]/80 border border-[#1B3B8B]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-black text-[#1B3B8B] block leading-none mb-1">
              550+
            </span>
            <span className="text-xs font-bold text-[#0F1E36] block">
              Permanent Staff Deployed
            </span>
            <span className="text-[11px] text-slate-500">
              Active across ongoing contracts
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#F0F4FA]/80 border border-[#1B3B8B]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-black text-[#1B3B8B] block leading-none mb-1">
              10+
            </span>
            <span className="text-xs font-bold text-[#0F1E36] block">
              Major National Facilities
            </span>
            <span className="text-[11px] text-slate-500">
              Ministries, airports, hospitals
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#F0F4FA]/80 border border-[#1B3B8B]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-black text-[#1B3B8B] block leading-none mb-1">
              190
            </span>
            <span className="text-xs font-bold text-[#0F1E36] block">
              BIA Arrival Terminal Crew
            </span>
            <span className="text-[11px] text-slate-500">
              24/7 high-traffic airport sanitation
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#F0F4FA]/80 border border-[#1B3B8B]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-black text-[#1B3B8B] block leading-none mb-1">
              100%
            </span>
            <span className="text-xs font-bold text-[#0F1E36] block">
              Insured &amp; Police Vetted
            </span>
            <span className="text-[11px] text-slate-500">
              Complete liability &amp; compliance
            </span>
          </div>
        </div>

        {/* Moving Client Logos Marquee Strip (Left-to-Right / Right-to-Left Ticker) */}
        <div className="mb-14 p-4 sm:p-6 bg-slate-50/70 rounded-3xl border border-slate-200/80 shadow-2xs">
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
                    ? "bg-[#1B3B8B] text-white shadow-xs scale-102"
                    : "bg-[#F0F4FA] text-[#1B3B8B] hover:bg-[#E2EAF8] border border-[#1B3B8B]/15"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Client Cards Grid with Large Logos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#1B3B8B]/40 card-hover-lift flex flex-col justify-between group animate-fade-in"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  {/* Large Prominent Client Logo */}
                  <div className="w-32 sm:w-36 h-20 sm:h-22 rounded-2xl bg-white p-2 border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0 overflow-hidden group-hover:border-[#1B3B8B]/40 transition-colors">
                    {client.logo ? (
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        width={144}
                        height={88}
                        className="max-w-full max-h-full object-contain filter group-hover:scale-105 transition-transform duration-200"
                      />
                    ) : (
                      <Building className="w-9 h-9 text-[#1B3B8B]" />
                    )}
                  </div>
                  <span className="text-[10px] font-extrabold text-[#1B3B8B] bg-[#F0F4FA] px-2.5 py-1 rounded-full border border-[#1B3B8B]/15">
                    {client.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#0F1E36] mb-1.5 font-heading group-hover:text-[#1B3B8B] transition-colors">
                  {client.name}
                </h3>

                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  {client.scope}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#1B3B8B] shrink-0" />
                  <span className="truncate">{client.location}</span>
                </div>

                <div className="flex items-center gap-1 text-[#22C55E] font-bold text-xs bg-[#F0F4FA] px-2.5 py-1 rounded-lg shrink-0 border border-[#1B3B8B]/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span className="text-[#0F1E36]">Verified Client</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Clients CTA Button (On Home Screen) */}
        {isHomeView && (
          <div className="mt-12 text-center">
            <Link
              href="/clients"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-white bg-[#1B3B8B] hover:bg-[#142C69] shadow-md hover:shadow-lg transition-all duration-200 active:scale-98"
            >
              <span>View All Clients &amp; Ongoing Contracts (11)</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-xs text-slate-500 mt-2.5">
              Browse our complete national portfolio across state ministries, airports, universities, and hospitals.
            </p>
          </div>
        )}

        {/* Corporate Tenders & Institutional Facility Consultation Callout (On full page or when needed) */}
        {!isHomeView && (
          <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#1B3B8B] text-white flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#93C5FD] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#D9252A]" />
                <span>Government Tenders &amp; Enterprise Facility Maintenance</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-heading">
                Need Reliable Environmental &amp; Sanitation Staff for Your Facility?
              </h3>
              <p className="text-xs sm:text-sm text-[#E2EAF8] max-w-2xl">
                We provide fully-supervised, permanent cleaning crew deployments for corporate headquarters, factories, universities, and commercial complexes nationwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw || "+94114361614"}`}
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-xs text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-md transition-all btn-pressable flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call Operations: 011 436 1614</span>
              </a>

              <a
                href={`https://wa.me/${(SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello Target Environmental Services! We would like to inquire about commercial cleaning and facility contract services.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-xs text-white bg-[#22C55E] hover:bg-[#16A34A] shadow-md transition-all btn-pressable flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>WhatsApp Tender Inquiry</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}