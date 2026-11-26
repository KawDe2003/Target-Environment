"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Leaf, HeartHandshake, CheckCircle2, MapPin, Award, Users, ArrowRight, FileText } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import InstitutionalTenderModal from "@/components/InstitutionalTenderModal";
import AnimatedCounter from "@/components/AnimatedCounter";

interface AboutSectionProps {
  isHomeTeaser?: boolean;
}

export default function AboutSection({ isHomeTeaser = false }: AboutSectionProps) {
  const [isTenderModalOpen, setIsTenderModalOpen] = useState(false);
  // HOME TEASER VIEW: Short, impactful 2-3 sentence teaser with link to /about
  if (isHomeTeaser) {
    return (
      <section className="py-10 sm:py-16 md:py-20 bg-gradient-to-b from-white via-[#F8FAFC] to-white border-b border-slate-200 scroll-mt-20" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] rounded-2xl p-4 sm:p-10 border border-[#E2E8F0] shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Founder Thumbnail */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-40 sm:w-56 aspect-[4/5] rounded-2xl overflow-hidden shadow-md border-2 border-white">
                  <Image
                    src={SITE_CONFIG.founder.image}
                    alt="Mr. Sidath Rathnayake, Founder & Managing Director of Target Environmental Services Colombo"
                    fill
                    sizes="240px"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-2 inset-x-2 bg-[#0B1B3D]/90 backdrop-blur-xs text-white text-[11px] font-bold p-2 rounded-xl text-center">
                    {SITE_CONFIG.founder.name} • Founder
                  </div>
                </div>
              </div>

              {/* Teaser Copy */}
              <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold border border-[#E2E8F0]">
                  <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                  <span>Established in 1999 • <AnimatedCounter value={27} suffix="+" /> Years of Trust</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading tracking-tight">
                  <AnimatedCounter value={550} suffix="+" /> Permanent Personnel Serving Sri Lanka&apos;s Critical National Facilities
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Headquartered at No. 38, Jethawana Road, Grandpass, Colombo 14, Target Environmental Services Company (Pvt) Ltd. was founded in 1999 by Mr. Sidath Rathnayake. Built on the vision of <strong className="text-[#0B1B3D]">&ldquo;A cleaner, healthier Sri Lanka, built on trust&rdquo;</strong>, our mission delivers reliable, eco-safe cleaning executed by vetted professionals and guaranteed every time.
                </p>

                <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-700">
                  <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#E2E8F0] shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    Bandaranaike International Airport Contractor
                  </span>
                  <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#E2E8F0] shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    State Ministries &amp; Universities
                  </span>
                  <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#E2E8F0] shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    <AnimatedCounter value={27} suffix="+" /> Years Proven Facility Operations
                  </span>
                </div>

                <div className="pt-3">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-sm transition-all duration-150 active:scale-98"
                  >
                    <span>Read Our Full Story &amp; Leadership</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // FULL VIEW (on /about)
  return (
    <section className="py-10 sm:py-16 md:py-24 bg-gradient-to-b from-white via-[#F8FAFC] to-white border-b border-slate-200 scroll-mt-20" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Company Background &amp; Leadership</span>
          </div>

          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            About Target Environmental Services
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Delivering dependable, hospital-grade, and eco-safe cleaning solutions across Colombo and nationwide since establishment.
          </p>
        </div>

        {/* Leadership Profile: Mr. Sidath Rathnayake */}
        <div className="bg-[#F8FAFC] rounded-2xl p-4 sm:p-10 border border-[#E2E8F0] shadow-sm card-hover-lift mb-10 sm:mb-16">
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#0F2557] border border-[#E2E8F0] text-xs font-bold">
                <Award className="w-4 h-4 text-[#DC2626]" />
                <span>Executive Leadership</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading">
                  {SITE_CONFIG.founder.name}
                </h3>
                <p className="text-sm font-bold text-[#0F2557] mt-1">
                  {SITE_CONFIG.founder.role} — {SITE_CONFIG.legalName}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {SITE_CONFIG.founder.bio}
              </p>

              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  <span><AnimatedCounter value={550} suffix="+" /> Permanent Staff</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  <span>Grandpass Colombo 14 HQ</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  <span>BIA Airport Terminal Contractor</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company History & Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center mb-3 border border-[#E2E8F0]">
              <ShieldCheck className="w-5 h-5 text-[#0F2557]" />
            </div>
            <h4 className="font-bold text-[#0B1B3D] text-sm mb-1.5">100% Police Vetted Personnel</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every cleaner is a direct full-time employee with verified identity, police clearance, and liability insurance coverage.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center mb-3 border border-[#E2E8F0]">
              <Leaf className="w-5 h-5 text-[#16A34A]" />
            </div>
            <h4 className="font-bold text-[#0B1B3D] text-sm mb-1.5">Child &amp; Pet-Safe Botanical Formulations</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We exclusively deploy biodegradable, non-toxic detergents without corrosive bleaches or respiratory irritants.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center mb-3 border border-[#E2E8F0]">
              <HeartHandshake className="w-5 h-5 text-[#DC2626]" />
            </div>
            <h4 className="font-bold text-[#0B1B3D] text-sm mb-1.5">24-Hour Supervisor Guarantee</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              If any agreed area in your scope falls short, our supervisor dispatches a re-clean team within 24 hours at zero extra charge.
            </p>
          </div>
        </div>

        {/* Corporate Tenders & Capability Dossier Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#0B1B3D] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
              <span>Government &amp; Commercial Facility Bidding</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
              Institutional Tender Submissions &amp; Corporate Dossier
            </h3>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              Need verified compliance documentation, EPF/ETF statements, and corporate credentials for an institutional cleaning tender?
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsTenderModalOpen(true)}
            className="shrink-0 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98"
          >
            <FileText className="w-4 h-4 text-white" />
            <span>Request Corporate Tender Dossier</span>
          </button>
        </div>
      </div>

      {/* Institutional Tender Modal */}
      <InstitutionalTenderModal
        isOpen={isTenderModalOpen}
        onClose={() => setIsTenderModalOpen(false)}
      />
    </section>
  );
}
