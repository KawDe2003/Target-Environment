"use client";

import React, { useState, useEffect } from "react";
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
  Leaf,
} from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";

const TICKER_ITEMS = [
  {
    icon: ShieldCheck,
    tag: "550+ CREW",
    tagColor: "bg-[#DC2626] text-white",
    iconColor: "text-[#DC2626]",
    title: "550+ Police-Vetted Cleaners",
    sub: "Zero casual daily hires",
  },
  {
    icon: Award,
    tag: "NATIONAL SITES",
    tagColor: "bg-[#0B1B3D] text-white",
    iconColor: "text-[#0F2557]",
    title: "Cleaning Partner for BIA Airport & Ministries",
    sub: "Hospital & state grade",
  },
  {
    icon: Leaf,
    tag: "100% ECO-SAFE",
    tagColor: "bg-[#16A34A] text-white",
    iconColor: "text-[#16A34A]",
    title: "Certified Non-Toxic Detergents",
    sub: "Safe for infants & pets",
  },
  {
    icon: MapPin,
    tag: "COLOMBO 14 HQ",
    tagColor: "bg-[#0F2557] text-white",
    iconColor: "text-[#DC2626]",
    title: "Mobile Dispatch Across Colombo 1–15",
    sub: "Daily shifts 7:30 AM – 7:30 PM",
  },
];

