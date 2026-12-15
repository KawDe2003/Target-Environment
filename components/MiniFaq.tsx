"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { FAQS, MINI_FAQ_IDS } from "@/data/faqs";

export default function MiniFaq() {
  const items = FAQS.filter((item) =>
    (MINI_FAQ_IDS as readonly string[]).includes(item.id)
  );
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section className="py-10 sm:py-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <h2 className="text-lg sm:text-xl font-semibold text-[#0B1B3D]">
            Quick Answers
          </h2>
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2557] hover:text-[#DC2626] transition-colors min-h-[44px] sm:min-h-0"
          >
            <span>See all questions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
          {items.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full min-h-[44px] px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors duration-150 motion-reduce:transition-none"
                >
                  <span className="text-xs sm:text-sm font-medium text-[#0B1B3D]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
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
                    <p className="px-4 sm:px-5 pb-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
