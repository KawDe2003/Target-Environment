"use client";

import React, { useState, useEffect } from "react";
import { ChevronUp } from "@/components/icons";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+76px)] right-5 md:bottom-22 md:right-7 z-30 w-11 h-11 flex items-center justify-center rounded-full bg-[#0B1B3D]/90 hover:bg-[#0F2557] text-white shadow-xl backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-90 focus:outline-none focus:ring-2 focus:ring-[#0F2557] animate-scale-in border border-slate-700/60"
      aria-label="Scroll back to top"
    >
      <ChevronUp className="w-4 sm:w-5 h-4 sm:h-5 stroke-[2.5]" />
    </button>
  );
}
