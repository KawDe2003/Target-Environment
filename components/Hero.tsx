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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF6F2] via-white to-[#EAF6F2]/30 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#EAF6F2] scroll-mt-20" id="hero">
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#0B5351]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#3E8E5A]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text & CTAs Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Sole Eyebrow on Page */}
            <div className="animate-fade-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF6F2] border border-[#0B5351]/20 text-[#0B5351] text-xs sm:text-sm font-semibold">
              <span className="flex h-2 w-2 rounded-full bg-[#3E8E5A] animate-pulse-subtle" />
              <span>Eco-Friendly Cleaning Specialists</span>
              <span className="text-[#0B5351]/40">•</span>
              <span className="text-[#1C2B2A]/80 font-normal">Kotahena, Colombo</span>
            </div>

            {/* Main Headline */}
            <h1 className="animate-fade-in-up fluid-h1 font-extrabold text-[#1C2B2A] tracking-tight">
              Pristine Clean Spaces.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B5351] via-[#0B5351] to-[#3E8E5A]">
                Zero Harsh Chemicals.
              </span>
            </h1>

            {/* Subheadline (plainer, locally-credible language, no stacked superlatives) */}
            <p className="animate-fade-in-up delay-75 text-base sm:text-lg text-[#1C2B2A]/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Target Environment Services provides thorough, eco-conscious residential and commercial cleaning across Kotahena, Colombo 1–15, and surrounding suburbs. Vetted staff, upfront LKR pricing, and a spotless satisfaction guarantee.
            </p>

            {/* Dual CTAs - Sun-gold #F2A341 accent used strictly on primary action */}
            <div className="animate-fade-in-up delay-150 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="#pricing"
                className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl font-bold text-base text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-lg shadow-[#F2A341]/20 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-98 flex items-center justify-center gap-2"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              {hasWa ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl font-semibold text-base text-[#0B5351] bg-[#EAF6F2] hover:bg-[#d8ece6] border border-[#0B5351]/20 transition-all duration-200 active:scale-98 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5 text-[#3E8E5A]" />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <Link
                  href="#contact"
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl font-semibold text-base text-[#0B5351] bg-[#EAF6F2] hover:bg-[#d8ece6] border border-[#0B5351]/20 transition-all duration-200 active:scale-98 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5 text-[#3E8E5A]" />
                  <span>Contact Our Team</span>
                </Link>
              )}
            </div>

            {/* Honest Trust Badges List (no fake ratings or stats) */}
            <div className="animate-fade-in-up delay-225 pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-[#1C2B2A]/70">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-4 h-4 text-[#3E8E5A]" />
                100% Biodegradable Formulations
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-4 h-4 text-[#3E8E5A]" />
                Police Background-Checked Crew
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-4 h-4 text-[#3E8E5A]" />
                24-Hour Re-Clean Guarantee
              </span>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 relative animate-scale-in delay-150">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Hero Photography Frame */}
              <div className="rounded-3xl bg-gradient-to-tr from-[#0B5351] to-[#3E8E5A] p-1.5 shadow-2xl shadow-[#0B5351]/15">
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
                      <span className="w-2 h-2 rounded-full bg-[#3E8E5A]" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#3E8E5A]">
                        Kotahena Operations Crew
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-white font-heading leading-snug">
                      Eco-Friendly Care for Colombo Homes &amp; Offices
                    </h3>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 - Bottom Left */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white rounded-2xl p-3.5 shadow-xl border border-slate-100 flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] flex items-center justify-center text-[#3E8E5A] shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                    Security &amp; Safety
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#1C2B2A] block">
                    Vetted Staff
                  </span>
                </div>
              </div>

              {/* Floating Badge 2 - Top Right */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-white rounded-2xl p-3 shadow-lg border border-slate-100 flex items-center gap-2.5 animate-float delay-150">
                <div className="w-8 h-8 rounded-lg bg-[#EAF6F2] flex items-center justify-center text-[#0B5351]">
                  <Leaf className="w-4 h-4 text-[#3E8E5A]" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-extrabold text-[#1C2B2A] block leading-tight">
                    From LKR 8,500
                  </span>
                  <span className="text-[10px] text-slate-500 block">Draft starting rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges Strip */}
        <div className="mt-16 pt-8 border-t border-slate-200/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {SITE_CONFIG.trustBadges.map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-100 shadow-xs hover:border-[#0B5351]/30 transition-all card-hover-lift"
              >
                <div className="w-8 h-8 rounded-lg bg-[#EAF6F2] flex items-center justify-center text-[#0B5351] shrink-0">
                  <CheckCircle className="w-4 h-4 text-[#3E8E5A]" />
                </div>
                <div>
                  <span className="font-bold text-xs sm:text-sm text-[#1C2B2A] block leading-tight">
                    {badge.label}
                  </span>
                  <span className="text-[11px] text-slate-500 hidden sm:block">
                    {badge.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Real Client Trust Strip: Verified Ongoing Contracts */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left mb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B5351] block">
                  Trusted by National Institutions &amp; State Enterprises
                </span>
                <p className="text-xs text-slate-600 mt-0.5">
                  550+ staff deployed across Airport &amp; Aviation Services, Ministry of Public Administration, state hospitals &amp; universities.
                </p>
              </div>
              <Link
                href="#clients"
                className="shrink-0 px-3.5 py-1.5 rounded-xl bg-[#EAF6F2] hover:bg-[#d8ece6] text-[#0B5351] text-xs font-bold border border-[#0B5351]/20 transition-all btn-pressable flex items-center gap-1.5"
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
