"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageSquare, Mail, Send, CheckCircle2, Sparkles, AlertCircle } from "@/components/icons";
import { SITE_CONFIG, SERVICES, PRICING_TIERS } from "@/lib/config";

interface QuoteFormProps {
  initialServiceId?: string;
  initialTierId?: string;
}

export default function QuoteForm({ initialServiceId, initialTierId }: QuoteFormProps) {
  const searchParams = useSearchParams();
  const paramService = searchParams?.get("service");
  const paramTier = searchParams?.get("tier");

  const [formData, setFormData] = useState(() => {
    let defaultService = initialServiceId || SERVICES[0].id;
    if (paramService && SERVICES.some((s) => s.id === paramService)) {
      defaultService = paramService;
    } else if (paramTier === "deep-sanitization") {
      defaultService = "deep-cleaning";
    } else if (paramTier === "standard-care") {
      defaultService = "residential-house-cleaning";
    }

    return {
      name: "",
      phone: "",
      propertyType: "Apartment / Condo",
      serviceId: defaultService,
      propertySize: "2 Bedrooms (2 BHK)",
      preferredDate: "",
      colomboArea: "Kotahena (Colombo 13)",
      specialNotes: paramTier ? `Inquiring about ${paramTier.replace(/-/g, " ")} package.` : "",
    };
  });

  const [submitted, setSubmitted] = useState(false);

  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");

  const selectedService = SERVICES.find((s) => s.id === formData.serviceId) || SERVICES[0];

  const buildMessageString = () => {
    return `*CLEANING QUOTE REQUEST - TARGET ENVIRONMENT SERVICES*
----------------------------------------
*Client Name:* ${formData.name || "[Not provided]"}
*Phone Number:* ${formData.phone || "[Not provided]"}
*Property Type:* ${formData.propertyType}
*Service Selected:* ${selectedService.title}
*Size / Bedrooms:* ${formData.propertySize}
*Preferred Date:* ${formData.preferredDate || "Earliest Available"}
*Colombo Location:* ${formData.colomboArea}
*Special Notes:* ${formData.specialNotes || "None"}
----------------------------------------
_Sent via targetenvironmentservices.lk online quote generator_`;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildMessageString();
    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${cleanWaNumber}?text=${encoded}`;
    
    // Open WhatsApp
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleMailtoSubmit = () => {
    const message = buildMessageString();
    const subject = encodeURIComponent(`Cleaning Quote Request - ${formData.name || "Client"}`);
    const body = encodeURIComponent(message);
    const mailtoUrl = `mailto:${SITE_CONFIG.contact.emailRaw}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
          <span>Instant Quote Generator</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] font-heading">
          Get Your Free Custom Cleaning Quote
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Complete the details below to generate a pre-formatted request directly to our Colombo operations team via WhatsApp or Email.
        </p>
      </div>

      <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-name">
              Your Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="quote-name"
              type="text"
              required
              placeholder="e.g. Priyantha Fernando"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] focus:ring-2 focus:ring-teal-100 transition-colors"
            />
          </div>

          {/* Contact Phone / WhatsApp */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-phone">
              Phone / WhatsApp Number <span className="text-rose-500">*</span>
            </label>
            <input
              id="quote-phone"
              type="tel"
              required
              placeholder="e.g. 077 123 4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] focus:ring-2 focus:ring-teal-100 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Property Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-prop">
              Property Type
            </label>
            <select
              id="quote-prop"
              value={formData.propertyType}
              onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] bg-white transition-colors"
            >
              <option value="Apartment / Condo">Apartment / High-Rise Condo</option>
              <option value="Single Family House">Independent House / Villa</option>
              <option value="Corporate Office">Corporate Office / Commercial Floor</option>
              <option value="Retail / Showroom">Retail Store / Showroom / Clinic</option>
              <option value="Post-Construction Site">Newly Renovated / Construction Site</option>
            </select>
          </div>

          {/* Service Required */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-service">
              Service Required
            </label>
            <select
              id="quote-service"
              value={formData.serviceId}
              onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] bg-white transition-colors"
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title} ({s.startingPrice})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* Property Size */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-size">
              Size / Layout
            </label>
            <select
              id="quote-size"
              value={formData.propertySize}
              onChange={(e) => setFormData({ ...formData, propertySize: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] bg-white transition-colors"
            >
              <option value="1 Bedroom (Studio / 1 BHK)">Studio / 1 Bedroom</option>
              <option value="2 Bedrooms (2 BHK)">2 Bedrooms (2 BHK)</option>
              <option value="3 Bedrooms (3 BHK)">3 Bedrooms (3 BHK)</option>
              <option value="4+ Bedrooms / Multi-Storey">4+ Bedrooms / Multi-Story</option>
              <option value="Commercial < 1,500 sqft">Office / Shop &lt; 1,500 sqft</option>
              <option value="Commercial > 1,500 sqft">Office / Shop &gt; 1,500 sqft</option>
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
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] transition-colors"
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
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] bg-white transition-colors"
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

        {/* Special Notes */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="quote-notes">
            Specific Requests / Stains / Move-In Details (Optional)
          </label>
          <textarea
            id="quote-notes"
            rows={3}
            placeholder="Tell us about specific stains, balcony cleaning, pet hair, or access instructions..."
            value={formData.specialNotes}
            onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0D9488] focus:ring-2 focus:ring-teal-100 transition-colors"
          />
        </div>

        {/* Live Estimation Preview */}
        <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200/60 flex items-center justify-between text-xs">
          <div>
            <span className="text-teal-900 font-bold block">
              Estimated Starting Base: {selectedService.startingPrice}
            </span>
            <span className="text-teal-700 text-[11px]">
              Includes equipment, eco-safe solutions &amp; 100% satisfaction re-clean guarantee.
            </span>
          </div>
          <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-teal-100 text-teal-800 font-bold text-[11px]">
            No Advance Deposit
          </span>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="flex-1 min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-lg shadow-amber-500/20 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5 text-slate-900" />
            <span>Send Quote via WhatsApp (Fastest)</span>
          </button>

          <button
            type="button"
            onClick={handleMailtoSubmit}
            className="sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <Mail className="w-4 h-4 text-slate-600" />
            <span>Send via Email Fallback</span>
          </button>
        </div>

        {submitted && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
            <span>WhatsApp chat initiated! Our team will respond with your formal confirmation shortly.</span>
          </div>
        )}
      </form>
    </div>
  );
}
