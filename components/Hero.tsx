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
  ChevronLeft,
  ChevronRight,
} from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";
import AnimatedCounter from "@/components/AnimatedCounter";

const TICKER_ITEMS = [
  {
    icon: Award,
    tag: "EST. 1999",
    tagColor: "bg-[#0B1B3D] text-white",
    iconColor: "text-[#DC2626]",
    title: "Established 1999 • 27+ Years of Trust",
    sub: "A cleaner, healthier Sri Lanka",
  },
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
    tagColor: "bg-[#0F2557] text-white",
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

const HERO_SLIDES = [
  {
    image: "/images/hero-slide-1.jpg",
    alt: "Target Environmental Services established in 1999 delivering professional facility cleaning",
    badge: "Est. 1999 • 27+ Years",
    badgeColor: "bg-[#0B1B3D]/85",
    dotColor: "bg-[#DC2626]",
    caption: "Established 1999 • 27+ Years of Trust",
    subcaption: "A cleaner, healthier Sri Lanka across 27+ years of service",
  },
  {
    image: "/images/hero-cleaning-staff-sri-lanka.jpg",
    alt: "Target Environmental Services uniformed cleaning team in Colombo",
    badge: "Permanent Uniformed Crew",
    badgeColor: "bg-[#0B1B3D]/85",
    dotColor: "bg-[#16A34A]",
    caption: "550+ Police-Vetted Cleaners",
    subcaption: "Zero casual daily hires • Full public liability insurance",
  },
  {
    image: "/images/hero-slide-2.jpg",
    alt: "Commercial facility and BIA airport terminal large-scale floor maintenance",
    badge: "BIA Airport Terminal Partner",
    badgeColor: "bg-[#0F2557]/85",
    dotColor: "bg-[#60A5FA]",
    caption: "Large-Facility & Floor Maintenance",
    subcaption: "High-traffic terminal scrubbing & national ministries",
  },
  {
    image: "/images/hero-slide-3.jpg",
    alt: "Deep carpet shampooing and fabric sanitization team",
    badge: "100% Eco-Safe Sanitization",
    badgeColor: "bg-[#16A34A]/85",
    dotColor: "bg-[#4ADE80]",
    caption: "Deep Carpet & Fabric Sanitization",
    subcaption: "Industrial extraction rinse & certified non-toxic agents",
  },
  {
    image: "/images/hero-slide-4.jpg",
    alt: "Post-construction deep cleaning and architectural property handover",
    badge: "Colombo 14 Central Base",
    badgeColor: "bg-[#DC2626]/85",
    dotColor: "bg-[#FCA5A5]",
    caption: "Post-Construction Handover Detailing",
    subcaption: "Turn-key detailing for villas, offices & hospitals",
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

  const currentItem = TICKER_ITEMS[tickerIndex % TICKER_ITEMS.length] || TICKER_ITEMS[0];
  const CurrentIcon = currentItem.icon;
  const slideIndex = tickerIndex % HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[slideIndex] || HERO_SLIDES[0];

  return (
    <section className="bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] border-b border-slate-200 pt-4 pb-8 max-lg:landscape:py-4 sm:pt-8 sm:pb-14 lg:pt-12 lg:pb-18 scroll-mt-20" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Direct Corporate Information & Authority */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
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

              {/* Progress Dash Indicators (with expanded touch hit area) */}
              <div className="hidden sm:flex items-center gap-0.5 shrink-0 pl-1.5 border-l border-slate-200">
                {TICKER_ITEMS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setTickerIndex(i)}
                    className="py-1.5 px-1 flex items-center justify-center cursor-pointer"
                    aria-label={`Highlight ${i + 1} of ${TICKER_ITEMS.length}`}
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 block ${
                        tickerIndex === i ? "w-4 bg-[#DC2626]" : "w-1.5 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Clear, Grounded Headline - Perfectly Scaled for Mobile */}
            <h1 className="text-[clamp(1.75rem,6vw,2.5rem)] md:text-4xl lg:text-5xl font-black text-[#0B1B3D] tracking-tight leading-[1.15]">
              Commercial, Hospital &amp; Residential Cleaning Services in Colombo
            </h1>

            {/* Factual, Trustworthy Subheadline */}
            <p className="text-xs sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Established in 1999, Target Environmental Services is Sri Lanka&apos;s trusted environmental care company with over <strong className="text-[#0B1B3D] font-bold">550+ permanent, police-vetted personnel</strong>. 
              We maintain national facilities including Bandaranaike International Airport, government ministries, state hospitals, universities, and residencies across Greater Colombo.
            </p>

            {/* Direct Action Hotlines with Shine & Spring Feedback - Full-width on Mobile (min-h-[48px]) */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1 sm:pt-2 w-full">
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="btn-shine w-full sm:w-auto min-h-[48px] px-5 sm:px-7 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 text-center"
                title="Call Target Environmental Services Hotlines"
              >
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span>Call Hotline: 011 436 1614</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine w-full sm:w-auto min-h-[48px] px-5 sm:px-7 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 text-center"
                title="Instant WhatsApp Consultation"
              >
                <MessageSquare className="w-4 h-4 text-white shrink-0" />
                <span>WhatsApp: 077 763 8087</span>
              </a>
            </div>

            {/* Trust Badges: Horizontal swipeable pill strip on mobile, 2x2 grid on desktop */}
            <div className="pt-1 sm:pt-2 flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 no-scrollbar sm:grid sm:grid-cols-2 sm:gap-3 text-xs text-slate-700 font-semibold max-w-xl mx-auto lg:mx-0">
              <div className="shrink-0 snap-center flex items-center gap-2 bg-white px-3 py-2 sm:p-2.5 rounded-full sm:rounded-xl border border-slate-200 shadow-2xs whitespace-nowrap">
                <CheckCircle className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                <span><AnimatedCounter value={550} suffix="+" /> Permanent Staff</span>
              </div>
              <div className="shrink-0 snap-center flex items-center gap-2 bg-white px-3 py-2 sm:p-2.5 rounded-full sm:rounded-xl border border-slate-200 shadow-2xs whitespace-nowrap">
                <CheckCircle className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                <span>BIA Airport Partner</span>
              </div>
              <div className="shrink-0 snap-center flex items-center gap-2 bg-white px-3 py-2 sm:p-2.5 rounded-full sm:rounded-xl border border-slate-200 shadow-2xs whitespace-nowrap">
                <CheckCircle className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                <span>Eco-Safe Detergents</span>
              </div>
              <div className="shrink-0 snap-center flex items-center gap-2 bg-white px-3 py-2 sm:p-2.5 rounded-full sm:rounded-xl border border-slate-200 shadow-2xs whitespace-nowrap">
                <CheckCircle className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                <span>24-Hour Re-Clean</span>
              </div>
            </div>
          </div>

          {/* Right Column: 4-Slide Operational Showcase Synced to Micro Trust Highlights */}
          <div className="lg:col-span-5">
            <div
              className="relative w-full h-[250px] sm:h-[360px] md:h-[400px] lg:h-[580px] rounded-2xl overflow-hidden shadow-lg border border-slate-200/90 bg-[#0B1B3D] group hover:shadow-2xl transition-shadow duration-300"
              onMouseEnter={() => setIsTickerPaused(true)}
              onMouseLeave={() => setIsTickerPaused(false)}
            >
              {/* 5-Slide Crossfade Viewport */}
              <div className="relative w-full h-full bg-slate-900 overflow-hidden">
                {HERO_SLIDES.map((slide, sIdx) => {
                  const isActive = slideIndex === sIdx;
                  return (
                    <div
                      key={slide.image}
                      className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                        isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        priority={sIdx === 0}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 42vw"
                      />
                    </div>
                  );
                })}

                {/* Subtle top & bottom natural gradients for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/95 via-[#0B1B3D]/30 to-transparent pointer-events-none z-20" />

                {/* Top Corner Pill: Dynamic Active Operations Badge */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-30">
                  <div className={`inline-flex items-center gap-1.5 sm:gap-2 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-white/20 text-white text-[11px] sm:text-xs font-bold shadow-lg transition-colors duration-300 ${currentSlide.badgeColor}`}>
                    <span className={`w-2 h-2 rounded-full pulse-ring ${currentSlide.dotColor}`} />
                    <span>{currentSlide.badge}</span>
                  </div>
                </div>

                {/* Manual Navigation Controls (Visible on touch, hover-reveal on desktop) */}
                <div className="absolute inset-y-0 inset-x-2 z-30 flex items-center justify-between pointer-events-none opacity-90 lg:opacity-0 lg:group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                  <button
                    type="button"
                    onClick={() => setTickerIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                    aria-label="Previous slide"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B1B3D]/80 hover:bg-[#0B1B3D] text-white flex items-center justify-center border border-white/20 shadow-lg pointer-events-auto transition-transform active:scale-90"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTickerIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next slide"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B1B3D]/80 hover:bg-[#0B1B3D] text-white flex items-center justify-center border border-white/20 shadow-lg pointer-events-auto transition-transform active:scale-90"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Bottom Overlay: Direct Trust, Slide Title & Contact Strip */}
                <div className="absolute bottom-0 inset-x-0 p-3 sm:p-5 lg:p-6 z-30 text-white space-y-1.5 sm:space-y-3">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs font-semibold text-slate-200">
                    <span className="flex items-center gap-1.5 truncate">
                      <ShieldCheck className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#16A34A] shrink-0" />
                      <span className="truncate">{currentSlide.caption}</span>
                    </span>
                    {/* Slide Dots Indicator */}
                    <div className="flex items-center gap-0.5 bg-black/40 backdrop-blur-md px-1.5 sm:px-2 py-0.5 rounded-full border border-white/20 shrink-0">
                      {HERO_SLIDES.map((_, dotIdx) => (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => setTickerIndex(dotIdx)}
                          className="p-1.5 flex items-center justify-center"
                          aria-label={`Show slide ${dotIdx + 1} of ${HERO_SLIDES.length}`}
                        >
                          <span
                            className={`h-1.5 rounded-full transition-all duration-300 block ${
                              slideIndex === dotIdx ? "w-3 sm:w-4 bg-[#DC2626]" : "w-1.5 bg-white/60 hover:bg-white"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] sm:text-xs text-slate-300 font-medium line-clamp-1 sm:line-clamp-none">
                    {currentSlide.subcaption}
                  </p>

                  <div className="pt-1.5 sm:pt-2 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3">
                    <div className="leading-tight">
                      <p className="text-[10px] sm:text-xs text-slate-300">Fast Scheduling &amp; Inspections:</p>
                      <div className="text-xs sm:text-sm font-black text-white font-heading flex items-center gap-1.5 flex-wrap">
                        <span>Hotline:</span>
                        <a href="tel:+94114361614" className="hover:text-[#FCA5A5] underline decoration-white/30 transition-colors">
                          011 436 1614
                        </a>
                        <span className="text-white/50">/</span>
                        <a href="tel:+94777638087" className="hover:text-[#86EFAC] underline decoration-white/30 transition-colors">
                          077 763 8087
                        </a>
                      </div>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-98 shrink-0"
                    >
                      <MessageSquare className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                      <span>WhatsApp Us</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Client Trust Strip: Verified Ongoing Contracts Marquee */}
        <div className="mt-8 sm:mt-14 pt-6 sm:pt-8 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left mb-5">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#0F2557] block">
                Ongoing National Institutional Contracts
              </span>
              <p className="text-xs text-slate-600 mt-0.5">
                <AnimatedCounter value={550} suffix="+" /> deployed permanent cleaners across Sri Lanka’s key state facilities, universities, and commercial complexes.
              </p>
            </div>
            <Link
              href="/clients"
              className="shrink-0 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0F2557] hover:text-[#0B1B3D] text-xs font-bold border border-slate-300 hover:border-[#0F2557]/50 transition-all flex items-center gap-2 shadow-2xs hover:shadow-xs group mr-0 sm:mr-14 md:mr-16 lg:mr-0"
            >
              <span>View All Clients &amp; Ongoing Contracts (<AnimatedCounter value={12} />)</span>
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
