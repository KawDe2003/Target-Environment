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
      className="fixed bottom-20 md:bottom-6 left-4 sm:left-6 z-30 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#0D9488] text-white shadow-lg backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
      aria-label="Scroll back to top"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}
