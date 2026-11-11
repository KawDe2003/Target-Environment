"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Leaf, HeartHandshake, CheckCircle2, MapPin, Award, Users, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#EAF6F2]/30 to-white border-b border-slate-200 scroll-mt-20" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF6F2] text-[#0B5351] text-xs font-bold mb-3 border border-[#0B5351]/15">
            <Users className="w-3.5 h-3.5" />
            <span>Company Background &amp; Leadership</span>
          </div>

          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            About Target Environmental Services
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#1C2B2A]/80 leading-relaxed">
            Delivering dependable, hospital-grade, and eco-safe cleaning solutions across Colombo and nationwide since establishment.
          </p>
        </div>

        {/* Leadership Profile: Mr. Sidath Rathnayake */}
        <div className="bg-[#EAF6F2]/60 rounded-3xl p-6 sm:p-10 border border-[#0B5351]/20 shadow-sm card-hover-lift mb-16">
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B5351]/10 text-[#0B5351] text-xs font-semibold">
                <Award className="w-3.5 h-3.5" />
                <span>Executive Leadership</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1C2B2A] font-heading">
                  {SITE_CONFIG.founder.name}
                </h3>
                <p className="text-sm font-semibold text-[#0B5351] mt-1">
                  {SITE_CONFIG.founder.role} — {SITE_CONFIG.legalName}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#1C2B2A]/80 leading-relaxed">
                {SITE_CONFIG.founder.bio}
              </p>

              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-xs text-[#1C2B2A]/85">
                <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#3E8E5A]" />
                  <span>550+ Permanent Staff</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#3E8E5A]" />
                  <span>Central Operations Colombo 14</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#3E8E5A]" />
                  <span>100% Eco-Safe Formulations</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Story, Operations & Values 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#1C2B2A] font-heading">
              A Trusted Cleaning Partner for Homes, Offices &amp; National Facilities
            </h3>

            <div className="text-sm text-[#1C2B2A]/80 space-y-4 leading-relaxed">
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

            <div className="p-4 rounded-2xl bg-[#EAF6F2] border border-[#0B5351]/20 text-xs text-[#0B5351] flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#0B5351] shrink-0 mt-0.5" />
              <p>
                Headquarters &amp; Dispatch Base: <strong>No. 38, Jethawana Road, Colombo 14, Sri Lanka</strong>. Dedicated mobile teams service Kotahena, Colombo 1–15, and the Greater Colombo metropolitan area daily.
              </p>
            </div>
          </div>

          {/* 4 Core Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs card-hover-lift">
              <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center mb-3">
                <Leaf className="w-5 h-5 text-[#3E8E5A]" />
              </div>
              <h4 className="font-bold text-[#1C2B2A] text-sm mb-1">Eco-Conscious Formulations</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Biodegradable botanical detergents free from harsh chlorine or toxic fumes. Safe for children and pets.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs card-hover-lift">
              <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5 text-[#0B5351]" />
              </div>
              <h4 className="font-bold text-[#1C2B2A] text-sm mb-1">Police Background-Checked</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Permanent vetted employees with clean police clearances and full liability insurance coverage.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs card-hover-lift">
              <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#3E8E5A] flex items-center justify-center mb-3">
                <HeartHandshake className="w-5 h-5 text-[#3E8E5A]" />
              </div>
              <h4 className="font-bold text-[#1C2B2A] text-sm mb-1">24-Hour Guarantee</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Free supervisor re-clean within 24 hours if any agreed scope area does not meet your complete satisfaction.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs card-hover-lift">
              <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center mb-3">
                <Award className="w-5 h-5 text-[#0B5351]" />
              </div>
              <h4 className="font-bold text-[#1C2B2A] text-sm mb-1">Upfront Transparent LKR</h4>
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
