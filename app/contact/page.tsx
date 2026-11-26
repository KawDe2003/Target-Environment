"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Phone, MessageSquare, Mail, MapPin, Clock, ArrowLeft, CheckCircle2, ShieldCheck } from "@/components/icons";
import { SITE_CONFIG, SERVICES } from "@/lib/config";
import QuoteConfirmationModal, { QuoteModalData } from "@/components/QuoteConfirmationModal";
import ServiceAreaMap from "@/components/ServiceAreaMap";

function ContactPageContent() {
  const searchParams = useSearchParams();
  const paramService = searchParams.get("service");
  const paramProperty = searchParams.get("propertyType");
  const paramBedrooms = searchParams.get("bedrooms");
  const paramEstimate = searchParams.get("estimate");
  const paramTier = searchParams.get("tier");
  const paramStandard = searchParams.get("standard");

  const [formData, setFormData] = useState(() => {
    let serviceTitle = SERVICES[0]?.title || "Residential / House Cleaning";
    if (paramService) {
      const matched = SERVICES.find(
        (s) => s.id === paramService || s.title.toLowerCase().includes(paramService.toLowerCase())
      );
      if (matched) serviceTitle = matched.title;
    }
    let propertyType = "Apartment / High-Rise Condo";
    if (paramProperty) {
      if (paramProperty.toLowerCase().includes("house")) propertyType = "Single Family House / Villa";
      else if (paramProperty.toLowerCase().includes("office")) propertyType = "Commercial Office / Workspace";
    }
    let notes = "";
    if (paramEstimate) {
      notes = `Calculated Estimate from Calculator: ${paramEstimate}${paramStandard ? ` (${paramStandard} care)` : ""}.`;
    } else if (paramTier) {
      notes = `Inquiring about ${paramTier.replace(/-/g, " ")} package.`;
    }

    return {
      name: "",
      phone: "",
      email: "",
      service: serviceTitle,
      propertyType: propertyType,
      size: paramBedrooms ? `${paramBedrooms} Bedrooms` : "2 Bedrooms",
      suburb: "Grandpass & Jethawana (Depot) (Colombo 14)",
      preferredDate: "",
      notes: notes,
      // Honeypot field for bot spam protection
      company_website: "",
    };
  });

  const [formErrors, setFormErrors] = useState<{ name?: string; phone?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalData, setModalData] = useState<QuoteModalData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);
  const hasEmail = Boolean(SITE_CONFIG.contact.emailRaw && SITE_CONFIG.contact.emailRaw.length > 3);

  // Sanitize input strings to prevent CRLF injection
  const sanitize = (val: string) => val.replace(/[\r\n\t]/g, " ").trim();

  const validate = () => {
    const errors: { name?: string; phone?: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 9) {
      errors.phone = "Please enter a valid phone or WhatsApp number (at least 9 digits).";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmission = async (sendViaWhatsApp: boolean) => {
    if (!validate()) return;
    if (formData.company_website) {
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    let refId = `TES-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: sanitize(formData.name),
          phone: sanitize(formData.phone),
          email: sanitize(formData.email),
          service: sanitize(formData.service),
          propertyType: sanitize(formData.propertyType),
          size: sanitize(formData.size),
          suburb: sanitize(formData.suburb),
          date: sanitize(formData.preferredDate),
          notes: sanitize(formData.notes),
          source: "contact_page",
        }),
      });
      const result = await res.json();
      if (result.success && result.referenceId) {
        refId = result.referenceId;
      }
    } catch {
      // Offline / fallback refId is retained
    } finally {
      setIsSubmitting(false);
      const modalPayload: QuoteModalData = {
        referenceId: refId,
        name: sanitize(formData.name),
        phone: sanitize(formData.phone),
        email: sanitize(formData.email),
        service: sanitize(formData.service),
        propertyType: sanitize(formData.propertyType),
        size: sanitize(formData.size),
        suburb: sanitize(formData.suburb),
        date: sanitize(formData.preferredDate),
        notes: sanitize(formData.notes),
      };

      setModalData(modalPayload);
      setIsModalOpen(true);
      setSubmitted(true);

      if (sendViaWhatsApp && hasWa) {
        const msg = `*CLEANING INQUIRY - TARGET ENVIRONMENTAL SERVICES*
Reference ID: ${refId}
Client: ${sanitize(formData.name)}
Phone: ${sanitize(formData.phone)}
Location: ${sanitize(formData.suburb)}
Service: ${sanitize(formData.service)}
Property: ${sanitize(formData.propertyType)} (${sanitize(formData.size)})
Date: ${sanitize(formData.preferredDate) || "Earliest Available"}
Notes: ${sanitize(formData.notes) || "None"}`;

        const encoded = encodeURIComponent(msg);
        const waUrl = `https://wa.me/${cleanWaNumber}?text=${encoded}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    handleFormSubmission(true);
  };

  const handleEmailSend = () => {
    if (!validate()) return;
    handleFormSubmission(false);
  };

  return (
    <main className="min-h-screen bg-slate-50">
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

          <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            Contact Operations &amp; Book an Inspection
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Reach out for fast quotes, on-site inspections, or ongoing facility contracts across Grandpass, Kotahena, Colombo 1–15, and Greater Colombo.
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
                  Headquarters &amp; Direct Lines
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
                          href={`https://wa.me/${cleanWaNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            if (typeof window !== "undefined") {
                              e.preventDefault();
                              window.open(`https://wa.me/${cleanWaNumber}`, "_blank", "noopener,noreferrer");
                            }
                          }}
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
                        Fax: {SITE_CONFIG.contact.fax} • Serving Colombo 1–15 &amp; Nationwide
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

              {/* Map Card */}
              <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200 overflow-hidden">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-100">
                  <iframe
                    title="Target Environmental Services Location"
                    src="https://maps.google.com/maps?q=Jethawana%20Road,%20Colombo,%20Sri%20Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed"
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

            {/* Comprehensive Booking & Quote Form (Right) */}
            <div className="lg:col-span-7 scroll-mt-24" id="quote">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 shadow-sm border border-slate-200">
                <div className="mb-6">
                  <span className="text-xs font-bold text-[#0F2557] bg-[#F8FAFC] px-3 py-1 rounded-full border border-[#0F2557]/15 inline-block mb-2">
                    Official Quotation Form
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0B1B3D] font-heading">
                    Request an Inspection &amp; Estimate
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Fill in your property specifications. We will prepare an upfront quote with no hidden charges.
                  </p>
                </div>

                <form onSubmit={handleWhatsAppSend} className="space-y-4">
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

                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-name">
                        Your Full Name <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. A. Perera / Company Name"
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
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-phone">
                        Phone / WhatsApp <span className="text-[#DC2626]">*</span>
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

                  {/* Email & Suburb */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-email">
                        Email Address (Optional)
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="yourname@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-suburb">
                        Area in Colombo <span className="text-[#DC2626]">*</span>
                      </label>
                      <select
                        id="c-suburb"
                        value={formData.suburb}
                        onChange={(e) => setFormData({ ...formData, suburb: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] bg-white transition-colors"
                      >
                        {SITE_CONFIG.serviceAreas.map((area, idx) => (
                          <option key={idx} value={`${area.name} (${area.postal})`}>
                            {area.name} ({area.postal})
                          </option>
                        ))}
                        <option value="Other Colombo Suburb">Other Western Province Suburb</option>
                      </select>
                    </div>
                  </div>

                  {/* Service Needed & Property Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-service">
                        Service Required <span className="text-[#DC2626]">*</span>
                      </label>
                      <select
                        id="c-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] bg-white transition-colors"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Annual Facility Contract">
                          Annual Facility Contract (Custom Scope)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-type">
                        Property Type
                      </label>
                      <select
                        id="c-type"
                        value={formData.propertyType}
                        onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] bg-white transition-colors"
                      >
                        <option value="Apartment / High-Rise Condo">Apartment / High-Rise Condo</option>
                        <option value="Independent House / Villa">Independent House / Villa</option>
                        <option value="Corporate Office / Commercial Floor">Corporate Office / Commercial Floor</option>
                        <option value="Hospital / Healthcare Clinic">Hospital / Healthcare Clinic</option>
                        <option value="University / Educational Campus">University / Educational Campus</option>
                        <option value="Industrial / Food Processing Facility">Industrial / Food Processing Facility</option>
                      </select>
                    </div>
                  </div>

                  {/* Size and Preferred Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-size">
                        Property Size / Layout
                      </label>
                      <select
                        id="c-size"
                        value={formData.size}
                        onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] bg-white transition-colors"
                      >
                        <option value="Studio / 1 Bedroom">Studio / 1 Bedroom</option>
                        <option value="2 Bedrooms">2 Bedrooms</option>
                        <option value="3 Bedrooms">3 Bedrooms</option>
                        <option value="4+ Bedrooms / Large House">4+ Bedrooms / Large House</option>
                        <option value="Office Under 1,500 sq ft">Office Under 1,500 sq ft</option>
                        <option value="Office 1,500 – 4,000 sq ft">Office 1,500 – 4,000 sq ft</option>
                        <option value="Commercial 4,000+ sq ft">Commercial 4,000+ sq ft</option>
                        <option value="Large Campus / Multi-Story Building">Large Campus / Multi-Story Building</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-date">
                        Preferred Cleaning Date
                      </label>
                      <input
                        id="c-date"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="c-notes">
                      Special Requirements or Access Notes (Optional)
                    </label>
                    <textarea
                      id="c-notes"
                      rows={3}
                      placeholder="Specify stubborn stains, grease accumulation, balcony requirements, after-hours commercial timing, or specific questions..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                    />
                  </div>

                  {/* Submission buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-white bg-[#22C55E] hover:bg-[#16A34A] shadow-md transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-60"
                    >
                      <MessageSquare className="w-4 h-4 text-white" />
                      <span>{isSubmitting ? "Registering Quote..." : hasWa ? "Send via WhatsApp & Get Quote ID" : "Submit Quote Request"}</span>
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleEmailSend}
                      className="sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-[#0F2557] bg-[#F8FAFC] hover:bg-[#E2EAF8] border border-[#0F2557]/20 transition-colors flex items-center justify-center gap-2 text-sm active:scale-98 disabled:opacity-60"
                    >
                      <Mail className="w-4 h-4 text-[#0F2557]" />
                      <span>Generate Quote Summary</span>
                    </button>
                  </div>

                  {submitted && (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                        <span>Quotation registered with Reference ID: <strong>{modalData?.referenceId || "Confirmed"}</strong></span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="text-[11px] font-bold text-[#0F2557] underline hover:text-[#0B1B3D]"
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

      {/* Colombo 1-15 Coverage Matrix & Dispatch Zones */}
      <ServiceAreaMap />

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
