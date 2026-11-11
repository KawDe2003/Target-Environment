"use client";

import React, { useState } from "react";
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2 } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);
  const hasEmail = Boolean(SITE_CONFIG.contact.emailRaw && SITE_CONFIG.contact.emailRaw.length > 3);

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasWa) {
      const msg = `*NEW CONTACT MESSAGE - TARGET ENVIRONMENT SERVICES*
----------------------------------------
*Name:* ${formData.name || "[Not provided]"}
*Phone:* ${formData.phone || "[Not provided]"}
*Email:* ${formData.email || "[Not provided]"}
*Subject:* ${formData.subject}
*Message:* ${formData.message || "[No message content]"}
----------------------------------------
_Sent via target-env.vercel.app contact form_`;

      const encoded = encodeURIComponent(msg);
      const waUrl = `https://wa.me/${cleanWaNumber}?text=${encoded}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
    setSubmitted(true);
  };

  const handleEmailSend = () => {
    const subject = encodeURIComponent(`Inquiry from ${formData.name || "Client"}: ${formData.subject}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    );
    const targetEmail = SITE_CONFIG.contact.emailRaw || "info@target-env.vercel.app";
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header (No Eyebrow) */}
      <section className="bg-gradient-to-b from-[#EAF6F2] to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fluid-h1 font-extrabold text-[#1C2B2A] tracking-tight max-w-4xl mx-auto">
            Contact Target Environment Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1C2B2A]/80 max-w-2xl mx-auto leading-relaxed">
            Reach out for cleaning quotes, recurring office schedules, or questions across Colombo.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details & Info (Left) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-[#1C2B2A] font-heading mb-6">
                  Contact Information &amp; Hours
                </h2>

                <div className="space-y-6 text-sm">
                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#F2A341]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Direct Phone Call
                      </span>
                      {hasPhone ? (
                        <a
                          href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                          className="font-bold text-[#1C2B2A] hover:text-[#0B5351] transition-colors"
                        >
                          {SITE_CONFIG.contact.phoneDisplay}
                        </a>
                      ) : (
                        <span className="font-semibold text-slate-600 block">
                          {SITE_CONFIG.contact.phoneDisplay}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-500 block">7:30 AM – 7:30 PM (7 Days)</span>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#3E8E5A] flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        WhatsApp Channel
                      </span>
                      {hasWa ? (
                        <a
                          href={`https://wa.me/${cleanWaNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#0B5351] hover:underline"
                        >
                          {SITE_CONFIG.contact.whatsappDisplay}
                        </a>
                      ) : (
                        <span className="font-semibold text-slate-600 block">
                          {SITE_CONFIG.contact.whatsappDisplay}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-500 block">Instant photo sharing for quick pricing</span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Email Inquiry
                      </span>
                      {hasEmail ? (
                        <a
                          href={`mailto:${SITE_CONFIG.contact.emailRaw}`}
                          className="font-semibold text-[#1C2B2A] hover:text-[#0B5351] transition-colors"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      ) : (
                        <span className="font-semibold text-slate-600 block">
                          {SITE_CONFIG.contact.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#3E8E5A]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Registered Office &amp; Operations HQ
                      </span>
                      <p className="font-semibold text-[#1C2B2A] leading-snug">
                        {SITE_CONFIG.contact.address}
                      </p>
                      <span className="text-[11px] text-[#0B5351] font-semibold mt-1 block">
                        Fax: {SITE_CONFIG.contact.fax} • Serving Colombo 1–15 &amp; Nationwide
                      </span>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Operating Hours
                      </span>
                      <p className="text-slate-700 font-medium leading-snug">
                        {SITE_CONFIG.contact.workingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Card */}
              <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200 overflow-hidden">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-100">
                  <iframe
                    title="Target Environment Services Location"
                    src="https://maps.google.com/maps?q=Kotahena,%20Colombo,%20Sri%20Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>

            {/* Direct Message Form (Right) */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C2B2A] font-heading mb-2">
                  Send a Direct Message
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mb-6">
                  Fill in your details below and choose whether to send via WhatsApp or Email.
                </p>

                <form onSubmit={handleWhatsAppSend} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-name">
                        Your Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        placeholder="e.g. A. Perera"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B5351] focus:ring-2 focus:ring-[#EAF6F2]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-phone">
                        Phone / WhatsApp <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        placeholder="e.g. 077 123 4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B5351] focus:ring-2 focus:ring-[#EAF6F2]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-email">
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        placeholder="yourname@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B5351] focus:ring-2 focus:ring-[#EAF6F2]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-subject">
                        Subject
                      </label>
                      <select
                        id="c-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B5351] bg-white"
                      >
                        <option value="General Inquiry">General Cleaning Inquiry</option>
                        <option value="Residential House Cleaning">Residential House Cleaning</option>
                        <option value="Office / Commercial Cleaning">Office / Commercial Cleaning</option>
                        <option value="Move-In / Move-Out Clean">Move-In / Move-Out Clean</option>
                        <option value="Carpet & Sofa Shampoo">Carpet &amp; Sofa Shampoo</option>
                        <option value="Post-Construction Clean">Post-Construction Clean</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-message">
                      Your Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required
                      placeholder="Describe your property layout, location in Colombo, preferred schedule, and cleaning needs..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0B5351] focus:ring-2 focus:ring-[#EAF6F2]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-lg shadow-[#F2A341]/20 transition-all flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-[#1C2B2A]" />
                      <span>{hasWa ? "Send via WhatsApp" : "Submit Message"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleEmailSend}
                      className="sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <Mail className="w-4 h-4 text-slate-600" />
                      <span>Send via Email</span>
                    </button>
                  </div>

                  {submitted && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3E8E5A]" />
                      <span>Your message has been initiated. Our team will respond shortly.</span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
