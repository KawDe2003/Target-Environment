"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageSquare,
  CheckCircle,
  ArrowRight,
} from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";

const HERO_SLIDES = [
  {
    image: "/images/hero-slide-1.jpg",
    alt: "Target Environmental Services established in 1999 delivering professional facility cleaning",
    caption: "27+ Years of Commercial & Institutional Cleaning",
  },
  {
    image: "/images/hero-cleaning-staff-sri-lanka.jpg",
    alt: "Target Environmental Services uniformed cleaning team in Colombo",
    caption: "550+ Permanent, Police-Vetted Uniformed Crew",
  },
  {
    image: "/images/hero-slide-2.jpg",
    alt: "Commercial facility and BIA airport terminal large-scale floor maintenance",
    caption: "Bandaranaike International Airport & National Facilities",
  },
  {
    image: "/images/hero-slide-3.jpg",
    alt: "Deep carpet shampooing and fabric sanitization team",
    caption: "Eco-Safe Deep Sanitization & Extraction",
  },
  {
    image: "/images/hero-slide-4.jpg",
    alt: "Post-construction deep cleaning and architectural property handover",
    caption: "Post-Construction & Villa Handover Detailing",
  },
];

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environmental Services! I would like to inquire about cleaning services in Colombo."
  )}`;

  const currentSlide = HERO_SLIDES[slideIndex] || HERO_SLIDES[0];

  return (
    <section
      className="bg-gradient-to-b from-[#F8FAFC] to-white border-b border-slate-200 pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16 scroll-mt-20"
      id="hero"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Clean Headline, Concise Copy & Direct Actions */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              Established 1999 &middot; Colombo 14, Sri Lanka
            </p>

            <h1 className="text-[clamp(1.85rem,6vw,2.6rem)] md:text-4xl lg:text-5xl font-black text-[#0B1B3D] tracking-tight leading-[1.12]">
              Commercial, Hospital &amp; Residential Cleaning in Colombo
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Backed by <strong className="text-[#0B1B3D] font-semibold">550+ permanent, police-vetted staff</strong>, we maintain Bandaranaike International Airport, state hospitals, ministries, universities, and private properties across Greater Colombo.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1 w-full">
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-lg font-bold text-sm text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-sm transition-colors flex items-center justify-center gap-2"
                title="Call Target Environmental Services Hotline"
              >
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span>Call Hotline: 011 436 1614</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-lg font-semibold text-sm text-[#0B1B3D] bg-white hover:bg-slate-50 border border-slate-300 hover:border-[#0F2557]/40 transition-colors flex items-center justify-center gap-2"
                title="Chat on WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>WhatsApp: 077 763 8087</span>
              </a>
            </div>

            {/* Clean 2x2 Trust Points — no horizontal scroll cut-off */}
            <div className="pt-2 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm text-slate-700 font-medium max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>550+ Permanent Staff</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>BIA Airport Partner</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Eco-Safe Detergents</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>24-Hour Re-Clean</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Photo Showcase */}
          <div className="lg:col-span-5">
            <div className="relative w-full h-[260px] sm:h-[360px] lg:h-[460px] rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-[#0B1B3D]">
              {HERO_SLIDES.map((slide, sIdx) => (
                <div
                  key={slide.image}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    slideIndex === sIdx ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    className="object-cover object-top"
                    priority={sIdx === 0}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 42vw"
                  />
                </div>
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/80 via-transparent to-transparent pointer-events-none z-20" />

              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-30 flex items-end justify-between gap-3">
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {currentSlide.caption}
                </p>
                <div className="flex items-center gap-1 shrink-0">
                  {HERO_SLIDES.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setSlideIndex(dotIdx)}
                      aria-label={`Show slide ${dotIdx + 1}`}
                      className="p-1 cursor-pointer"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          slideIndex === dotIdx ? "w-4 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Trust Strip */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F2557] block">
                Trusted by National Institutions &amp; Commercial Leaders
              </span>
              <p className="text-xs text-slate-600 mt-0.5">
                Ongoing facility contracts across Sri Lanka&apos;s airports, state hospitals, ministries, and universities.
              </p>
            </div>
            <Link
              href="/clients"
              className="shrink-0 text-xs font-bold text-[#0F2557] hover:text-[#DC2626] transition-colors inline-flex items-center gap-1.5 group"
            >
              <span>View all 12 institutional clients</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <ClientLogoMarquee showControls={false} initialDirection="left" />
        </div>
      </div>
    </section>
  );
}
