"use client";

import React, { useState } from "react";
import { ChevronDown, ArrowRight } from "@/components/icons";
import { FAQS } from "@/lib/config";

interface FaqAccordionProps {
  limit?: number;
  showCategoryFilter?: boolean;
}

export default function FaqAccordion({ limit, showCategoryFilter = false }: FaqAccordionProps) {
  // Only one answer expanded at a time
  const [openId, setOpenId] = useState<string | null>("faq-1");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showAll, setShowAll] = useState<boolean>(false);

  const categories = ["All", "Quotations & Scope", "Booking & Scheduling", "Eco-Friendly Products", "Service Coverage", "Guarantee"];

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const filteredFaqs = FAQS.filter((faq) => {
    if (selectedCategory === "All") return true;
    return faq.category === selectedCategory;
  });

  const displayedFaqs = limit && !showAll ? filteredFaqs.slice(0, limit) : filteredFaqs;

  // Schema.org FAQPage JSON-LD structured data for Google Rich Results
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: displayedFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-10 sm:py-16 md:py-24 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-20" id="faq">
      {/* FAQPage Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Got Questions?</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Everything you need to know about our cleaning methods, eco-friendly supplies, and Colombo service coverage.
          </p>
        </div>

        {/* Category Filter Chips: Horizontal Scroll on Mobile, Centered Wrap on Tablet/Desktop */}
        {showCategoryFilter && (
          <div className="flex overflow-x-auto sm:flex-wrap items-center justify-start sm:justify-center gap-2 mb-6 sm:mb-8 pb-2 sm:pb-0 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold transition-all duration-150 btn-pressable whitespace-nowrap ${
                    isActive
                      ? "bg-[#0F2557] text-white shadow-md scale-102 ring-2 ring-[#0F2557]/30"
                      : "bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0F2557] border border-[#E2E8F0] shadow-2xs"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* FAQ Accordion List: Single open, auto-height animation */}
        <div className="space-y-3.5">
          {displayedFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden shadow-2xs ${
                  isOpen ? "border-[#0F2557] shadow-md ring-1 ring-[#0F2557]/20" : "border-[#E2E8F0] hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none select-none active:bg-slate-50/80 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className={`font-bold text-sm sm:text-base pr-2 transition-colors ${isOpen ? "text-[#0F2557]" : "text-[#0B1B3D]"}`}>
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-250 ease-out ${
                      isOpen ? "bg-[#0F2557] text-white rotate-180" : "bg-[#F8FAFC] text-[#0F2557]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </button>

                {/* Animated content expansion via grid rows */}
                <div
                  className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-out ${
                      isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                    }`}
                  >
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      <p>{faq.answer}</p>
                      <div className="mt-3 flex items-center gap-2 text-[11px] text-[#0F2557] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                        <span>Category: {faq.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {limit && limit < FAQS.length && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold text-[#0F2557] hover:text-[#0B1B3D] hover:bg-white border border-transparent hover:border-slate-200 transition-all cursor-pointer"
            >
              <span>{showAll ? "Show fewer questions" : `View all ${FAQS.length} frequently asked questions`}</span>
              <ArrowRight className={`w-3.5 h-3.5 transition-transform ${showAll ? "-rotate-90" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
