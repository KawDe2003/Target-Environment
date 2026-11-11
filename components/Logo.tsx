"use client";

import React from "react";
import Link from "next/link";

interface LogoProps {
  variant?: "default" | "light" | "footer";
  className?: string;
  showTagline?: boolean;
}

export default function Logo({ variant = "default", className = "", showTagline = false }: LogoProps) {
  const isLight = variant === "light" || variant === "footer";

  // Official Brand Colors from physical company signage
  const redColor = isLight ? "#EF4444" : "#D9252A";
  const blueColor = isLight ? "#93C5FD" : "#1B3B8B";
  const whiteOrDark = isLight ? "#FFFFFF" : "#1C2B2A";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 sm:gap-3 group focus:outline-none select-none ${className}`}
      aria-label="Target Environmental Services Company (Pvt) Ltd."
    >
      {/* Official Recreated Target Bullseye Emblem (Concentric Blue & Red Circles) */}
      <div className="relative shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 100 100"
          className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-xs"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background circle for contrast on dark backgrounds if needed */}
          <circle cx="50" cy="50" r="48" fill={isLight ? "rgba(255,255,255,0.08)" : "#FFFFFF"} />

          {/* Outer Royal Blue Ring */}
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke={isLight ? "#60A5FA" : "#1B3B8B"}
            strokeWidth="11"
            fill="none"
          />

          {/* Inner Red Ring */}
          <circle
            cx="50"
            cy="50"
            r="23"
            stroke={redColor}
            strokeWidth="9"
            fill="none"
          />

          {/* Center Red Bullseye Dot */}
          <circle
            cx="50"
            cy="50"
            r="9.5"
            fill={redColor}
          />
        </svg>
      </div>

      {/* Official Typography from Signage: Red 'TARGET' + Blue 'ENVIRONMENTAL COMPANY' */}
      <div className="flex flex-col text-left">
        <div className="flex items-baseline gap-1.5 leading-none">
          <span
            className="font-black text-2xl sm:text-[26px] tracking-tight font-heading"
            style={{ color: redColor, transform: "scaleY(1.05)" }}
          >
            TARGET
          </span>
          <div className="flex flex-col justify-center leading-tight">
            <span
              className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider"
              style={{ color: blueColor }}
            >
              ENVIRONMENTAL
            </span>
            <span
              className={`text-[8.5px] sm:text-[9.5px] font-bold uppercase tracking-wider ${
                isLight ? "text-slate-300" : "text-[#1C2B2A]/85"
              }`}
            >
              COMPANY (PVT) LTD
            </span>
          </div>
        </div>

        {showTagline && (
          <span className="text-[9.5px] tracking-wider uppercase text-slate-400 font-medium mt-1">
            Colombo 14 • Quick &amp; Reliable Services
          </span>
        )}
      </div>
    </Link>
  );
}
