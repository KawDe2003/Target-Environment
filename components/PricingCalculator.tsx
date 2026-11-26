"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { MessageSquare, Check, ArrowRight, Calculator } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import QuoteConfirmationModal, { QuoteModalData } from "@/components/QuoteConfirmationModal";

export default function PricingCalculator() {
  const [propertyType, setPropertyType] = useState<"apartment" | "house" | "office">("apartment");
  const [bedrooms, setBedrooms] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [cleanType, setCleanType] = useState<"standard" | "deep">("standard");
  const [frequency, setFrequency] = useState<"once" | "weekly" | "biweekly">("once");

  const [addOns, setAddOns] = useState({
    oven: false,
    fridge: false,
    balcony: false,
    carpet: false,
    sofa: false,
  });

  const [contactName, setContactName] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [modalData, setModalData] = useState<QuoteModalData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const ADD_ON_ITEMS = {
    oven: { label: "Oven & Extractor Degreasing", tag: "Heavy Degreasing" },
    fridge: { label: "Refrigerator Deep Sanitization", tag: "Hygiene Sanitization" },
    balcony: { label: "Balcony Scrub & Drain Detailing", tag: "Exterior Jet-Wash" },
    carpet: { label: "Carpet Hot-Extraction (1 Room)", tag: "Heated Extraction" },
    sofa: { label: "Upholstery Sofa Shampooing", tag: "Deep Shampoo" },
  };

  const activeAddonsCount = Object.values(addOns).filter(Boolean).length;

  const toggleAddOn = (key: keyof typeof addOns) => {
    setAddOns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  // Dynamic indicative market price calculation (LKR)
  const calculateIndicativeRange = () => {
    let base = 12000;
    if (propertyType === "apartment") {
      base = 11000 + bedrooms * 2800;
    } else if (propertyType === "house") {
      base = 14000 + bedrooms * 3600;
    } else if (propertyType === "office") {
      base = 18000 + bedrooms * 4200;
    }

    base += Math.max(0, bathrooms - 1) * 2200;

    if (cleanType === "deep") {
      base *= 1.35;
    }

    const addOnValues = {
      oven: 3000,
      fridge: 2500,
      balcony: 2500,
      carpet: 4500,
      sofa: 4000,
    };
    Object.entries(addOns).forEach(([k, active]) => {
      if (active && addOnValues[k as keyof typeof addOnValues]) {
        base += addOnValues[k as keyof typeof addOnValues];
      }
    });

    if (frequency === "weekly") {
      base *= 0.85;
    } else if (frequency === "biweekly") {
      base *= 0.90;
    }

    const minPrice = Math.max(9500, Math.round((base * 0.9) / 500) * 500);
    const maxPrice = Math.max(12500, Math.round((base * 1.15) / 500) * 500);

    return { minPrice, maxPrice };
  };

  const { minPrice, maxPrice } = calculateIndicativeRange();

  const handleWhatsAppSend = async () => {
    const activeAddonsList = Object.entries(addOns)
      .filter(([, active]) => active)
      .map(([k]) => ADD_ON_ITEMS[k as keyof typeof ADD_ON_ITEMS].label)
      .join(", ") || "None";

    let refId = `TES-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const hasContactDetails = contactName.trim().length >= 2 && contactPhone.trim().length >= 9;

    if (hasContactDetails) {
      try {
        const res = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: contactName.trim(),
            phone: contactPhone.trim(),
            service: `${cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"} (${propertyType})`,
            propertyType: propertyType.toUpperCase(),
            size: `${bedrooms} Bed, ${bathrooms} Bath`,
            suburb: "Colombo Greater Area",
            calculatedEstimate: `LKR ${minPrice.toLocaleString()} – ${maxPrice.toLocaleString()}`,
            notes: `Add-ons: ${activeAddonsList} | Frequency: ${frequency}`,
            source: "interactive_calculator",
          }),
        });
        const data = await res.json();
        if (data.success && data.referenceId) {
          refId = data.referenceId;
        }
      } catch {
        // offline fallback
      }
    }

    setModalData({
      referenceId: refId,
      name: contactName.trim() || "Scope Estimator User",
      phone: contactPhone.trim() || "Via WhatsApp Direct",
      service: `${cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"} (${propertyType.toUpperCase()})`,
      propertyType: `${propertyType.toUpperCase()} (${bedrooms} BHK, ${bathrooms} Baths)`,
      size: `${frequency} cleaning schedule`,
      suburb: "Colombo Metro",
      estimatedPrice: `Indicative LKR ${minPrice.toLocaleString()} – ${maxPrice.toLocaleString()}*`,
    });
    setIsModalOpen(true);

    if (hasWa) {
      const msg = `*CLEANING SCOPE & QUOTATION REQUEST - TARGET ENVIRONMENTAL SERVICES*
Reference ID: ${refId}
${contactName.trim() ? `*Client:* ${contactName.trim()}\n` : ""}${contactPhone.trim() ? `*Phone:* ${contactPhone.trim()}\n` : ""}----------------------------------------
*Property:* ${propertyType.toUpperCase()}
*Layout:* ${bedrooms} Bedrooms | ${bathrooms} Bathrooms
*Clean Depth:* ${cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"}
*Frequency:* ${frequency === "weekly" ? "Weekly Scheduled Shifts" : frequency === "biweekly" ? "Bi-Weekly Scheduled Shifts" : "One-Time Clean"}
*Add-ons:* ${activeAddonsList}
*Indicative Range:* LKR ${minPrice.toLocaleString()} – ${maxPrice.toLocaleString()}
----------------------------------------
_Please provide a tailored quotation and confirm crew availability for my Colombo property._`;

      const encoded = encodeURIComponent(msg);
      window.open(`https://wa.me/${cleanWaNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="py-10 sm:py-16 bg-white border-t border-slate-200 scroll-mt-20" id="pricing-calculator">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Interactive Scope &amp; Quotation Estimator</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Configure Scope &amp; Request a Quote
          </h2>
          <p className="mt-2 text-xs sm:text-base text-slate-600">
            Select your property type, layout, and specialty add-ons below to request a tailored quotation.
          </p>

          {/* Quotation disclaimer */}
          <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F2557] text-[11px] sm:text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>All services are custom quoted • Itemized quote confirmed upon inspection</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start bg-[#F8FAFC] p-4 sm:p-10 rounded-2xl border border-[#E2E8F0] shadow-sm">
          {/* Left: Inputs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Property Type */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                1. Property Type
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: "apartment", label: "Apartment" },
                  { id: "house", label: "House / Villa" },
                  { id: "office", label: "Office / Shop" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPropertyType(item.id as any)}
                    className={`min-h-[48px] py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all active:scale-95 ${
                      propertyType === item.id
                        ? "bg-[#0F2557] text-white shadow-xs"
                        : "bg-white text-slate-700 hover:bg-slate-100 border border-[#E2E8F0]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Layout Numbers with Thumb-Friendly Stepper Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0]">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-700">Bedrooms / Main Rooms</span>
                  <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setBedrooms(Math.max(1, bedrooms - 1))}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-white border border-slate-200 text-[#0F2557] font-black text-lg flex items-center justify-center active:scale-90 transition-transform shadow-2xs"
                      aria-label="Decrease bedrooms"
                    >
                      −
                    </button>
                    <span className="text-sm font-black text-[#0F2557] min-w-[24px] text-center">{bedrooms}</span>
                    <button
                      type="button"
                      onClick={() => setBedrooms(Math.min(5, bedrooms + 1))}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-white border border-slate-200 text-[#0F2557] font-black text-lg flex items-center justify-center active:scale-90 transition-transform shadow-2xs"
                      aria-label="Increase bedrooms"
                    >
                      +
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  aria-label="Bedrooms count"
                  className="w-full h-3 accent-[#0F2557] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-600 mt-1 font-medium">
                  <span>1 Bed</span>
                  <span>5+ Beds</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0]">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-700">Bathrooms / Washrooms</span>
                  <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setBathrooms(Math.max(1, bathrooms - 1))}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-white border border-slate-200 text-[#0F2557] font-black text-lg flex items-center justify-center active:scale-90 transition-transform shadow-2xs"
                      aria-label="Decrease bathrooms"
                    >
                      −
                    </button>
                    <span className="text-sm font-black text-[#0F2557] min-w-[24px] text-center">{bathrooms}</span>
                    <button
                      type="button"
                      onClick={() => setBathrooms(Math.min(4, bathrooms + 1))}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-white border border-slate-200 text-[#0F2557] font-black text-lg flex items-center justify-center active:scale-90 transition-transform shadow-2xs"
                      aria-label="Increase bathrooms"
                    >
                      +
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  aria-label="Bathrooms count"
                  className="w-full h-3 accent-[#0F2557] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-medium">
                  <span>1 Bath</span>
                  <span>4+ Baths</span>
                </div>
              </div>
            </div>

            {/* Clean Depth */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                2. Cleaning Depth
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCleanType("standard")}
                  className={`min-h-[56px] p-4 rounded-2xl text-left border transition-all active:scale-98 ${
                    cleanType === "standard"
                      ? "bg-white border-[#0F2557] ring-2 ring-[#0F2557]/20 shadow-xs"
                      : "bg-white/70 border-[#E2E8F0] hover:bg-white"
                  }`}
                >
                  <strong className="block text-xs sm:text-sm font-bold text-[#0B1B3D]">
                    Standard Care Clean
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Surfaces, vacuuming, mopping, washroom refresh.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCleanType("deep")}
                  className={`min-h-[56px] p-4 rounded-2xl text-left border transition-all active:scale-98 ${
                    cleanType === "deep"
                      ? "bg-white border-[#0F2557] ring-2 ring-[#0F2557]/20 shadow-xs"
                      : "bg-white/70 border-[#E2E8F0] hover:bg-white"
                  }`}
                >
                  <strong className="block text-xs sm:text-sm font-bold text-[#0B1B3D] flex items-center justify-between">
                    <span>Deep Restoration</span>
                    <span className="text-[10px] bg-[#DC2626] text-white px-2 py-0.5 rounded-full font-bold">
                      Intensive
                    </span>
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Limescale descaling, grout scrubbing &amp; vents.
                  </span>
                </button>
              </div>
            </div>

            {/* Frequency Selection */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                3. Frequency Discount
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "once", label: "One-Time", discount: "Standard" },
                  { id: "biweekly", label: "Bi-Weekly", discount: "10% OFF" },
                  { id: "weekly", label: "Weekly Upkeep", discount: "15% OFF" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFrequency(item.id as any)}
                    className={`py-2.5 px-2.5 rounded-xl text-center border transition-all ${
                      frequency === item.id
                        ? "bg-[#0F2557] text-white border-[#0F2557] shadow-xs"
                        : "bg-white text-slate-700 hover:bg-slate-100 border-[#E2E8F0]"
                    }`}
                  >
                    <span className="block text-xs font-bold">{item.label}</span>
                    <span
                      className={`text-[10px] ${
                        frequency === item.id ? "text-slate-200" : "text-[#16A34A] font-bold"
                      }`}
                    >
                      {item.discount}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons Checklist */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                4. Optional Add-On Specialties
              </label>
              <div className="space-y-2">
                {Object.entries(ADD_ON_ITEMS).map(([key, item]) => {
                  const isChecked = addOns[key as keyof typeof addOns];
                  return (
                    <button
                      key={key}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleAddOn(key as keyof typeof addOns)}
                      className={`w-full min-h-[48px] flex items-center justify-between gap-2 p-3.5 rounded-xl border cursor-pointer select-none transition-all text-left focus:outline-none focus:ring-2 focus:ring-[#0F2557] ${
                        isChecked
                          ? "bg-white border-[#0F2557] shadow-xs text-[#0B1B3D] font-semibold"
                          : "bg-white border-[#E2E8F0] text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3 text-xs sm:text-sm">
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors ${
                            isChecked
                              ? "bg-[#0F2557] border-[#0F2557] text-white"
                              : "border-slate-300 bg-white"
                          }`}
                          aria-hidden="true"
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span>{item.label}</span>
                      </div>
                      <span className="text-[11px] font-bold text-[#0F2557] bg-[#F8FAFC] px-2.5 py-0.5 rounded-full border border-slate-200 shrink-0">
                        {item.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Summary Box (Sticky cleanly inside grid now that overflow-x-clip & non-full height apply) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-4 sm:p-8 border border-[#E2E8F0] shadow-md flex flex-col justify-between lg:sticky lg:top-24">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 shrink-0">
                  Scope Summary
                </span>
                <span className="text-[11px] font-bold text-[#0F2557] bg-[#F8FAFC] px-2.5 py-1 rounded-full border border-[#E2E8F0] whitespace-nowrap shrink-0 leading-none">
                  Colombo Operations
                </span>
              </div>

              <div className="space-y-3 py-4 text-xs text-slate-600 border-b border-slate-100">
                <div className="flex justify-between">
                  <span>Base &amp; Layout:</span>
                  <span className="font-semibold text-slate-800">
                    {propertyType.toUpperCase()} ({bedrooms} Bedrooms, {bathrooms} Baths)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Scope Type:</span>
                  <span className="font-semibold text-slate-800">
                    {cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Frequency:</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <span>
                      {frequency === "weekly" ? "Weekly Scheduled Shifts" : frequency === "biweekly" ? "Bi-Weekly Scheduled Shifts" : "One-Time Clean"}
                    </span>
                    {frequency === "weekly" && (
                      <span className="bg-[#16A34A] text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                        15% OFF
                      </span>
                    )}
                    {frequency === "biweekly" && (
                      <span className="bg-[#0F2557] text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                        10% OFF
                      </span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Add-on Specialties:</span>
                  <span className="font-bold text-[#0F2557]">
                    {activeAddonsCount > 0 ? `${activeAddonsCount} Selected` : "None"}
                  </span>
                </div>
                <div className="flex justify-between text-[#16A34A] font-semibold">
                  <span>Satisfaction Promise:</span>
                  <span>Free 24h Re-Clean Guarantee</span>
                </div>
              </div>

              {/* Indicative Range & Quotation Status */}
              <div className="py-5 text-center">
                <span className="text-xs text-slate-500 uppercase tracking-widest block font-bold mb-1">
                  Indicative Price Range
                </span>
                <div className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading">
                  LKR {minPrice.toLocaleString()} – {maxPrice.toLocaleString()}*
                </div>
                <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-xs font-bold bg-[#F8FAFC] text-[#0F2557] border border-[#E2E8F0]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  <span>Custom Quote Confirmed on Free Inspection</span>
                </div>
                {frequency !== "once" ? (
                  <span className="block mt-2 text-xs font-bold text-[#16A34A]">
                    {frequency === "weekly" ? "Includes 15% recurring weekly discount" : "Includes 10% recurring bi-weekly discount"}
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500 block mt-1.5">
                    *Itemized final quotation confirmed on free on-site survey • Zero advance deposit
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  autoComplete="name"
                  placeholder="Your Name (optional)"
                  aria-label="Your Name (optional)"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-base sm:text-xs text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                />
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Phone (optional)"
                  aria-label="Phone number (optional)"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-base sm:text-xs text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full min-h-[50px] py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 btn-pressable btn-shine active:scale-95 group"
              >
                <MessageSquare className="w-5 h-5 text-white transition-transform duration-200 group-hover:scale-110" />
                <span>{hasWa ? "Send Scope via WhatsApp for Quote" : "Inquire with Cleaning Team"}</span>
              </button>

              <Link
                href={`/contact?propertyType=${encodeURIComponent(propertyType)}&bedrooms=${encodeURIComponent(bedrooms)}&standard=${encodeURIComponent(cleanType)}&estimate=${encodeURIComponent(`LKR ${minPrice.toLocaleString()} - ${maxPrice.toLocaleString()}`)}#quote`}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-[#0F2557] bg-[#F8FAFC] hover:bg-[#E2EAF8] border border-[#E2E8F0] transition-all flex items-center justify-center gap-2 text-center active:scale-95"
              >
                <span>Proceed to Official Booking Form &rarr;</span>
              </Link>

              <p className="text-[11px] text-slate-600 text-center font-medium">
                Our supervisor confirms availability and dispatch schedule.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Quick Dispatch Strip */}
        <div className="lg:hidden mt-6 bg-[#0B1B3D] text-white p-4 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 border border-slate-700">
          <div className="text-center sm:text-left w-full sm:w-auto">
            <span className="text-[10px] text-slate-300 uppercase tracking-widest block font-bold">Configured Scope</span>
            <span className="text-lg font-black text-white font-heading">
              {propertyType.toUpperCase()} ({bedrooms}R, {bathrooms}B) • Free Quote
            </span>
          </div>
          <button
            type="button"
            onClick={handleWhatsAppSend}
            className="w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md flex items-center justify-center gap-2 active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>{hasWa ? "Send via WhatsApp" : "Inquire Now"}</span>
          </button>
        </div>
      </div>

      {/* Confirmation & Printable Quote Slip Modal */}
      <QuoteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={modalData}
      />
    </section>
  );
}
