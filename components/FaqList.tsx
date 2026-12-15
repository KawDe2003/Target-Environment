"use client";

import React, { useState } from "react";
import { ChevronDown, MessageSquare, Phone } from "lucide-react";
import { FAQS, FAQ_CATEGORIES, type FaqCategory } from "@/data/faqs";
import { SITE_INFO, getWhatsAppUrl, getTelUrl } from "@/lib/siteConfig";

export default function FaqList() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | FaqCategory>("All");
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const filteredFaqs =
    selectedCategory === "All"
      ? FAQS
      : FAQS.filter((item) => item.category === selectedCategory);

  const handleCategoryChange = (category: "All" | FaqCategory) => {
    setSelectedCategory(category);
    const first =
      category === "All"
        ? FAQS[0]
        : FAQS.find((item) => item.category === category);
    setOpenId(first?.id ?? null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Horizontally scrollable category chips (44px+ tap targets) */}
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar"
      >
        {FAQ_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(category)}
              className={`shrink-0 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors duration-150 motion-reduce:transition-none ${
                active
                  ? "bg-[#0F2557] text-white border-[#0F2557]"
                  : "bg-white text-slate-700 border-slate-200 hover:border-[#0F2557]/40 hover:text-[#0F2557]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Single-open Accordion List */}
      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="bg-white">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full min-h-[44px] px-4 sm:px-6 py-4 text-left flex items-start justify-between gap-4 hover:bg-slate-50/80 transition-colors duration-150 motion-reduce:transition-none"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500 block">
                    {faq.category}
                  </span>
                  <h2 className="text-sm sm:text-base font-medium text-[#0B1B3D] leading-snug">
                    {faq.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 mt-1 transition-transform duration-200 motion-reduce:transition-none ${
                    isOpen ? "rotate-180 text-[#0F2557]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                className={`grid transition-all duration-200 ease-out motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-4 sm:px-6 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA: Still have a question? */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[#0B1B3D]">
            Still have a question?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Our team is ready to help on WhatsApp or by phone.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={getWhatsAppUrl("Hello Target Environmental Services, we have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp ({SITE_INFO.whatsapp.display})</span>
          </a>
          <a
            href={getTelUrl()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2557] hover:bg-[#0B1B3D] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {SITE_INFO.phones[0].display}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
