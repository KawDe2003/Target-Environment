"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_EXPO, DURATION, DISTANCE, VIEWPORT } from "@/lib/motion";

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  inView?: boolean;
}

export default function MaskReveal({
  children,
  className = "",
  delay = 0,
  inView = false,
}: MaskRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial = { opacity: 0, y: DISTANCE.rise, clipPath: "inset(100% 0% 0% 0%)" };
  const target = { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" };

  return (
    <motion.div
      initial={initial}
      animate={inView ? undefined : target}
      whileInView={inView ? target : undefined}
      viewport={inView ? VIEWPORT : undefined}
      transition={{ duration: DURATION.enter, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
