"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "@/components/icons";
import { FAQS } from "@/lib/config";

interface FaqAccordionProps {
  limit?: number;
  showCategoryFilter?: boolean;
}

export default function FaqAccordion({ limit, showCategoryFilter = false }: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ "faq-1": true });
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Pricing", "Booking & Scheduling", "Eco-Friendly Products", "Service Coverage", "Guarantee"];

  const toggle = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredFaqs = FAQS.filter((faq) => {
    if (selectedCategory === "All") return true;
    return faq.category === selectedCategory;
  });

  const displayedFaqs = limit ? filteredFaqs.slice(0, limit) : filteredFaqs;

  return (
    <section className="py-16 md:py-24 bg-[#F0F4FA]/30 border-t border-[#F0F4FA] scroll-mt-20" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow) */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="fluid-h2 font-extrabold text-[#0F1E36] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#0F1E36]/80 leading-relaxed">
            Everything you need to know about our cleaning methods, eco-friendly supplies, and Colombo service coverage.
          </p>
        </div>

        {/* Optional Category Pills */}
        {showCategoryFilter && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-[#1B3B8B] text-white shadow-xs"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {displayedFaqs.map((faq) => {
            const isOpen = Boolean(openIds[faq.id]);

            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:border-[#1B3B8B]/30 transition-all duration-200 card-hover-lift"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:bg-[#F0F4FA] btn-pressable"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-sm sm:text-base text-[#0F1E36] font-heading pr-2">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen ? "bg-[#1B3B8B] text-white rotate-180 scale-105" : "bg-[#F0F4FA] text-[#1B3B8B]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-in">
                    <p>{faq.answer}</p>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-[#1B3B8B] font-semibold">
                      <span>Category: {faq.category}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-slate-600 mb-3">
            Have a question specific to your Colombo home or office?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1B3B8B] hover:underline"
          >
            <span>Speak directly with our team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
