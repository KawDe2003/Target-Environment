"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/config";

interface FaqProps {
  limit?: number;
}

export default function Faq({ limit }: FaqProps) {
  const items = limit ? FAQS.slice(0, limit) : FAQS;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-btn-${idx}`;

        return (
          <div
            key={faq.question}
            className="rounded-xl border border-slate-200 bg-white overflow-hidden"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-heading font-semibold text-sm sm:text-base text-ink hover:bg-mint/40 transition-colors cursor-pointer"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`w-4 h-4 text-teal shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 pb-4 text-sm text-ink-muted leading-relaxed border-t border-slate-100 pt-3"
              >
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
