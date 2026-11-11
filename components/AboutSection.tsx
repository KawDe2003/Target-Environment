"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Leaf, HeartHandshake, CheckCircle2, MapPin, Award, Users, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#F0F4FA]/50 to-white border-b border-slate-200 scroll-mt-20" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4FA] text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Company Background &amp; Leadership</span>
          </div>

          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            About Target Environmental Services
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Delivering dependable, hospital-grade, and eco-safe cleaning solutions across Colombo and nationwide since establishment.
          </p>
        </div>

        {/* Leadership Profile: Mr. Sidath Rathnayake */}
        <div className="bg-[#F0F4FA]/80 rounded-3xl p-6 sm:p-10 border border-[#1B3B8B]/15 shadow-sm card-hover-lift mb-16">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Founder Portrait */}
            <div className="shrink-0 w-full sm:w-72 md:w-80 group">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md border-2 border-white transition-transform duration-300 group-hover:scale-101">
                <Image
                  src={SITE_CONFIG.founder.image}
                  alt={SITE_CONFIG.founder.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
              </div>
            </div>

            {/* Founder Bio & Credentials */}
            <div className="flex-1 text-center md:text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B3B8B]/10 text-[#1B3B8B] text-xs font-bold">
                <Award className="w-4 h-4 text-[#D9252A]" />
                <span>Executive Leadership</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0F1E36] font-heading">
                  {SITE_CONFIG.founder.name}
                </h3>
                <p className="text-sm font-bold text-[#1B3B8B] mt-1">
                  {SITE_CONFIG.founder.role} — {SITE_CONFIG.legalName}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {SITE_CONFIG.founder.bio}
              </p>

              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                  <span>550+ Permanent Staff</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                  <span>Central Operations Colombo 14</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                  <span>100% Eco-Safe Formulations</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Story, Operations & Values 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-xl sm:text-2xl font-black text-[#0F1E36] font-heading">
              A Trusted Cleaning Partner for Homes, Offices &amp; National Facilities
            </h3>

            <div className="text-sm text-slate-600 space-y-4 leading-relaxed">
              <p>
                <strong>Target Environmental Services Company (Pvt) Ltd.</strong> was established to provide residential properties, corporate workspaces, and national state institutions with reliable, eco-conscious cleaning solutions.
              </p>
              <p>
                From private residences and high-rise condominiums in Colombo 01–15 to high-security public infrastructure such as Bandaranaike International Airport and ministerial headquarters, our operations combine strict supervision with non-toxic chemical standards.
              </p>
              <p>
                Every cleaner deployed on your premises is a permanent company employee, fully vetted with verified police background checks and insured under comprehensive liability coverage.
              </p>
            </div>
          </div>

          {/* 4 Core Pillars with Large Icons */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs card-hover-lift">
              <div className="w-14 h-14 rounded-2xl bg-[#F0F4FA] text-[#22C55E] flex items-center justify-center mb-3 border border-[#1B3B8B]/10">
                <Leaf className="w-7 h-7 text-[#22C55E]" />
              </div>
              <h4 className="font-bold text-[#0F1E36] text-sm mb-1">Eco-Conscious Formulations</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Biodegradable botanical detergents free from harsh chlorine or toxic fumes. Safe for children and pets.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs card-hover-lift">
              <div className="w-14 h-14 rounded-2xl bg-[#F0F4FA] text-[#1B3B8B] flex items-center justify-center mb-3 border border-[#1B3B8B]/10">
                <ShieldCheck className="w-7 h-7 text-[#1B3B8B]" />
              </div>
              <h4 className="font-bold text-[#0F1E36] text-sm mb-1">Police Background-Checked</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Permanent vetted employees with clean police clearances and full liability insurance coverage.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs card-hover-lift">
              <div className="w-14 h-14 rounded-2xl bg-[#F0F4FA] text-[#D9252A] flex items-center justify-center mb-3 border border-[#1B3B8B]/10">
                <HeartHandshake className="w-7 h-7 text-[#D9252A]" />
              </div>
              <h4 className="font-bold text-[#0F1E36] text-sm mb-1">24-Hour Guarantee</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Free supervisor re-clean within 24 hours if any agreed scope area does not meet your complete satisfaction.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs card-hover-lift">
              <div className="w-14 h-14 rounded-2xl bg-[#F0F4FA] text-[#1B3B8B] flex items-center justify-center mb-3 border border-[#1B3B8B]/10">
                <Award className="w-7 h-7 text-[#1B3B8B]" />
              </div>
              <h4 className="font-bold text-[#0F1E36] text-sm mb-1">Upfront Transparent LKR</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clear fixed rates in Sri Lankan Rupees before work commences. Zero surprise travel surcharges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
