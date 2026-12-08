"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import { DURATION } from "@/lib/motion";

interface MarqueeProps {
  children: React.ReactNode;
  fallbackGrid: React.ReactNode;
  className?: string;
}

export default function Marquee({
  children,
  fallbackGrid,
  className = "",
}: MarqueeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{fallbackGrid}</div>;
  }

  return (
    <div
      className={`group/marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <div
        className="flex w-max gap-4 group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]"
        style={{
          animation: `marquee-scroll ${DURATION.marquee}s linear infinite`,
        }}
      >
        <div className="flex shrink-0 gap-4">{children}</div>
        <div className="flex shrink-0 gap-4" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
