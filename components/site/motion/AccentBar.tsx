"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_EXPO, DURATION, VIEWPORT } from "@/lib/motion";

interface AccentBarProps {
  className?: string;
  inView?: boolean;
}

export default function AccentBar({ className = "", inView = true }: AccentBarProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`w-10 h-0.5 bg-[#DC2626] ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={inView ? undefined : { scaleX: 1 }}
      whileInView={inView ? { scaleX: 1 } : undefined}
      viewport={inView ? VIEWPORT : undefined}
      transition={{ duration: DURATION.enter, ease: EASE_EXPO }}
      style={{ transformOrigin: "left" }}
      className={`w-10 h-0.5 bg-[#DC2626] ${className}`}
    />
  );
}
