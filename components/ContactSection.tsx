"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  Award,
} from "@/components/icons";
import { SITE_CONFIG, SERVICES } from "@/lib/config";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: SERVICES[0]?.title || "Residential / House Cleaning",
    location: "Kotahena / Colombo",
    preferredDate: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*NEW CLEANING INQUIRY - TARGET ENVIRONMENTAL SERVICES*
----------------------------------------
*Client Name:* ${formData.name || "[Not specified]"}
*Phone Number:* ${formData.phone || "[Not specified]"}
*Email:* ${formData.email || "[Not specified]"}
*Requested Service:* ${formData.service}
*Property Location:* ${formData.location}
*Preferred Date:* ${formData.preferredDate || "[As soon as possible]"}
*Details/Notes:* ${formData.message || "[None provided]"}
----------------------------------------
_Inquiry from Target Environmental Services Single-Page Website_`;

    const encoded = encodeURIComponent(msg);
    const waUrl = `https://wa.me/${cleanWaNumber}?text=${encoded}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleEmailSend = () => {
    const subject = encodeURIComponent(
      `Service Inquiry: ${formData.service} - ${formData.name || "Client"}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nLocation in Colombo: ${formData.location}\nPreferred Date: ${formData.preferredDate}\n\nAdditional Details:\n${formData.message}`
    );
    const targetEmail = SITE_CONFIG.contact.email || "target@sltnet.lk";
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="py-16 md:py-24 bg-white border-t border-slate-200 scroll-mt-20" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4FA] text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Direct Colombo Contact &amp; Booking</span>
          </div>

          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            Get in Touch &amp; Book Your Clean
          </h2>

          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Need residential deep cleaning, commercial shift management, or a prompt quote? Contact our central operations team at Jethawana Road, Colombo 14.
          </p>
        </div>

        {/* 2-Column Contact & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Official Company Details & Operating Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F0F4FA]/70 rounded-3xl p-6 sm:p-8 border border-[#1B3B8B]/15 shadow-xs">
              <h3 className="text-xl font-black text-[#0F1E36] font-heading mb-6">
                Headquarters &amp; Direct Lines
              </h3>

              <div className="space-y-6 text-sm">
                {/* Landline Hotlines (Large Icon) */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#D9252A] flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                    <Phone className="w-7 h-7 text-[#D9252A]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-0.5">
                      Hotline Landlines
                    </span>
                    <div className="flex flex-wrap gap-2 text-base font-black text-[#0F1E36]">
                      <a
                        href="tel:0114361614"
                        className="hover:text-[#1B3B8B] transition-colors"
                      >
                        011 436 1614
                      </a>
                      <span className="text-slate-400">/</span>
                      <a
                        href="tel:0114361615"
                        className="hover:text-[#1B3B8B] transition-colors"
                      >
                        011 436 1615
                      </a>
                    </div>
                    <span className="text-xs text-slate-500 font-medium">Central Colombo Switchboard</span>
                  </div>
                </div>

                {/* Mobile & WhatsApp (Large Icon) */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#22C55E] flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                    <MessageSquare className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-0.5">
                      Mobile &amp; WhatsApp Support
                    </span>
                    <a
                      href={`https://wa.me/${cleanWaNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-black text-[#0F1E36] hover:text-[#22C55E] transition-colors block"
                    >
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </a>
                    <span className="text-xs text-[#22C55E] font-bold">Instant Chat &amp; Site Photo Estimation</span>
                  </div>
                </div>

                {/* Official Email (Large Icon) */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#1B3B8B] flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-0.5">
                      Official Inquiries Email
                    </span>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="text-sm sm:text-base font-bold text-[#0F1E36] hover:text-[#1B3B8B] transition-colors break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                    <span className="text-xs text-slate-500 block">Tenders, Contracts &amp; Commercial Quotes</span>
                  </div>
                </div>

                {/* Registered Office Address (Large Icon) */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#D9252A] flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-0.5">
                      Registered Company &amp; HQ
                    </span>
                    <p className="font-bold text-[#0F1E36]">
                      {SITE_CONFIG.legalName}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {SITE_CONFIG.contact.address}
                    </p>
                    {SITE_CONFIG.contact.fax && (
                      <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                        Fax: {SITE_CONFIG.contact.fax}
                      </p>
                    )}
                  </div>
                </div>

                {/* Hours & Dispatch (Large Icon) */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#1B3B8B] flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-0.5">
                      Operating Hours
                    </span>
                    <p className="font-bold text-[#0F1E36]">
                      {SITE_CONFIG.contact.workingHours}
                    </p>
                    <p className="text-xs text-slate-500">
                      Dispatched daily throughout Colombo 01–15 and adjoining suburbs
                    </p>
                  </div>
                </div>
              </div>

              {/* Guarantees Box */}
              <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <ShieldCheck className="w-5 h-5 text-[#22C55E] shrink-0" />
                  <span>Police Vetted Crew</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0" />
                  <span>24hr Free Re-Clean</span>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action Banner */}
            <div className="bg-[#0F1E36] text-white rounded-3xl p-6 shadow-md border border-slate-800">
              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-12 h-12 rounded-xl bg-[#22C55E]/20 flex items-center justify-center text-[#22C55E] shrink-0">
                  <MessageSquare className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Need an Instant Estimate?</h4>
                  <p className="text-xs text-slate-300">Send property photos via WhatsApp for rapid pricing.</p>
                </div>
              </div>
              <a
                href={`https://wa.me/${cleanWaNumber}?text=${encodeURIComponent("Hello! I would like to send photos of my property in Colombo to get an accurate cleaning quote.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm bg-[#22C55E] hover:bg-[#16A34A] text-white transition-all shadow-sm btn-pressable"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Now: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Direct Interactive Booking / Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md">
            <h3 className="text-2xl font-black text-[#0F1E36] font-heading mb-2">
              Send an Online Booking Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-6">
              Fill in your details below. You can send it directly via WhatsApp for an immediate reply or send via email.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-2xl bg-[#F0F4FA] border border-[#1B3B8B]/20 flex items-start gap-3 animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#0F1E36]">
                  <strong className="block font-bold">Inquiry Dispatched!</strong>
                  Your request has been initiated. Our Colombo supervisor will review your property requirements and respond promptly.
                </div>
              </div>
            )}

            <form onSubmit={handleWhatsAppSend} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-[#0F1E36] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priyantha Fernando"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-[#0F1E36] mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 077 123 4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Service Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-[#0F1E36] mb-1.5">
                    Service Required
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Commercial Facility Management">
                      Commercial Facility Contract (Tender/Walkthrough)
                    </option>
                  </select>
                </div>

                {/* Area in Colombo */}
                <div>
                  <label className="block text-xs font-bold text-[#0F1E36] mb-1.5">
                    Colombo Location / Suburb
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Kotahena, Kollupitiya, Rajagiriya"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Preferred Date */}
                <div>
                  <label className="block text-xs font-bold text-[#0F1E36] mb-1.5">
                    Preferred Cleaning Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors"
                  />
                </div>

                {/* Email (Optional) */}
                <div>
                  <label className="block text-xs font-bold text-[#0F1E36] mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. yourname@domain.lk"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-[#0F1E36] mb-1.5">
                  Property Size / Specific Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. 3-bedroom apartment on 4th floor, needs deep kitchen degreasing and tile scrubbing."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] text-xs sm:text-sm bg-slate-50 focus:bg-white transition-colors resize-none"
                />
              </div>

              {/* Action Buttons in Red Brand CTA */}
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-sm hover:shadow transition-all duration-150 btn-pressable"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Send via WhatsApp (Instant Reply)</span>
                </button>

                <button
                  type="button"
                  onClick={handleEmailSend}
                  className="sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-[#1B3B8B] bg-[#F0F4FA] hover:bg-[#E2EAF8] border border-[#1B3B8B]/20 transition-all duration-150 btn-pressable"
                >
                  <Mail className="w-4 h-4 text-[#1B3B8B]" />
                  <span>Send as SLT Email</span>
                </button>
              </div>

              <p className="text-[11px] text-slate-500 text-center pt-2">
                🔒 Your contact details are kept strictly private and used solely to prepare your cleaning schedule.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
