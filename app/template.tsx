"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_EXPO, DURATION, DISTANCE } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: DISTANCE.pageRise }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION.page, ease: EASE_EXPO }}
    >
      {children}
    </motion.div>
  );
}