export default function Hero() {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [isTickerPaused, setIsTickerPaused] = useState(false);

  useEffect(() => {
    if (isTickerPaused) return;
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isTickerPaused]);

  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environmental Services! I would like to inquire about cleaning services in Colombo."
  )}`;

  const currentItem = TICKER_ITEMS[tickerIndex];
  const CurrentIcon = currentItem.icon;

  return (
    <section className="bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] border-b border-slate-200 pt-8 pb-14 lg:pt-12 lg:pb-18 scroll-mt-20" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Direct Corporate Information & Authority */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left animate-fade-in-up">
            {/* Auto-Rotating Micro Trust Ticker */}
            <div
              className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-xs text-xs font-semibold text-[#0F2557] hover:border-[#0F2557]/50 transition-all cursor-default select-none max-w-full"
              onMouseEnter={() => setIsTickerPaused(true)}
              onMouseLeave={() => setIsTickerPaused(false)}
              role="region"
              aria-label="Target Environmental highlights"
            >
              {/* Category Pill Tag */}
              <span
                className={`text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full shrink-0 transition-colors duration-300 ${currentItem.tagColor}`}
              >
                {currentItem.tag}
              </span>

              {/* Smooth Animated Content */}
              <div className="relative h-5 overflow-hidden flex items-center min-w-0">
                <div
                  key={tickerIndex}
                  className="flex items-center gap-1.5 truncate animate-ticker-slide"
                >
                  <CurrentIcon className={`w-3.5 h-3.5 shrink-0 ${currentItem.iconColor}`} />
                  <span className="font-bold text-[#0B1B3D] truncate">
                    {currentItem.title}
                  </span>
                  <span className="text-slate-300 hidden md:inline shrink-0">•</span>
                  <span className="text-slate-500 font-medium text-[11px] hidden md:inline truncate">
                    {currentItem.sub}
                  </span>
                </div>
              </div>

              {/* Progress Dash Indicators */}
              <div className="hidden sm:flex items-center gap-1 shrink-0 pl-1.5 border-l border-slate-200">
                {TICKER_ITEMS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setTickerIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      tickerIndex === i ? "w-4 bg-[#DC2626]" : "w-1.5 bg-slate-200 hover:bg-slate-300"
                    }`}
                    aria-label={`Highlight ${i + 1} of ${TICKER_ITEMS.length}`}
                  />
                ))}
              </div>
            </div>

            {/* Clear, Grounded Headline */}
            <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight leading-[1.12]">
              Commercial, Hospital &amp; Residential Cleaning Services in Colombo
            </h1>

            {/* Factual, Trustworthy Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Sri Lanka&apos;s trusted environmental care team with over <strong className="text-[#0B1B3D] font-bold">550+ permanent, police-vetted personnel</strong>. 
              We maintain national facilities including Bandaranaike International Airport, government ministries, state hospitals, universities, and residencies across Greater Colombo.
            </p>

            {/* Direct Action Hotlines with Shine & Spring Feedback */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="btn-shine w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2.5 active:scale-95"
                title="Call Target Environmental Services Hotlines"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call Hotline: 011 436 1614</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2.5 active:scale-95"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>WhatsApp: 077 763 8087</span>
              </a>
            </div>

            {/* Grounded Key Facts Checklist with Hover Micro-Lift */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 font-semibold max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-[#0F2557]/40 hover:shadow-xs transition-all duration-200 card-hover-lift">
                <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>550+ Permanent Staff (Police Cleared)</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-[#0F2557]/40 hover:shadow-xs transition-all duration-200 card-hover-lift">
                <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>BIA Airport Terminal Facility Partner</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-[#0F2557]/40 hover:shadow-xs transition-all duration-200 card-hover-lift">
                <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Biodegradable Eco-Safe Detergents</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-2xs hover:border-[#0F2557]/40 hover:shadow-xs transition-all duration-200 card-hover-lift">
                <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Free On-Site Inspection &amp; Re-Clean Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column: Sri Lankan Cleaning Staff with Branded Logo T-Shirts */}
          <div className="lg:col-span-5 animate-fade-in-up delay-150">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-slate-200/90 bg-white group hover:shadow-2xl transition-shadow duration-300">
              
              {/* Full Photographic Showcase of Sri Lankan Staff with Branded Logo T-Shirt */}
              <div className="relative w-full h-[400px] sm:h-[540px] lg:h-[580px] bg-slate-100 overflow-hidden">
                <Image
                  src="/images/hero-cleaning-staff-sri-lanka.jpg"
                  alt="Target Environmental Services uniformed cleaning team in Colombo"
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 42vw"
                />

                {/* Subtle top & bottom natural gradients for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/95 via-[#0B1B3D]/25 to-transparent pointer-events-none" />

                {/* Top Corner Pill: Official Operations Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="inline-flex items-center gap-2 bg-[#0B1B3D]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-white text-xs font-bold shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-[#16A34A] pulse-ring text-[#16A34A]" />
                    <span>Permanent Uniformed Crew</span>
                  </div>
                </div>

                {/* Bottom Overlay: Direct Trust & Contact Strip */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 text-white space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                      <span>Police Vetted &amp; Fully Insured</span>
                    </span>
                    <span className="bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-lg text-[11px] font-bold text-white">
                      Colombo 14 Central Base
                    </span>
                  </div>

                  <div className="pt-2 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-300">Fast Scheduling &amp; Site Inspections:</p>
                      <p className="text-sm font-black text-white font-heading">
                        Hotline: 011 436 1614 / 077 763 8087
                      </p>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-98 shrink-0"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Us</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Client Trust Strip: Verified Ongoing Contracts Marquee */}
        <div className="mt-14 pt-8 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left mb-5">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#0F2557] block">
                Ongoing National Institutional Contracts
              </span>
              <p className="text-xs text-slate-600 mt-0.5">
                550+ deployed permanent cleaners across Sri Lanka’s key state facilities, universities, and commercial complexes.
              </p>
            </div>
            <Link
              href="/clients"
              className="shrink-0 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0F2557] hover:text-[#0B1B3D] text-xs font-bold border border-slate-300 hover:border-[#0F2557]/50 transition-all flex items-center gap-2 shadow-2xs hover:shadow-xs group"
            >
              <span>View All Clients &amp; Ongoing Contracts (11)</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Client Logos Ticker */}
          <ClientLogoMarquee showControls={false} initialDirection="left" />
        </div>
      </div>
    </section>
  );
}
