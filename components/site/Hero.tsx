"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { EASE_EXPO, DURATION, STAGGER, DISTANCE, BLUR_DATA_URL } from "@/lib/motion";
import MaskReveal from "@/components/site/motion/MaskReveal";
import AccentBar from "@/components/site/motion/AccentBar";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle 0.85x scroll-linked drift and darkening
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.78]);

  const visionLines = [
    "A cleaner, healthier Sri Lanka,",
    "built on institutional trust.",
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-teal text-white overflow-hidden"
    >
      {/* Hero Photo with initial 1.08 -> 1 settle and scroll-linked 0.85x parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY }}
        initial={prefersReducedMotion ? undefined : { scale: 1.08 }}
        animate={prefersReducedMotion ? undefined : { scale: 1 }}
        transition={{ duration: DURATION.heroImage, ease: EASE_EXPO }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-slide-1.jpg"
          alt="Target Environmental Services commercial and institutional cleaning team"
          fill
          priority
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      {/* Scroll-linked subtle darkening overlay */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? { opacity: 0.65 } : { opacity: overlayOpacity }}
        className="absolute inset-0 bg-[#083D3B]"
      />

      <div className="relative container-x py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl space-y-6">
          {/* Eyebrow + Red Accent Line */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              Established {SITE_CONFIG.establishedYear} &middot; {SITE_CONFIG.contact.address}
            </p>
            <AccentBar inView={false} />
          </div>

          {/* Headline lines revealed with clip-path mask wipe, 80ms apart */}
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white leading-[1.12]">
            {visionLines.map((line, i) => (
              <MaskReveal
                key={line}
                delay={STAGGER.heroLine * (i + 1)}
                className="block"
              >
                {line}
              </MaskReveal>
            ))}
          </h1>

          {/* Supporting copy */}
          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: DISTANCE.pageRise }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: DURATION.enter,
              delay: STAGGER.heroLine * 3,
              ease: EASE_EXPO,
            }}
            className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl"
          >
            550+ permanent, police-vetted personnel maintaining Bandaranaike International Airport, state hospitals, government ministries, universities, and private properties across Greater Colombo.
          </motion.p>

          {/* CTAs appear last */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: DISTANCE.pageRise }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: DURATION.enter,
              delay: STAGGER.heroLine * 4,
              ease: EASE_EXPO,
            }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <Link href="/contact#quote" className="btn-gold">
              <span>Request a quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-lg border border-white/40 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <span>Our services</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
