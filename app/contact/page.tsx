"use client";

import React, { useState } from "react";
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2, Sparkles } from "@/components/icons";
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

  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*NEW CONTACT MESSAGE - TARGET ENVIRONMENT SERVICES*
----------------------------------------
*Name:* ${formData.name || "[Not provided]"}
*Phone:* ${formData.phone || "[Not provided]"}
*Email:* ${formData.email || "[Not provided]"}
*Subject:* ${formData.subject}
*Message:* ${formData.message || "[No message content]"}
----------------------------------------
_Sent via targetenvironmentservices.lk contact form_`;

    const encoded = encodeURIComponent(msg);
    const waUrl = `https://wa.me/${cleanWaNumber}?text=${encoded}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleEmailSend = () => {
    const subject = encodeURIComponent(`Inquiry from ${formData.name || "Client"}: ${formData.subject}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${SITE_CONFIG.contact.emailRaw}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-b from-teal-50 to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/70 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Connect With Our Team</span>
          </div>
          <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto">
            Contact Target Environment Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Reach out for quotes, emergency cleanings, recurring office schedules, or general inquiries in Colombo.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details & Info (Left) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200">
                <h2 className="text-xl font-bold text-[#0F172A] font-heading mb-6">
                  Contact Information &amp; Hours
                </h2>

                <div className="space-y-6 text-sm">
                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#F59E0B] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Phone Call
                      </span>
                      <a
                        href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                        className="font-bold text-slate-900 hover:text-[#0D9488] transition-colors"
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                      <span className="text-[11px] text-slate-500 block">7:30 AM – 7:30 PM (7 Days)</span>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#22C55E] flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        WhatsApp Click-to-Chat
                      </span>
                      <a
                        href={`https://wa.me/${cleanWaNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#0D9488] hover:underline"
                      >
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </a>
                      <span className="text-[11px] text-slate-500 block">Fastest response for quotes &amp; photos</span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Email Support
                      </span>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.emailRaw}`}
                        className="font-semibold text-slate-900 hover:text-[#0D9488] transition-colors"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Headquarters &amp; Dispatch Base
                      </span>
                      <p className="font-semibold text-slate-900 leading-snug">
                        {SITE_CONFIG.contact.address}
                      </p>
                      <span className="text-[11px] text-teal-700 font-semibold mt-1 block">
                        Serving Kotahena, Colombo 1–15 &amp; Suburbs
                      </span>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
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

                {/* Social media placeholder tags */}
                <div className="mt-8 pt-6 border-t border-slate-100 text-xs text-slate-500">
                  <span className="font-bold text-slate-700 block mb-1">Social Channels:</span>
                  <div className="space-y-1">
                    <p>Facebook: <code>{SITE_CONFIG.socials.facebook}</code></p>
                    <p>Instagram: <code>{SITE_CONFIG.socials.instagram}</code></p>
                  </div>
                </div>
              </div>

              {/* Map Card */}
              <div className="bg-white rounded-3xl p-4 shadow-md border border-slate-200 overflow-hidden">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-100">
                  <iframe
                    title="Target Environment Services Location Map"
                    src="https://maps.google.com/maps?q=Kotahena,%20Colombo,%20Sri%20Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>

            {/* Direct Message Form (Right) */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] font-heading">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Fill in your details below and hit send. It immediately formats into a pre-filled WhatsApp message or sends via email.
                  </p>
                </div>

                <form onSubmit={handleWhatsAppSend} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-name">
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        placeholder="e.g. Dilshan Perera"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] focus:ring-2 focus:ring-teal-100"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-phone">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        placeholder="e.g. 077 987 6543"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] focus:ring-2 focus:ring-teal-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-email">
                        Email Address (Optional)
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        placeholder="yourname@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488]"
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
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] bg-white"
                      >
                        <option value="General Inquiry">General Cleaning Inquiry</option>
                        <option value="Commercial Office Contract">Commercial / Office Cleaning Contract</option>
                        <option value="Urgent / Same-Day Booking">Urgent / Same-Day Cleaning</option>
                        <option value="Feedback / Question">Feedback or Question</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-message">
                      Message / Property Requirements <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      required
                      placeholder="Please let us know how we can assist you with your cleaning in Colombo..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] focus:ring-2 focus:ring-teal-100"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-5 h-5 text-slate-900" />
                      <span>Send via WhatsApp (Fastest)</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleEmailSend}
                      className="sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <Mail className="w-4 h-4 text-slate-600" />
                      <span>Send Email Fallback</span>
                    </button>
                  </div>

                  {submitted && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                      <span>WhatsApp chat opened with your formatted message!</span>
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
