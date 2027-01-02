"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Phone, MessageSquare, Mail, MapPin, Clock, ArrowLeft, CheckCircle2 } from "@/components/icons";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/config";
import QuoteConfirmationModal, { QuoteModalData } from "@/components/QuoteConfirmationModal";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

function ContactPageContent() {
  const searchParams = useSearchParams();
  const paramEstimate = searchParams.get("estimate");
  const paramTier = searchParams.get("tier");
  const paramStandard = searchParams.get("standard");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiry: paramEstimate
      ? `Estimate inquiry: ${paramEstimate}${paramStandard ? ` (${paramStandard} care)` : ""}.`
      : paramTier
      ? `Inquiring about ${paramTier.replace(/-/g, " ")} package.`
      : "",
    company_website: "",
  });

  const [formErrors, setFormErrors] = useState<{ name?: string; phone?: string; enquiry?: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalData, setModalData] = useState<QuoteModalData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const whatsappUrl = getWhatsAppUrl("Hello Target Environmental Services, we have a quick enquiry.");

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);
  const hasEmail = Boolean(SITE_CONFIG.contact.emailRaw && SITE_CONFIG.contact.emailRaw.length > 3);

  const sanitize = (val: string) => val.replace(/[\r\n\t]/g, " ").trim();

  const validate = () => {
    const errors: { name?: string; phone?: string; enquiry?: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 9) {
      errors.phone = "Please enter a valid mobile number (at least 9 digits).";
    }
    if (!formData.enquiry.trim() || formData.enquiry.trim().length < 3) {
      errors.enquiry = "Please enter your enquiry.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (formData.company_website) {
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    let refId = `TES-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: sanitize(formData.name),
          phone: sanitize(formData.phone),
          email: sanitize(formData.email),
          service: "General Enquiry",
          notes: sanitize(formData.enquiry),
          source: "contact_page",
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        setSubmitError(result.error || "Could not submit your enquiry. Please try WhatsApp or phone.");
        return;
      }
      if (result.referenceId) {
        refId = result.referenceId;
      }

      const modalPayload: QuoteModalData = {
        referenceId: refId,
        name: sanitize(formData.name),
        phone: sanitize(formData.phone),
        email: sanitize(formData.email),
        service: "General Enquiry",
        propertyType: "Contact Enquiry",
        size: "N/A",
        suburb: "Colombo & Greater Colombo",
        date: "Earliest Available",
        notes: sanitize(formData.enquiry),
      };

      setModalData(modalPayload);
      setIsModalOpen(true);
      setSubmitted(true);
    } catch {
      setSubmitError("Network error while submitting. Please contact us via WhatsApp or phone.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      {/* Header with Back to Home Breadcrumb */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-8 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0F2557] hover:text-[#0B1B3D] transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          <h1 className="fluid-h1 font-bold text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            Contact Our Team
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {SITE_CONFIG.contact.coverageSummary} Reach our team directly or send a quick enquiry below.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Contact Details & Headquarters Info (Left) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-[#0B1B3D] font-heading mb-6">
                  Contact Our Team
                </h2>

                <div className="space-y-6 text-sm">
                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#DC2626] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
                        Direct Landlines
                      </span>
                      {hasPhone ? (
                        <div className="flex items-center gap-1.5 flex-wrap text-base font-bold text-[#0B1B3D]">
                          <a href="tel:+94114361614" className="hover:text-[#DC2626] transition-colors underline decoration-slate-300">011 436 1614</a>
                          <span className="text-slate-400 font-normal">/</span>
                          <a href="tel:+94114361615" className="hover:text-[#DC2626] transition-colors underline decoration-slate-300">011 436 1615</a>
                        </div>
                      ) : (
                        <span className="font-semibold text-slate-600 block">
                          {SITE_CONFIG.contact.phoneDisplay}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-500 block mt-0.5">7:30 AM – 7:30 PM (7 Days a Week)</span>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#16A34A] flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
                        WhatsApp Hotline
                      </span>
                      {hasWa ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#0F2557] hover:text-[#16A34A] text-base"
                        >
                          {SITE_CONFIG.contact.whatsappDisplay}
                        </a>
                      ) : (
                        <span className="font-semibold text-slate-600 block">
                          {SITE_CONFIG.contact.whatsappDisplay}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-500 block mt-0.5">Send property photos for an instant quotation</span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
                        Official Email
                      </span>
                      {hasEmail ? (
                        <a
                          href={`mailto:${SITE_CONFIG.contact.emailRaw}`}
                          className="font-semibold text-[#0B1B3D] hover:text-[#0F2557] transition-colors"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      ) : (
                        <span className="font-semibold text-slate-600 block">
                          {SITE_CONFIG.contact.email}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-500 block mt-0.5">For corporate tenders &amp; official correspondence</span>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#DC2626] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
                        Central Depot &amp; HQ
                      </span>
                      <p className="font-semibold text-[#0B1B3D] leading-snug">
                        {SITE_CONFIG.contact.address}
                      </p>
                      <span className="text-[11px] text-[#0F2557] font-semibold mt-1 block">
                        Fax: {SITE_CONFIG.contact.fax} • {SITE_CONFIG.contact.coverageSummary}
                      </span>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
                        Service Availability
                      </span>
                      <p className="text-slate-700 font-medium leading-snug">
                        {SITE_CONFIG.contact.workingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simple Enquiry Form (Right) */}
            <div className="lg:col-span-7 scroll-mt-24" id="quote">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 shadow-sm border border-slate-200">
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0B1B3D] font-heading">
                    Send Us an Enquiry
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Leave your details below and our team will respond promptly.
                  </p>
                </div>

                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  {/* Invisible Honeypot field for bot spam detection */}
                  <div style={{ display: "none" }} aria-hidden="true">
                    <label htmlFor="company_website">Do not fill this</label>
                    <input
                      id="company_website"
                      type="text"
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.company_website}
                      onChange={(e) => setFormData({ ...formData, company_website: e.target.value })}
                    />
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-name">
                      Name <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name or company name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (formErrors.name) setFormErrors({ ...formErrors, name: undefined });
                      }}
                      className={`w-full px-4 py-2.5 rounded-xl border text-base transition-colors ${
                        formErrors.name
                          ? "border-red-500 bg-red-50/30 focus:border-red-600"
                          : "border-slate-300 focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10"
                      }`}
                    />
                    {formErrors.name && (
                      <span className="text-[11px] text-red-600 font-semibold mt-1 block">
                        {formErrors.name}
                      </span>
                    )}
                  </div>

                  {/* Email & Mobile Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-email">
                        Email
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-phone">
                        Mobile Number <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="e.g. 077 123 4567"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (formErrors.phone) setFormErrors({ ...formErrors, phone: undefined });
                        }}
                        className={`w-full px-4 py-2.5 rounded-xl border text-base transition-colors ${
                          formErrors.phone
                            ? "border-red-500 bg-red-50/30 focus:border-red-600"
                            : "border-slate-300 focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10"
                        }`}
                      />
                      {formErrors.phone && (
                        <span className="text-[11px] text-red-600 font-semibold mt-1 block">
                          {formErrors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Enquiry */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-enquiry">
                      Enquiry <span className="text-[#DC2626]">*</span>
                    </label>
                    <textarea
                      id="c-enquiry"
                      rows={4}
                      required
                      placeholder="Tell us about your cleaning requirement..."
                      value={formData.enquiry}
                      onChange={(e) => {
                        setFormData({ ...formData, enquiry: e.target.value });
                        if (formErrors.enquiry) setFormErrors({ ...formErrors, enquiry: undefined });
                      }}
                      className={`w-full px-4 py-2.5 rounded-xl border text-base transition-colors ${
                        formErrors.enquiry
                          ? "border-red-500 bg-red-50/30 focus:border-red-600"
                          : "border-slate-300 focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10"
                      }`}
                    />
                    {formErrors.enquiry && (
                      <span className="text-[11px] text-red-600 font-semibold mt-1 block">
                        {formErrors.enquiry}
                      </span>
                    )}
                  </div>

                  {submitError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-medium">
                      {submitError}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-lg font-bold text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-sm transition-colors flex items-center justify-center gap-2 active:scale-98 disabled:opacity-60"
                    >
                      <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
                    </button>
                  </div>

                  {submitted && (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-xs flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                        <span>Enquiry submitted with Reference ID: <strong>{modalData?.referenceId || "Confirmed"}</strong></span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="min-h-[36px] px-2.5 py-1 text-xs font-bold text-[#0F2557] underline hover:text-[#0B1B3D]"
                      >
                        View Summary
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation & Printable Quote Slip Modal */}
      <QuoteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={modalData}
      />
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 text-slate-500 text-sm font-semibold">
          Loading Contact &amp; Dispatch Desk...
        </div>
      }
    >
      <ContactPageContent />
    </Suspense>
  );
}
