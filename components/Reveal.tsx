"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASINGS, DURATIONS } from "@/lib/animations";

export type RevealVariant = "fade-up" | "fade-in" | "scale-up" | "blur-up";

export interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  delay?: number;
  duration?: number;
  className?: string;
  as?: React.ElementType;
  variant?: RevealVariant;
  once?: boolean;
}

export interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  as?: React.ElementType;
  once?: boolean;
}

export default function Reveal({
  children,
  delayMs,
  delay,
  duration = DURATIONS.standard,
  className = "",
  as: Component = "div",
  variant = "fade-up",
  once = true,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  // Support both delayMs (legacy ms) and delay (seconds)
  const resolvedDelay = delay !== undefined ? delay : delayMs ? delayMs / 1000 : 0;

  if (prefersReducedMotion) {
    const Fallback = Component as any;
    return <Fallback className={className}>{children}</Fallback>;
  }

  const variantsMap: Record<RevealVariant, Variants> = {
    "fade-up": {
      hidden: { opacity: 0, y: 16 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration,
          delay: resolvedDelay,
          ease: EASINGS.easeOutCubic,
        },
      },
    },
    "blur-up": {
      hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration,
          delay: resolvedDelay,
          ease: EASINGS.easeOutCubic,
        },
      },
    },
    "fade-in": {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          duration,
          delay: resolvedDelay,
          ease: EASINGS.easeOutCubic,
        },
      },
    },
    "scale-up": {
      hidden: { opacity: 0, scale: 0.94 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          duration,
          delay: resolvedDelay,
          ease: EASINGS.easeOutCubic,
        },
      },
    },
  };

  const MotionComponent = motion.create(Component);

  return (
    <MotionComponent
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-40px" }}
      variants={variantsMap[variant]}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}

export function RevealGroup({
  children,
  className = "",
  stagger = 0.08,
  delayChildren = 0.05,
  as: Component = "div",
  once = true,
}: RevealGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const Fallback = Component as any;
    return <Fallback className={className}>{children}</Fallback>;
  }

  const groupVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  const MotionComponent = motion.create(Component);

  return (
    <MotionComponent
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-40px" }}
      variants={groupVariants}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}

export function RevealItem({
  children,
  className = "",
  variant = "fade-up",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
}) {
  const itemVariants: Record<RevealVariant, Variants> = {
    "fade-up": {
      hidden: { opacity: 0, y: 16 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: DURATIONS.standard,
          ease: EASINGS.easeOutCubic,
        },
      },
    },
    "blur-up": {
      hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration: DURATIONS.standard,
          ease: EASINGS.easeOutCubic,
        },
      },
    },
    "fade-in": {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          duration: DURATIONS.standard,
          ease: EASINGS.easeOutCubic,
        },
      },
    },
    "scale-up": {
      hidden: { opacity: 0, scale: 0.94 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: DURATIONS.standard,
          ease: EASINGS.easeOutCubic,
        },
      },
    },
  };

  return (
    <motion.div variants={itemVariants[variant]} className={className}>
      {children}
    </motion.div>
  );
}
