"use client";

import React, { useState, useMemo } from "react";
import { Sparkles, MessageSquare, Check, ArrowRight, Calculator } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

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

  const ADD_ON_PRICES = {
    oven: { label: "Oven & Extractor Degreasing", price: 2500 },
    fridge: { label: "Refrigerator Deep Sanitization", price: 2000 },
    balcony: { label: "Balcony Scrub & Drain Detailing", price: 3000 },
    carpet: { label: "Carpet Hot-Extraction (1 Room)", price: 3500 },
    sofa: { label: "Upholstery Sofa Shampooing", price: 4500 },
  };

  const calculatedEstimate = useMemo(() => {
    // Base pricing formula in LKR
    let base = 7000;
    if (propertyType === "house") base = 9500;
    if (propertyType === "office") base = 12000;

    // Room scale
    const roomCost = bedrooms * 1800 + bathrooms * 1500;

    // Clean depth
    const depthMultiplier = cleanType === "deep" ? 1.45 : 1.0;

    let subtotal = (base + roomCost) * depthMultiplier;

    // Add-ons
    let addOnTotal = 0;
    if (addOns.oven) addOnTotal += ADD_ON_PRICES.oven.price;
    if (addOns.fridge) addOnTotal += ADD_ON_PRICES.fridge.price;
    if (addOns.balcony) addOnTotal += ADD_ON_PRICES.balcony.price;
    if (addOns.carpet) addOnTotal += ADD_ON_PRICES.carpet.price;
    if (addOns.sofa) addOnTotal += ADD_ON_PRICES.sofa.price;

    let total = subtotal + addOnTotal;

    // Frequency discounts
    let discount = 0;
    if (frequency === "weekly") discount = total * 0.15; // 15% off
    if (frequency === "biweekly") discount = total * 0.1; // 10% off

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

  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");

  const handleWhatsAppSend = () => {
    const activeAddonsList = Object.entries(addOns)
      .filter(([, active]) => active)
      .map(([k]) => ADD_ON_PRICES[k as keyof typeof ADD_ON_PRICES].label)
      .join(", ") || "None";

    const msg = `*CALCULATOR ESTIMATE - TARGET ENVIRONMENT SERVICES*
----------------------------------------
*Property:* ${propertyType.toUpperCase()}
*Bedrooms:* ${bedrooms} | *Bathrooms:* ${bathrooms}
*Clean Depth:* ${cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"}
*Frequency:* ${frequency === "weekly" ? "Weekly (15% Off)" : frequency === "biweekly" ? "Bi-Weekly (10% Off)" : "One-Time"}
*Add-ons:* ${activeAddonsList}
----------------------------------------
*Estimated Range:* LKR ${calculatedEstimate.minEstimate.toLocaleString()} - LKR ${calculatedEstimate.maxEstimate.toLocaleString()}
----------------------------------------
_Please confirm availability for my Colombo property._`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${cleanWaNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="py-16 bg-white border-t border-slate-200" id="pricing-calculator">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Interactive Tool</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
            Estimate Your Cleaning Cost
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Customize your layout and add-ons below for an instant, realistic price estimate in Sri Lankan Rupees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-lg">
          {/* Left: Inputs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Property Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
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
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      propertyType === item.id
                        ? "bg-[#0D9488] text-white shadow-xs"
                        : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bedrooms & Bathrooms Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-700">Bedrooms / Main Rooms</span>
                  <span className="text-base font-extrabold text-[#0D9488]">{bedrooms}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  aria-label="Bedrooms count"
                  className="w-full accent-[#0D9488] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>1 Bed</span>
                  <span>5+ Beds</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-700">Bathrooms / Washrooms</span>
                  <span className="text-base font-extrabold text-[#0D9488]">{bathrooms}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  aria-label="Bathrooms count"
                  className="w-full accent-[#0D9488] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>1 Bath</span>
                  <span>4+ Baths</span>
                </div>
              </div>
            </div>

            {/* Clean Depth */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                2. Cleaning Depth
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCleanType("standard")}
                  className={`p-3.5 rounded-2xl text-left border transition-all ${
                    cleanType === "standard"
                      ? "bg-white border-[#0D9488] ring-2 ring-teal-100 shadow-xs"
                      : "bg-white/70 border-slate-200 hover:bg-white"
                  }`}
                >
                  <strong className="block text-xs sm:text-sm font-bold text-slate-900">
                    Standard Care Clean
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Surfaces, vacuuming, mopping, bathroom &amp; kitchen refresh.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCleanType("deep")}
                  className={`p-3.5 rounded-2xl text-left border transition-all ${
                    cleanType === "deep"
                      ? "bg-white border-[#0D9488] ring-2 ring-teal-100 shadow-xs"
                      : "bg-white/70 border-slate-200 hover:bg-white"
                  }`}
                >
                  <strong className="block text-xs sm:text-sm font-bold text-slate-900 flex items-center justify-between">
                    <span>Deep Restoration</span>
                    <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold">
                      Popular
                    </span>
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Limescale removal, inside closets, tracks, grout descaling.
                  </span>
                </button>
              </div>
            </div>

            {/* Frequency Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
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
                    className={`py-2 px-2.5 rounded-xl text-center border transition-all ${
                      frequency === item.id
                        ? "bg-[#0D9488] text-white border-[#0D9488]"
                        : "bg-white text-slate-700 hover:bg-slate-100 border-slate-200"
                    }`}
                  >
                    <span className="block text-xs font-bold">{item.label}</span>
                    <span
                      className={`text-[10px] ${
                        frequency === item.id ? "text-teal-100" : "text-[#22C55E] font-semibold"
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
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                4. Optional Add-On Specialties
              </label>
              <div className="space-y-2">
                {Object.entries(ADD_ON_PRICES).map(([key, item]) => {
                  const isChecked = addOns[key as keyof typeof addOns];
                  return (
                    <label
                      key={key}
                      onClick={() => toggleAddOn(key as keyof typeof addOns)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition-all ${
                        isChecked
                          ? "bg-teal-50/70 border-teal-300 text-teal-950 font-semibold"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            isChecked
                              ? "bg-[#0D9488] border-[#0D9488] text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{item.label}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-600">
                        +LKR {item.price.toLocaleString()}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Summary Box */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-md flex flex-col justify-between h-full sticky top-24">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Estimate Breakdown
                </span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Colombo 1–15 Rates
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
                    <span className="font-semibold text-teal-800">
                      +LKR {calculatedEstimate.addOnTotal.toLocaleString()}
                    </span>
                  </div>
                )}
                {calculatedEstimate.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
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
                <div className="text-2xl sm:text-3xl font-black text-[#0F172A] font-heading">
                  LKR {calculatedEstimate.minEstimate.toLocaleString()} – {calculatedEstimate.maxEstimate.toLocaleString()}
                </div>
                <span className="text-[11px] text-slate-400 block mt-1">
                  Fixed quotes verified on WhatsApp • No advance deposit
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full min-h-[48px] py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-slate-900" />
                <span>Send Estimate via WhatsApp</span>
              </button>
              <p className="text-[11px] text-slate-400 text-center">
                Our supervisor confirms availability within 15 minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
