import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare, ShieldCheck, Sparkles, Star, CheckCircle, Leaf } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function Hero() {
  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environment Services! I saw your website and would like to get a quote for cleaning in Colombo."
  )}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/60 via-white to-slate-50 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-100">
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text & CTAs Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/80 border border-teal-200 text-[#0F766E] text-xs sm:text-sm font-semibold shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#22C55E]" />
              <span>Colombo&apos;s #1 Eco-Friendly Cleaning Partner</span>
              <span className="text-teal-400">|</span>
              <span className="text-slate-600 font-normal">Kotahena HQ</span>
            </div>

            {/* Main Headline */}
            <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight">
              Pristine Clean Spaces.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D9488] via-[#0F766E] to-[#22C55E]">
                Zero Harsh Chemicals.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Target Environment Services provides hospital-grade, eco-conscious residential and commercial cleaning across Kotahena, Colombo 1–15, and surrounding suburbs. Vetted staff, upfront LKR pricing, and a spotless guarantee.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/pricing"
                className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl font-bold text-base text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-lg shadow-amber-500/20 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl font-semibold text-base text-[#0F766E] bg-teal-50/90 hover:bg-teal-100 border border-teal-200 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5 text-[#22C55E]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Social Proof Snippet */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-500" />
                ))}
              </div>
              <span className="font-semibold text-slate-700">4.9 / 5.0 Star Rating</span>
              <span className="text-slate-300">•</span>
              <span>Trusted by 450+ Colombo Homes &amp; Offices</span>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Graphic Card Illustration / Preview */}
              <div className="rounded-3xl bg-gradient-to-tr from-[#0F766E] to-[#0D9488] p-1 shadow-2xl shadow-teal-900/20">
                <div className="rounded-[22px] bg-slate-900 overflow-hidden relative aspect-[4/3] flex flex-col items-center justify-center text-white p-6 text-center">
                  {/* Subtle Clean Room Graphic Pattern */}
                  <div className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                  
                  <div className="relative z-10 space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 mx-auto flex items-center justify-center text-[#22C55E] shadow-inner">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-xl sm:text-2xl text-white font-heading">
                      100% Eco-Safe Formulations
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm max-w-xs mx-auto">
                      Safe for infants, pets, elders, and delicate Colombo interior finishes.
                    </p>
                    <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/40 px-3 py-1 rounded-full text-emerald-300 text-xs font-semibold">
                      <Leaf className="w-3.5 h-3.5" />
                      <span>Zero Harsh Bleach or Fumes</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 - Bottom Left */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white rounded-2xl p-3.5 shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-[#22C55E] shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                    Security &amp; Trust
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#0F172A] block">
                    100% Vetted Crew
                  </span>
                </div>
              </div>

              {/* Floating Badge 2 - Top Right */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-white rounded-2xl p-3 shadow-lg border border-slate-100 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-[#F59E0B]">
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-extrabold text-slate-900 block leading-tight">
                    From LKR 8,500
                  </span>
                  <span className="text-[10px] text-slate-500 block">Transparent pricing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges Strip (Section 5 requirement) */}
        <div className="mt-16 pt-8 border-t border-slate-200/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {SITE_CONFIG.trustBadges.map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-100 shadow-xs hover:border-teal-200 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-[#0D9488] shrink-0">
                  <CheckCircle className="w-4 h-4 text-[#22C55E]" />
                </div>
                <div>
                  <span className="font-bold text-xs sm:text-sm text-slate-900 block leading-tight">
                    {badge.label}
                  </span>
                  <span className="text-[11px] text-slate-500 hidden sm:block">
                    {badge.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Trusted Brand Network & Target Fitness Partnership Strip */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Official Hygiene Partner &amp; Corporate Clients
              </span>
              <p className="text-xs text-slate-600">
                Led by <strong>{SITE_CONFIG.owner.name}</strong> • Trusted across premier Colombo brands
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-50/80 border border-teal-200 text-[#0F766E] font-bold text-xs">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span>TARGET FITNESS (Gym Cleaning Partner)</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs">
                COLOMBO RESIDENCIES
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs">
                LANKA TECH HUB
              </div>
              <div className="hidden lg:block px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs">
                CINNAMON SUITES
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
