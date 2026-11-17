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

  const [modalData, setModalData] = useState<QuoteModalData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const ADD_ON_PRICES = {
    oven: { label: "Oven & Extractor Degreasing", price: 2500 },
    fridge: { label: "Refrigerator Deep Sanitization", price: 2000 },
    balcony: { label: "Balcony Scrub & Drain Detailing", price: 3000 },
    carpet: { label: "Carpet Hot-Extraction (1 Room)", price: 3500 },
    sofa: { label: "Upholstery Sofa Shampooing", price: 4500 },
  };

  const calculatedEstimate = useMemo(() => {
    let base = 7000;
    if (propertyType === "house") base = 9500;
    if (propertyType === "office") base = 12000;

    const roomCost = bedrooms * 1800 + bathrooms * 1500;
    const depthMultiplier = cleanType === "deep" ? 1.45 : 1.0;
    let subtotal = (base + roomCost) * depthMultiplier;

    let addOnTotal = 0;
    if (addOns.oven) addOnTotal += ADD_ON_PRICES.oven.price;
    if (addOns.fridge) addOnTotal += ADD_ON_PRICES.fridge.price;
    if (addOns.balcony) addOnTotal += ADD_ON_PRICES.balcony.price;
    if (addOns.carpet) addOnTotal += ADD_ON_PRICES.carpet.price;
    if (addOns.sofa) addOnTotal += ADD_ON_PRICES.sofa.price;

    let total = subtotal + addOnTotal;

    let discount = 0;
    if (frequency === "weekly") discount = total * 0.15;
    if (frequency === "biweekly") discount = total * 0.1;

    const finalTotal = Math.round((total - discount) / 100) * 100;
    const minEstimate = Math.round((finalTotal * 0.95) / 100) * 100;
    const maxEstimate = Math.round((finalTotal * 1.05) / 100) * 100;

    return {
      finalTotal,
      minEstimate,
      maxEstimate,
      discount,
      addOnTotal,
    };
  }, [propertyType, bedrooms, bathrooms, cleanType, frequency, addOns]);

  const toggleAddOn = (key: keyof typeof addOns) => {
    setAddOns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const handleWhatsAppSend = async () => {
    const activeAddonsList = Object.entries(addOns)
      .filter(([, active]) => active)
      .map(([k]) => ADD_ON_PRICES[k as keyof typeof ADD_ON_PRICES].label)
      .join(", ") || "None";

    const priceRangeStr = `LKR ${calculatedEstimate.minEstimate.toLocaleString()} – LKR ${calculatedEstimate.maxEstimate.toLocaleString()}`;
    let refId = `TES-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Calculator User",
          phone: "0770000000",
          service: `${cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"} (${propertyType})`,
          propertyType: propertyType.toUpperCase(),
          size: `${bedrooms} Bed, ${bathrooms} Bath`,
          suburb: "Colombo Greater Area",
          calculatedEstimate: priceRangeStr,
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

    setModalData({
      referenceId: refId,
      name: "Valued Client",
      phone: "Via WhatsApp / Phone",
      service: `${cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"} (${propertyType.toUpperCase()})`,
      propertyType: `${propertyType.toUpperCase()} (${bedrooms} BHK, ${bathrooms} Baths)`,
      size: `${frequency} cleaning schedule`,
      suburb: "Colombo Metro",
      estimatedPrice: priceRangeStr,
    });
    setIsModalOpen(true);

    if (hasWa) {
      const msg = `*CALCULATOR ESTIMATE - TARGET ENVIRONMENTAL SERVICES*
Reference ID: ${refId}
----------------------------------------
*Property:* ${propertyType.toUpperCase()}
*Bedrooms:* ${bedrooms} | *Bathrooms:* ${bathrooms}
*Clean Depth:* ${cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"}
*Frequency:* ${frequency === "weekly" ? "Weekly (15% Off)" : frequency === "biweekly" ? "Bi-Weekly (10% Off)" : "One-Time"}
*Add-ons:* ${activeAddonsList}
----------------------------------------
*Estimated Range:* ${priceRangeStr}
----------------------------------------
_Please confirm availability for my Colombo property._`;

      const encoded = encodeURIComponent(msg);
      window.open(`https://wa.me/${cleanWaNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="py-16 bg-white border-t border-slate-200 scroll-mt-20" id="pricing-calculator">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Interactive Cost Estimator</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Estimate Your Cleaning Cost
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Customize your layout and add-ons below for an estimated price in Sri Lankan Rupees.
          </p>

          {/* Estimated pricing disclaimer */}
          <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F2557] text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>Estimated pricing — final quote confirmed after property inspection</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#F8FAFC] p-6 sm:p-10 rounded-2xl border border-[#E2E8F0] shadow-sm">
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
                  <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setBedrooms(Math.max(1, bedrooms - 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#0F2557] font-black text-base flex items-center justify-center active:scale-90 transition-transform shadow-2xs"
                      aria-label="Decrease bedrooms"
                    >
                      −
                    </button>
                    <span className="text-sm font-black text-[#0F2557] min-w-[24px] text-center">{bedrooms}</span>
                    <button
                      type="button"
                      onClick={() => setBedrooms(Math.min(5, bedrooms + 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#0F2557] font-black text-base flex items-center justify-center active:scale-90 transition-transform shadow-2xs"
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
                  className="w-full accent-[#0F2557] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>1 Bed</span>
                  <span>5+ Beds</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0]">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-700">Bathrooms / Washrooms</span>
                  <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setBathrooms(Math.max(1, bathrooms - 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#0F2557] font-black text-base flex items-center justify-center active:scale-90 transition-transform shadow-2xs"
                      aria-label="Decrease bathrooms"
                    >
                      −
                    </button>
                    <span className="text-sm font-black text-[#0F2557] min-w-[24px] text-center">{bathrooms}</span>
                    <button
                      type="button"
                      onClick={() => setBathrooms(Math.min(4, bathrooms + 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#0F2557] font-black text-base flex items-center justify-center active:scale-90 transition-transform shadow-2xs"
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
                  className="w-full accent-[#0F2557] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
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
                {Object.entries(ADD_ON_PRICES).map(([key, item]) => {
                  const isChecked = addOns[key as keyof typeof addOns];
                  return (
                    <label
                      key={key}
                      onClick={() => toggleAddOn(key as keyof typeof addOns)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer select-none transition-all ${
                        isChecked
                          ? "bg-white border-[#0F2557] shadow-xs text-[#0B1B3D] font-semibold"
                          : "bg-white border-[#E2E8F0] text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3 text-xs sm:text-sm">
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                            isChecked
                              ? "bg-[#0F2557] border-[#0F2557] text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span>{item.label}</span>
                      </div>
                      <span className="text-xs font-bold text-[#0F2557]">
                        +LKR {item.price.toLocaleString()}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Summary Box */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-[#E2E8F0] shadow-md flex flex-col justify-between h-full sticky top-24">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Estimate Breakdown
                </span>
                <span className="text-[11px] font-bold text-[#0F2557] bg-[#F8FAFC] px-2.5 py-0.5 rounded-full border border-[#E2E8F0]">
                  Colombo Coverage
                </span>
              </div>

              <div className="space-y-3 py-4 text-xs text-slate-600 border-b border-slate-100">
                <div className="flex justify-between">
                  <span>Base &amp; Layout:</span>
                  <span className="font-semibold text-slate-800">
                    {propertyType.toUpperCase()} ({bedrooms}R, {bathrooms}B)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Scope Type:</span>
                  <span className="font-semibold text-slate-800">
                    {cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"}
                  </span>
                </div>
                {calculatedEstimate.addOnTotal > 0 && (
                  <div className="flex justify-between">
                    <span>Add-ons:</span>
                    <span className="font-bold text-[#0F2557]">
                      +LKR {calculatedEstimate.addOnTotal.toLocaleString()}
                    </span>
                  </div>
                )}
                {calculatedEstimate.discount > 0 && (
                  <div className="flex justify-between text-[#16A34A] font-bold">
                    <span>Frequency Discount:</span>
                    <span>-LKR {calculatedEstimate.discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Final Number */}
              <div className="py-6 text-center">
                <span className="text-xs text-slate-500 uppercase tracking-widest block font-bold mb-1">
                  Estimated Range
                </span>
                <div className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading">
                  LKR {calculatedEstimate.minEstimate.toLocaleString()} – {calculatedEstimate.maxEstimate.toLocaleString()}
                </div>
                <span className="text-[11px] text-slate-500 block mt-1">
                  Transparent upfront estimate • Final quote confirmed after inspection
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full min-h-[50px] py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 btn-pressable btn-shine active:scale-95 group"
              >
                <MessageSquare className="w-5 h-5 text-white transition-transform duration-200 group-hover:scale-110" />
                <span>{hasWa ? "Send Estimate via WhatsApp & Get ID" : "Inquire with Cleaning Team"}</span>
              </button>

              <Link
                href={`/contact?propertyType=${encodeURIComponent(propertyType)}&bedrooms=${encodeURIComponent(bedrooms)}&standard=${encodeURIComponent(cleanType)}&estimate=LKR+${calculatedEstimate.minEstimate.toLocaleString()}+-+${calculatedEstimate.maxEstimate.toLocaleString()}`}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-[#0F2557] bg-[#F8FAFC] hover:bg-[#E2EAF8] border border-[#E2E8F0] transition-all flex items-center justify-center gap-2 text-center active:scale-95"
              >
                <span>Proceed to Official Booking Form &rarr;</span>
              </Link>

              <p className="text-[11px] text-slate-400 text-center">
                Our supervisor confirms availability upon review.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Estimate Bar (shows for mobile users without scrolling down) */}
        <div className="lg:hidden mt-6 bg-[#0B1B3D] text-white p-4 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 border border-slate-700">
          <div className="text-center sm:text-left w-full sm:w-auto">
            <span className="text-[10px] text-slate-300 uppercase tracking-widest block font-bold">Estimated Cost</span>
            <span className="text-xl font-black text-white font-heading">
              LKR {calculatedEstimate.minEstimate.toLocaleString()} – {calculatedEstimate.maxEstimate.toLocaleString()}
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
