"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageSquare, Mail, CheckCircle2, Check, Copy } from "@/components/icons";
import { SERVICES, SITE_CONFIG } from "@/lib/config";
import QuoteConfirmationModal, { QuoteModalData } from "@/components/QuoteConfirmationModal";

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const paramService = searchParams.get("service");
  const paramTier = searchParams.get("tier");
  const paramArea = searchParams.get("area");

  const [formData, setFormData] = useState(() => {
    let defaultService = SERVICES[0]?.id || "residential-house-cleaning";
    if (paramService && SERVICES.some((s) => s.id === paramService)) {
      defaultService = paramService;
    }
    return {
      name: "",
      phone: "",
      email: "",
      propertyType: "Apartment / High-Rise Condo",
      serviceId: defaultService,
      propertySize: "2 Bedrooms",
      preferredDate: "",
      colomboArea: paramArea ? `${paramArea}` : "Grandpass & Jethawana (Depot) (Colombo 14)",
      specialNotes: paramTier ? `Inquiring about ${paramTier.replace(/-/g, " ")} package.` : "",
    };
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [modalData, setModalData] = useState<QuoteModalData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const selectedService = SERVICES.find((s) => s.id === formData.serviceId) || SERVICES[0];

  const buildMessageString = () => {
    return `*CLEANING QUOTE REQUEST - TARGET ENVIRONMENTAL SERVICES*
----------------------------------------
*Client Name:* ${formData.name || "[Not provided]"}
*Phone Number:* ${formData.phone || "[Not provided]"}
*Email:* ${formData.email || "[Not provided]"}
*Property Type:* ${formData.propertyType}
*Service Selected:* ${selectedService.title}
*Size / Bedrooms:* ${formData.propertySize}
*Preferred Date:* ${formData.preferredDate || "Earliest Available"}
*Colombo Location:* ${formData.colomboArea}
*Special Notes:* ${formData.specialNotes || "None"}
----------------------------------------
_Sent via target-env.vercel.app online quote tool_`;
  };

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    let refId = `TES-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name || "Online Client",
          phone: formData.phone || "0770000000",
          email: formData.email,
          service: selectedService.title,
          propertyType: formData.propertyType,
          size: formData.propertySize,
          suburb: formData.colomboArea,
          date: formData.preferredDate,
          notes: formData.specialNotes,
          source: "quote_form",
        }),
      });
      const data = await res.json();
      if (data.success && data.referenceId) {
        refId = data.referenceId;
      }
    } catch {
      // offline fallback
    } finally {
      setIsSubmitting(false);
      setModalData({
        referenceId: refId,
        name: formData.name || "Valued Client",
        phone: formData.phone || "Provided on WhatsApp",
        email: formData.email,
        service: selectedService.title,
        propertyType: formData.propertyType,
        size: formData.propertySize,
        suburb: formData.colomboArea,
        date: formData.preferredDate,
        notes: formData.specialNotes,
        estimatedPrice: selectedService.startingPrice || "Custom Quotation",
      });
      setIsModalOpen(true);
      setSubmitted(true);

      if (hasWa) {
        const message = `*CLEANING QUOTE REQUEST - TARGET ENVIRONMENTAL SERVICES*
Reference ID: ${refId}
Client: ${formData.name || "[Not provided]"}
Phone: ${formData.phone || "[Not provided]"}
Service: ${selectedService.title} (${selectedService.startingPrice})
Property: ${formData.propertyType} (${formData.propertySize})
Location: ${formData.colomboArea}
Date: ${formData.preferredDate || "Earliest Available"}`;

        const encoded = encodeURIComponent(message);
        const waUrl = `https://wa.me/${cleanWaNumber}?text=${encoded}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  const handleCopySummary = () => {
    const text = buildMessageString();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleMailtoSubmit = () => {
    const message = buildMessageString();
    const subject = encodeURIComponent(`Cleaning Quote Request - ${formData.name || "Client"}`);
    const body = encodeURIComponent(message);
    const emailTarget = SITE_CONFIG.contact.emailRaw || "target@sltnet.lk";
    window.location.href = `mailto:${emailTarget}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-10 shadow-md border border-[#E2E8F0]">
      <div className="mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
          <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
          <span>Quick Inquiry Desk</span>
        </div>
        <h3 className="text-lg sm:text-2xl font-black text-[#0B1B3D] font-heading">
          Get Your Free Custom Cleaning Quote
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Complete the details below to request a tailored quote for your property in Colombo.
        </p>

        {/* Step Flow Bar */}
        <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-xs">
          <div className="p-2 rounded-xl bg-[#F8FAFC] text-[#0F2557] font-bold flex items-center justify-center gap-1.5 border border-[#E2E8F0]">
            <span className="w-5 h-5 rounded-full bg-[#0F2557] text-white flex items-center justify-center text-[10px]">1</span>
            <span>Property &amp; Service</span>
          </div>
          <div className="p-2 rounded-xl bg-[#F8FAFC] text-[#0F2557] font-bold flex items-center justify-center gap-1.5 border border-[#E2E8F0]">
            <span className="w-5 h-5 rounded-full bg-[#0F2557] text-white flex items-center justify-center text-[10px]">2</span>
            <span>Location &amp; Date</span>
          </div>
          <div className="p-2 rounded-xl bg-[#F8FAFC] text-[#0F2557] font-bold flex items-center justify-center gap-1.5 border border-[#E2E8F0]">
            <span className="w-5 h-5 rounded-full bg-[#0F2557] text-white flex items-center justify-center text-[10px]">3</span>
            <span>Confirm &amp; Send</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Service Needed */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-service">
              1. Cleaning Service Needed
            </label>
            <select
              id="quote-service"
              value={formData.serviceId}
              onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 bg-white transition-colors"
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-prop">
              2. Property Type
            </label>
            <select
              id="quote-prop"
              value={formData.propertyType}
              onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 bg-white transition-colors"
            >
              <option value="Apartment / High-Rise Condo">Apartment / High-Rise Condo</option>
              <option value="Independent House / Villa">Independent House / Villa</option>
              <option value="Corporate Office">Corporate Office Suite</option>
              <option value="Retail / Commercial Space">Retail / Commercial Space</option>
              <option value="Hospital / Healthcare Facility">Hospital / Healthcare Facility</option>
              <option value="University / School Campus">University / School Campus</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* Approximate Size */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-size">
              Size / Layout
            </label>
            <select
              id="quote-size"
              value={formData.propertySize}
              onChange={(e) => setFormData({ ...formData, propertySize: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 bg-white transition-colors"
            >
              <option value="Studio / 1 Bedroom">Studio / 1 Bedroom</option>
              <option value="2 Bedrooms">2 Bedrooms</option>
              <option value="3 Bedrooms">3 Bedrooms</option>
              <option value="4+ Bedrooms / Large House">4+ Bedrooms / Large House</option>
              <option value="Under 1,500 sq ft Office">Office Under 1,500 sq ft</option>
              <option value="1,500 - 4,000 sq ft Office">Office 1,500 – 4,000 sq ft</option>
              <option value="4,000+ sq ft Commercial">Commercial 4,000+ sq ft</option>
              <option value="Large Campus / Facility">Large Campus / Complex</option>
            </select>
          </div>

          {/* Preferred Date */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-date">
              Preferred Date
            </label>
            <input
              id="quote-date"
              type="date"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
            />
          </div>

          {/* Suburb Area in Colombo */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-area">
              Area / Suburb
            </label>
            <select
              id="quote-area"
              value={formData.colomboArea}
              onChange={(e) => setFormData({ ...formData, colomboArea: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 bg-white transition-colors"
            >
              {SITE_CONFIG.serviceAreas.map((area, idx) => (
                <option key={idx} value={`${area.name} (${area.postal})`}>
                  {area.name} ({area.postal})
                </option>
              ))}
              <option value="Other Colombo Suburb">Other Suburb</option>
            </select>
          </div>
        </div>

        {/* Contact info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-name">
              Your Full Name <span className="text-[#DC2626]">*</span>
            </label>
            <input
              id="quote-name"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g. A. Perera"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
            />
          </div>

          {/* Contact Phone / WhatsApp */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-phone">
              Phone / WhatsApp Number <span className="text-[#DC2626]">*</span>
            </label>
            <input
              id="quote-phone"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. 077 123 4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
            />
          </div>
        </div>

        {/* Special Notes */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-notes">
            Specific Cleaning Notes / Requests (Optional)
          </label>
          <textarea
            id="quote-notes"
            rows={2}
            placeholder="Tell us about special requirements, stain removal, high-traffic areas, or timing preferences..."
            value={formData.specialNotes}
            onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
          />
        </div>

        {/* Live Estimation Preview Strip */}
        <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <span className="text-[#0F2557] font-bold block text-sm">
              Quotation: {selectedService.startingPrice}
            </span>
            <span className="text-slate-600 text-[11px] block">
              Estimated duration: {selectedService.turnaroundTime} • All detergents &amp; equipment provided
            </span>
          </div>
          <span className="shrink-0 px-3 py-1 rounded-full bg-white text-[#0F2557] font-bold text-[11px] border border-[#E2E8F0]">
            No Advance Deposit Required
          </span>
        </div>

        {/* Action Buttons: Red and WhatsApp Green */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="flex-1 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 btn-pressable active:scale-95 group"
          >
            <MessageSquare className="w-5 h-5 text-white transition-transform duration-200 group-hover:scale-110" />
            <span>{hasWa ? "Send Quote via WhatsApp (Instant)" : "Submit Quote Request"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="sm:w-auto min-h-[48px] px-4 py-3.5 rounded-xl font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 text-xs active:scale-95"
            title="Copy formatted quote text"
          >
            {copied ? <Check className="w-4 h-4 text-[#16A34A]" /> : <Copy className="w-4 h-4 text-slate-600" />}
            <span>{copied ? "Copied!" : "Copy Details"}</span>
          </button>

          <button
            type="button"
            onClick={handleMailtoSubmit}
            className="sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-[#0F2557] bg-[#F8FAFC] hover:bg-[#E2EAF8] border border-[#E2E8F0] transition-colors flex items-center justify-center gap-2 text-xs active:scale-95"
          >
            <Mail className="w-4 h-4 text-[#0F2557]" />
            <span>Email</span>
          </button>
        </div>

        {submitted && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-xs flex items-center justify-between gap-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
              <div>
                <strong className="block font-bold">Quote Request Registered!</strong>
                <span className="text-slate-600">Reference ID: <strong>{modalData?.referenceId || "Confirmed"}</strong></span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[#0F2557] font-bold text-xs hover:bg-slate-50"
            >
              View / Print Slip
            </button>
          </div>
        )}
      </form>

      {/* Confirmation & Printable Quote Slip Modal */}
      <QuoteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={modalData}
      />
    </div>
  );
}
