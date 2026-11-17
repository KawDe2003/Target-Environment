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
      className="fixed bottom-22 md:bottom-8 left-4 sm:left-8 z-30 p-3 rounded-full bg-[#0B1B3D]/90 hover:bg-[#0F2557] text-white shadow-xl backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 active:scale-90 focus:outline-none focus:ring-2 focus:ring-[#0F2557] animate-scale-in"
      aria-label="Scroll back to top"
    >
      <ChevronUp className="w-5 h-5 stroke-[2.5]" />
    </button>
  );
}
