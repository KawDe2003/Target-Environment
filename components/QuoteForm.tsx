"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageSquare, Mail, CheckCircle2, Check } from "@/components/icons";
import { SERVICES, SITE_CONFIG, getCleanWhatsAppNumber } from "@/lib/config";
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
      colomboArea: paramArea ? `${paramArea}` : "",
      specialNotes: paramTier ? `Inquiring about ${paramTier.replace(/-/g, " ")} package.` : "",
    };
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [modalData, setModalData] = useState<QuoteModalData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const serviceMenuRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (serviceMenuRef.current && !serviceMenuRef.current.contains(e.target as Node)) {
        setServiceMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServiceMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = getCleanWhatsAppNumber();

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
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#DC2626] block mb-1">
          Quick Inquiry Desk
        </span>
        <h3 className="text-lg sm:text-2xl font-bold text-[#0B1B3D] font-heading">
          Get Your Free Cleaning Quote
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {SITE_CONFIG.contact.coverageSummary}
        </p>
      </div>

      <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Service Needed (Custom themed dropdown) */}
          <div className="relative" ref={serviceMenuRef}>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-service">
              Service Needed
            </label>
            <button
              id="quote-service"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={serviceMenuOpen}
              onClick={() => setServiceMenuOpen((prev) => !prev)}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 text-base text-left text-[#0B1B3D] bg-white hover:border-[#0F2557]/50 focus:outline-none focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors flex items-center justify-between gap-2"
            >
              <span className="truncate">{selectedService.title}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                  serviceMenuOpen ? "rotate-180 text-[#0F2557]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {serviceMenuOpen && (
                <motion.ul
                  role="listbox"
                  aria-label="Select cleaning service"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute z-30 mt-1.5 w-full max-h-64 overflow-auto rounded-xl border border-slate-200 bg-white shadow-xl py-1.5 origin-top"
                >
                  {SERVICES.map((s) => {
                    const isSelected = s.id === formData.serviceId;
                    return (
                      <li key={s.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, serviceId: s.id });
                            setServiceMenuOpen(false);
                          }}
                          className={`w-full min-h-[44px] px-4 py-2 text-left text-sm flex items-center justify-between gap-2 transition-colors duration-150 active:scale-[0.99] ${
                            isSelected
                              ? "bg-[#0F2557] text-white font-semibold"
                              : "text-[#0B1B3D] hover:bg-[#F8FAFC]"
                          }`}
                        >
                          <span>{s.title}</span>
                          {isSelected && <Check className="w-4 h-4 text-white shrink-0" />}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Location (plain text) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-area">
              Location
            </label>
            <input
              id="quote-area"
              type="text"
              placeholder="e.g. Colombo 03, Nugegoda, Dehiwala"
              value={formData.colomboArea}
              onChange={(e) => setFormData({ ...formData, colomboArea: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 bg-white transition-colors"
            />
          </div>
        </div>

        {/* Contact info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 min-h-[48px] px-6 py-3.5 rounded-lg font-bold text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-sm transition-colors duration-200 flex items-center justify-center gap-2 active:scale-98 disabled:opacity-60 group"
          >
            <MessageSquare className="w-5 h-5 text-[#4ADE80] transition-transform duration-200 group-hover:scale-105" />
            <span>{isSubmitting ? "Registering..." : hasWa ? "Send via WhatsApp" : "Submit Quote Request"}</span>
          </button>

          <button
            type="button"
            onClick={handleMailtoSubmit}
            className="sm:w-auto min-h-[48px] px-5 py-3.5 rounded-lg font-semibold text-[#0F2557] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-300 transition-colors flex items-center justify-center gap-2 text-xs active:scale-98"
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
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-[#0F2557] font-bold text-xs hover:bg-slate-50 shrink-0"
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
