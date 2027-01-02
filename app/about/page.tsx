import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Phone, MessageSquare, Mail, ShieldCheck, Leaf, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG, SITE_INFO, FOUNDED_YEAR, getWhatsAppUrl, getEmailUrl, getTelUrl } from "@/lib/config";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Us | Target Environmental Services Company (Pvt) Ltd.",
  description: `Established in 1999 at Grandpass, Colombo 14. Our 550+ permanent team delivers residential, commercial, and institutional cleaning. ${SITE_INFO.coverage}`,
  alternates: { canonical: "https://targetenviro.com/about" },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      {/* Compact Header */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-8 sm:py-12 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2557] bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs hover:bg-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
          <h1 className="fluid-h1 font-bold text-[#0B1B3D] tracking-tight">
            About Us
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Established in {FOUNDED_YEAR} at No. 38, Jethawana Road, Grandpass, Colombo 14. {SITE_INFO.coverage}
          </p>
        </div>
      </section>

      {/* Single-Screen Compact Overview: Story + Vision/Mission + Leadership */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Story + Vision & Mission */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#0B1B3D]">Our Story</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Since {FOUNDED_YEAR}, our team has grown to 550+ permanent staff supporting airports, state hospitals, ministries, universities, and private properties across Greater Colombo.
              </p>
            </div>

            {/* 3-Point Why Choose Us Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <ShieldCheck className="w-5 h-5 text-[#0F2557] mb-2" />
                <p className="text-xs font-bold text-[#0B1B3D]">550+ Permanent Staff</p>
                <p className="text-xs text-slate-600 mt-1">Trained, uniformed, and insured team.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <Leaf className="w-5 h-5 text-[#16A34A] mb-2" />
                <p className="text-xs font-bold text-[#0B1B3D]">Eco-Safe Products</p>
                <p className="text-xs text-slate-600 mt-1">Non-toxic cleaners safe for homes &amp; clinics.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <CheckCircle2 className="w-5 h-5 text-[#DC2626] mb-2" />
                <p className="text-xs font-bold text-[#0B1B3D]">24-Hour Guarantee</p>
                <p className="text-xs text-slate-600 mt-1">Free re-clean if any area is missed.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626] block mb-1">
                  Our Vision
                </span>
                <p className="text-sm font-medium text-[#0B1B3D] leading-snug">
                  &ldquo;{SITE_INFO.vision}&rdquo;
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A] block mb-1">
                  Our Mission
                </span>
                <p className="text-sm font-medium text-[#0B1B3D] leading-snug">
                  &ldquo;{SITE_INFO.mission}&rdquo;
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={getTelUrl()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2557] text-white text-xs font-semibold hover:bg-[#0B1B3D] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_INFO.phones[0].display}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] text-white text-xs font-semibold hover:bg-[#15803D] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={getEmailUrl()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-[#0B1B3D] text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0F2557]" />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          {/* Right: Leadership */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0B1B3D]">Leadership</h2>
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                <Image
                  src={SITE_CONFIG.founder.image}
                  alt={SITE_CONFIG.founder.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0B1B3D]">
                  {SITE_CONFIG.founder.name}
                </h3>
                <p className="text-xs text-slate-600">{SITE_CONFIG.founder.role}</p>
              </div>
            </div>
            {/* TODO: Confirm additional leadership team names and roles with client */}
            <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-[#0B1B3D]">Operations &amp; Management Team</p>
              <p>550+ permanent staff coordinated from our Grandpass, Colombo 14 headquarters.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
