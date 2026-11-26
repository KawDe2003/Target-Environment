"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function ContactSection() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environmental Services! I would like to inquire about cleaning services in Colombo."
  )}`;

  return (
    <section className="py-10 sm:py-16 md:py-20 bg-white border-t border-slate-200 scroll-mt-20" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Fast Booking &amp; Dispatch Desk</span>
          </div>

          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Ready to Schedule Your Cleaning?
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Contact our central operations desk at Jethawana Road, Colombo 14 for prompt quotations, site inspections, and recurring commercial contracts.
          </p>
        </div>

        {/* Short High-Converting CTA Band */}
        <div className="bg-[#F8FAFC] rounded-2xl p-4 sm:p-10 border border-[#E2E8F0] shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {/* Phone Hotlines */}
            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] flex items-center justify-center text-[#DC2626] mb-3">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Direct Hotline
              </span>
              <div className="flex items-center gap-1.5 flex-wrap font-black text-base text-[#0B1B3D]">
                <a href="tel:+94114361614" className="hover:text-[#DC2626] transition-colors underline decoration-slate-300">011 436 1614</a>
                <span className="text-slate-400 font-normal">/</span>
                <a href="tel:+94114361615" className="hover:text-[#DC2626] transition-colors underline decoration-slate-300">011 436 1615</a>
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">7:30 AM – 7:30 PM Daily</span>
            </div>

            {/* WhatsApp */}
            <div className="p-5 bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] flex items-center justify-center text-[#16A34A] mb-3">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                WhatsApp Channel
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-black text-base text-[#0F2557] hover:text-[#16A34A] transition-colors block"
              >
                {SITE_CONFIG.contact.whatsappDisplay}
              </a>
              <span className="text-[11px] text-slate-500 mt-1 block">Send photos for instant quote</span>
            </div>

            {/* Email */}
            <div className="p-5 bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] flex items-center justify-center text-[#0F2557] mb-3">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Official Email
              </span>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-bold text-sm text-[#0B1B3D] hover:text-[#0F2557] transition-colors block truncate"
              >
                {SITE_CONFIG.contact.email}
              </a>
              <span className="text-[11px] text-slate-500 mt-1 block">Tender &amp; corporate inquiries</span>
            </div>

            {/* Registered Depot */}
            <div className="p-5 bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] flex items-center justify-center text-[#DC2626] mb-3">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Headquarters
              </span>
              <span className="font-bold text-xs text-[#0B1B3D] block leading-snug">
                No. 38, Jethawana Road, Colombo 14
              </span>
              <span className="text-[11px] text-slate-500 mt-1 block">Serving Colombo 1–15 &amp; Suburbs</span>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="text-xs text-slate-600">
              <strong className="text-[#0B1B3D] font-bold block sm:inline mr-2">
                Need a detailed quote or customized cleaning schedule?
              </strong>
              Use our full online contact form with property layout and service specifications.
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <span>Open Full Contact Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
