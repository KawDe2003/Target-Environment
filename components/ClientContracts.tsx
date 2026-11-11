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
  showAll?: boolean;
}

export default function ClientContracts({
  title = "Our Trusted Client Base & Major Ongoing Contracts",
  subtitle = "Target Environmental Services Company (Pvt) Ltd. deploys over 550+ vetted personnel across major national aviation hubs, state ministries, universities, hospitals, and industrial facilities in Sri Lanka.",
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

  const filteredClients = VERIFIED_CLIENTS.filter((client) => {
    if (selectedCategory === "All") return true;
    return client.category === selectedCategory;
  });

  const totalPersonnel = VERIFIED_CLIENTS.reduce((acc, c) => acc + c.staffCount, 0);

  return (
    <section className="py-16 md:py-24 bg-white border-b border-slate-200 scroll-mt-20" id="clients">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF6F2] text-[#0B5351] text-xs font-bold mb-3 border border-[#0B5351]/15">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Corporate &amp; Institutional Customer Base</span>
          </div>

          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            {title}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#1C2B2A]/80 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Real Metrics Strip (Verified from Company Ongoing Contracts) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="p-5 rounded-2xl bg-[#EAF6F2]/60 border border-[#0B5351]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-extrabold text-[#0B5351] block leading-none mb-1">
              550+
            </span>
            <span className="text-xs font-bold text-[#1C2B2A] block">
              Permanent Staff Deployed
            </span>
            <span className="text-[11px] text-slate-500">
              Active across ongoing contracts
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#EAF6F2]/60 border border-[#0B5351]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-extrabold text-[#0B5351] block leading-none mb-1">
              10+
            </span>
            <span className="text-xs font-bold text-[#1C2B2A] block">
              Major National Facilities
            </span>
            <span className="text-[11px] text-slate-500">
              Ministries, airports, hospitals
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#EAF6F2]/60 border border-[#0B5351]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-extrabold text-[#0B5351] block leading-none mb-1">
              190
            </span>
            <span className="text-xs font-bold text-[#1C2B2A] block">
              BIA Arrival Terminal Crew
            </span>
            <span className="text-[11px] text-slate-500">
              24/7 high-traffic airport sanitation
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#EAF6F2]/60 border border-[#0B5351]/15 text-center card-hover-lift">
            <span className="fluid-h2 font-extrabold text-[#0B5351] block leading-none mb-1">
              100%
            </span>
            <span className="text-xs font-bold text-[#1C2B2A] block">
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

        {/* Category Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold btn-pressable transition-all duration-200 ${
                selectedCategory === cat.id
                  ? "bg-[#0B5351] text-white shadow-xs scale-102"
                  : "bg-[#EAF6F2]/70 text-[#0B5351] hover:bg-[#EAF6F2] border border-[#0B5351]/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Client Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#0B5351]/40 card-hover-lift flex flex-col justify-between group animate-fade-in"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  {/* Large Prominent Client Logo */}
                  <div className="w-20 h-20 rounded-2xl bg-white p-2 border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0 overflow-hidden group-hover:border-[#0B5351]/40 transition-colors">
                    {client.logo ? (
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        width={80}
                        height={80}
                        className="max-w-full max-h-full object-contain filter group-hover:scale-105 transition-transform duration-200"
                      />
                    ) : (
                      <Building className="w-8 h-8 text-[#0B5351]" />
                    )}
                  </div>
                  <span className="text-[10px] font-extrabold text-[#0B5351] bg-[#EAF6F2] px-2.5 py-1 rounded-full border border-[#0B5351]/15">
                    {client.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#1C2B2A] mb-1.5 font-heading group-hover:text-[#0B5351] transition-colors">
                  {client.name}
                </h3>

                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  {client.scope}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#0B5351] shrink-0" />
                  <span className="truncate">{client.location}</span>
                </div>

                <div className="flex items-center gap-1 text-[#3E8E5A] font-bold text-xs bg-[#EAF6F2] px-2.5 py-1 rounded-lg shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3E8E5A]" />
                  <span>Verified Client</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Tenders & Institutional Facility Consultation Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#0B5351] text-white flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#F2A341] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Government Tenders &amp; Enterprise Facility Maintenance</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-heading">
              Need Reliable Environmental &amp; Sanitation Staff for Your Facility?
            </h3>
            <p className="text-xs sm:text-sm text-[#EAF6F2]/80 max-w-2xl">
              We provide fully-supervised, permanent cleaning crew deployments for corporate headquarters, factories, universities, and commercial complexes nationwide.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw || "+94114361614"}`}
              className="w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-xs text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-md transition-all btn-pressable flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Operations: 011 436 1614</span>
            </a>

            <a
              href={`https://wa.me/${(SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello Target Environmental Services! We would like to inquire about commercial cleaning and facility contract services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-xs text-white bg-[#3E8E5A] hover:bg-[#34764B] shadow-md transition-all btn-pressable flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>WhatsApp Tender Inquiry</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
