import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare, ShieldCheck, Sparkles, CheckCircle, Leaf } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";

export default function Hero() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environment Services! I would like to get a quote for cleaning in Colombo."
      )}`
    : "/contact";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F4FA] via-white to-[#F0F4FA]/40 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200 scroll-mt-20" id="hero">
      {/* Decorative ambient background accents in brand blue & red */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1B3B8B]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#D9252A]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text & CTAs Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Sole Eyebrow on Page */}
            <div className="animate-fade-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4FA] border border-[#1B3B8B]/20 text-[#1B3B8B] text-xs sm:text-sm font-bold">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#D9252A] animate-pulse-subtle" />
              <span>Eco-Friendly Cleaning Specialists</span>
              <span className="text-[#1B3B8B]/40">•</span>
              <span className="text-[#0F1E36]/80 font-normal">Kotahena, Colombo 14</span>
            </div>

            {/* Main Headline */}
            <h1 className="animate-fade-in-up fluid-h1 font-black text-[#0F1E36] tracking-tight">
              Pristine Clean Spaces.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B3B8B] via-[#1B3B8B] to-[#D9252A]">
                Zero Harsh Chemicals.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="animate-fade-in-up delay-75 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Target Environment Services provides thorough, eco-conscious residential, commercial, and institutional cleaning across Kotahena, Colombo 1–15, and surrounding suburbs. Vetted permanent staff, upfront LKR pricing, and a spotless satisfaction guarantee.
            </p>

            {/* Dual CTAs in Red & Blue Brand Palette */}
            <div className="animate-fade-in-up delay-150 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="#pricing"
                className="w-full sm:w-auto min-h-[50px] px-8 py-3.5 rounded-xl font-bold text-base text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-lg shadow-[#D9252A]/25 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-98 flex items-center justify-center gap-2 btn-pressable"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              {hasWa ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[50px] px-7 py-3.5 rounded-xl font-bold text-base text-[#1B3B8B] bg-[#F0F4FA] hover:bg-[#E2EAF8] border border-[#1B3B8B]/20 transition-all duration-200 active:scale-98 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5 text-[#22C55E]" />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <Link
                  href="#contact"
                  className="w-full sm:w-auto min-h-[50px] px-7 py-3.5 rounded-xl font-bold text-base text-[#1B3B8B] bg-[#F0F4FA] hover:bg-[#E2EAF8] border border-[#1B3B8B]/20 transition-all duration-200 active:scale-98 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5 text-[#22C55E]" />
                  <span>Contact Our Team</span>
                </Link>
              )}
            </div>

            {/* Honest Trust Badges List with Larger Icons */}
            <div className="animate-fade-in-up delay-225 pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-slate-700 font-medium">
              <span className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#22C55E]" />
                <span>100% Biodegradable Formulations</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#22C55E]" />
                <span>Police Background-Checked Crew</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#22C55E]" />
                <span>24-Hour Re-Clean Guarantee</span>
              </span>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 relative animate-scale-in delay-150">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Hero Photography Frame with Royal Blue / Red Glow */}
              <div className="rounded-3xl bg-gradient-to-tr from-[#1B3B8B] via-[#1B3B8B] to-[#D9252A] p-1.5 shadow-2xl shadow-[#1B3B8B]/20">
                <div className="rounded-[22px] bg-slate-900 overflow-hidden relative aspect-[4/3] flex flex-col justify-end text-white">
                  <Image
                    src="/images/hero-cleaning-team.jpg"
                    alt="Target Environment Services cleaning team in Colombo"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-5 relative z-10">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D9252A]" />
                      <span className="text-xs font-black uppercase tracking-wider text-[#93C5FD]">
                        Kotahena Central Operations
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-white font-heading leading-snug">
                      Eco-Friendly Care for Colombo Homes &amp; Offices
                    </h3>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 - Bottom Left (Enlarged Icon) */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white rounded-2xl p-4 shadow-xl border border-slate-200 flex items-center gap-3.5 animate-float">
                <div className="w-14 h-14 rounded-2xl bg-[#F0F4FA] flex items-center justify-center text-[#D9252A] shrink-0 border border-[#1B3B8B]/10">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                    Security &amp; Safety
                  </span>
                  <span className="text-xs sm:text-sm font-black text-[#0F1E36] block">
                    Vetted Permanent Crew
                  </span>
                </div>
              </div>

              {/* Floating Badge 2 - Top Right (Enlarged Icon) */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-white rounded-2xl p-3.5 shadow-lg border border-slate-200 flex items-center gap-3 animate-float delay-150">
                <div className="w-12 h-12 rounded-xl bg-[#F0F4FA] flex items-center justify-center text-[#22C55E] border border-[#1B3B8B]/10">
                  <Leaf className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-[#0F1E36] block leading-tight">
                    From LKR 8,500
                  </span>
                  <span className="text-[10px] text-slate-500 block">Draft starting rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges Strip with Large Icons */}
        <div className="mt-16 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {SITE_CONFIG.trustBadges.map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#1B3B8B]/40 transition-all card-hover-lift"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F0F4FA] flex items-center justify-center text-[#1B3B8B] shrink-0 border border-[#1B3B8B]/10">
                  <CheckCircle className="w-6 h-6 text-[#22C55E]" />
                </div>
                <div>
                  <span className="font-bold text-xs sm:text-sm text-[#0F1E36] block leading-tight">
                    {badge.label}
                  </span>
                  <span className="text-[11px] text-slate-500 hidden sm:block mt-0.5">
                    {badge.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Real Client Trust Strip: Verified Ongoing Contracts */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left mb-4">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#1B3B8B] block">
                  Trusted by National Institutions &amp; State Enterprises
                </span>
                <p className="text-xs text-slate-600 mt-0.5">
                  550+ staff deployed across Airport &amp; Aviation Services, Ministry of Public Administration, state hospitals &amp; universities.
                </p>
              </div>
              <Link
                href="#clients"
                className="shrink-0 px-4 py-2 rounded-xl bg-[#F0F4FA] hover:bg-[#E2EAF8] text-[#1B3B8B] text-xs font-bold border border-[#1B3B8B]/20 transition-all btn-pressable flex items-center gap-1.5"
              >
                <span>View Client Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Seamless Infinite Moving Client Logos */}
            <ClientLogoMarquee showControls={false} initialDirection="left" />
          </div>
        </div>
      </div>
    </section>
  );
}
