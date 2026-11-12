"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  CheckCircle,
  Building,
  MapPin,
  Clock,
  ArrowRight,
  Award,
  Users,
} from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";

export default function Hero() {
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const getWaLink = (serviceText: string) => {
    const msg = `Hello Target Environmental Services! I would like to inquire about ${serviceText} for my property in Colombo.`;
    return `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section className="bg-gradient-to-b from-slate-100/80 via-white to-slate-50 border-b border-slate-200 pt-8 pb-14 lg:pt-12 lg:pb-18 scroll-mt-20" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Direct Corporate Information & Authority */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Real Business Identification */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-300 shadow-2xs text-xs font-semibold text-[#0F1E36]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D9252A] shrink-0" />
              <span className="font-extrabold text-[#1B3B8B]">Target Environmental Services Company (Pvt) Ltd.</span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="text-slate-500 font-medium hidden sm:inline">Colombo 14 HQ</span>
            </div>

            {/* Clear, Grounded Headline */}
            <h1 className="fluid-h1 font-black text-[#0F1E36] tracking-tight leading-[1.12]">
              Commercial, Hospital &amp; Residential Cleaning Services in Colombo
            </h1>

            {/* Factual, Trustworthy Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Sri Lanka&apos;s trusted environmental care team with over <strong className="text-[#0F1E36] font-bold">550+ permanent, police-vetted personnel</strong>. 
              We maintain national facilities including Bandaranaike International Airport, government ministries, state hospitals, universities, and residencies across Greater Colombo.
            </p>

            {/* Direct Action Hotlines */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all duration-150 flex items-center justify-center gap-2.5 active:scale-98"
                title="Call Target Environmental Services Hotlines"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call Hotline: 011 436 1614</span>
              </a>

              <a
                href={getWaLink("cleaning services")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#22C55E] hover:bg-[#16A34A] shadow-md hover:shadow-lg transition-all duration-150 flex items-center justify-center gap-2.5 active:scale-98"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>WhatsApp: 077 763 8087</span>
              </a>
            </div>

            {/* Grounded Key Facts Checklist */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 font-semibold max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>550+ Permanent Staff (Police Cleared)</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>BIA Airport Terminal Facility Partner</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Biodegradable Eco-Safe Detergents</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Free On-Site Inspection &amp; Re-Clean Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Photographic Showcase & Operations Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
              
              {/* Clean Team Photo — framed naturally without awkward overlapping badge blobs */}
              <div className="relative w-full h-64 sm:h-72 bg-slate-100 overflow-hidden">
                <Image
                  src="/images/hero-cleaning-team.jpg"
                  alt="Target Environmental Services trained cleaning personnel on site"
                  fill
                  className="object-cover object-center"
                  priority
                />
                
                {/* Subtle top-to-bottom natural overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/80 via-transparent to-black/20" />

                {/* Clean Bottom Label */}
                <div className="absolute bottom-3 left-4 right-4 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-[#0F1E36]/90 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/20 text-xs font-bold">
                    <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
                    <span>Permanent Uniformed Personnel</span>
                  </div>
                  <span className="text-[11px] font-semibold text-white/90 bg-black/40 px-2.5 py-1 rounded-lg">
                    Colombo 14 Base
                  </span>
                </div>
              </div>

              {/* Operations & Quick Inquiry Panel */}
              <div className="p-6 sm:p-7 space-y-5">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#1B3B8B] block mb-1">
                    Direct Operations Desk
                  </span>
                  <h3 className="text-xl font-black text-[#0F1E36] font-heading leading-tight">
                    Request Free Site Inspection &amp; Quote
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select a service below for instant WhatsApp consultation with our Colombo operations team:
                  </p>
                </div>

                {/* 1-Click Fast WhatsApp Service Selection Buttons */}
                <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                  <a
                    href={getWaLink("Office / Commercial Cleaning")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50 hover:bg-[#F0F4FA] text-[#0F1E36] hover:text-[#1B3B8B] border border-slate-200 hover:border-[#1B3B8B]/40 transition-all text-left flex flex-col justify-between group"
                  >
                    <span className="text-[11px] text-slate-500 group-hover:text-[#1B3B8B]">Commercial</span>
                    <span className="text-xs font-extrabold mt-0.5">Office &amp; Workspaces</span>
                  </a>

                  <a
                    href={getWaLink("Residential House / Apartment Cleaning")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50 hover:bg-[#F0F4FA] text-[#0F1E36] hover:text-[#1B3B8B] border border-slate-200 hover:border-[#1B3B8B]/40 transition-all text-left flex flex-col justify-between group"
                  >
                    <span className="text-[11px] text-slate-500 group-hover:text-[#1B3B8B]">Residential</span>
                    <span className="text-xs font-extrabold mt-0.5">Apartment / House Clean</span>
                  </a>

                  <a
                    href={getWaLink("Essential Annual Facility Contract (LKR 240,000/yr)")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#F0F4FA] hover:bg-[#E2EAF8] text-[#1B3B8B] border border-[#1B3B8B]/30 transition-all text-left flex flex-col justify-between"
                  >
                    <span className="text-[10px] uppercase font-black text-[#D9252A]">Annual Contract</span>
                    <span className="text-xs font-extrabold mt-0.5">LKR 240k / Year Plan</span>
                  </a>

                  <a
                    href={getWaLink("Deep Intensive Sanitization / Move-In Move-Out Clean")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50 hover:bg-[#F0F4FA] text-[#0F1E36] hover:text-[#1B3B8B] border border-slate-200 hover:border-[#1B3B8B]/40 transition-all text-left flex flex-col justify-between group"
                  >
                    <span className="text-[11px] text-slate-500 group-hover:text-[#1B3B8B]">Move-In / Handover</span>
                    <span className="text-xs font-extrabold mt-0.5">Deep Restoration</span>
                  </a>
                </div>

                {/* Direct Action Hotlines */}
                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={getWaLink("a free cleaning inspection and quote")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#22C55E] hover:bg-[#16A34A] shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span>Inquire via WhatsApp (077 763 8087)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 px-1 pt-1 border-t border-slate-100">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#1B3B8B]" />
                      <span>7:30 AM – 7:30 PM Daily</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D9252A]" />
                      <span>Kotahena &amp; Colombo 1–15</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Client Trust Strip: Verified Ongoing Contracts Marquee */}
        <div className="mt-14 pt-8 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left mb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#1B3B8B] block">
                Ongoing National Institutional Contracts
              </span>
              <p className="text-xs text-slate-600 mt-0.5">
                550+ deployed permanent cleaners across Sri Lanka’s key state facilities, universities, and commercial complexes.
              </p>
            </div>
            <Link
              href="/clients"
              className="shrink-0 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-[#1B3B8B] text-xs font-bold border border-slate-300 transition-all flex items-center gap-1.5 shadow-2xs hover:shadow-xs"
            >
              <span>View All Clients &amp; Ongoing Contracts (11)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Client Logos Ticker */}
          <ClientLogoMarquee showControls={false} initialDirection="left" />
        </div>
      </div>
    </section>
  );
}
