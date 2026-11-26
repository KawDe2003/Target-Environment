"use client";

import React from "react";
import Link from "next/link";

interface LogoProps {
  variant?: "default" | "light" | "footer";
  className?: string;
  showTagline?: boolean;
  compactOnMobile?: boolean;
}

export default function Logo({
  variant = "default",
  className = "",
  showTagline = false,
  compactOnMobile = false,
}: LogoProps) {
  const isLight = variant === "light" || variant === "footer";

  // Official Brand Colors from physical company signage: Brand Navy and Target Red
  const redColor = isLight ? "#EF4444" : "#DC2626";
  const blueColor = isLight ? "#93C5FD" : "#0F2557";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 sm:gap-3 group focus:outline-none select-none shrink-0 whitespace-nowrap ${className}`}
      aria-label="Target Environmental Services Company (Pvt) Ltd."
    >
      {/* Official Recreated Target Bullseye Emblem (Concentric Blue & Red Circles) */}
      <div className="relative shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 100 100"
          className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 drop-shadow-xs shrink-0"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background circle for high-contrast clarity */}
          <circle cx="50" cy="50" r="48" fill={isLight ? "rgba(255,255,255,0.06)" : "#FFFFFF"} />

          {/* Outer Brand Navy Ring */}
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke={isLight ? "#60A5FA" : "#0F2557"}
            strokeWidth="11"
            fill="none"
          />

          {/* Inner Red Ring */}
          <circle
            cx="50"
            cy="50"
            r="24"
            stroke={redColor}
            strokeWidth="9"
            fill="none"
          />

          {/* Center Red Bullseye Dot */}
          <circle
            cx="50"
            cy="50"
            r="9"
            fill={redColor}
          />
        </svg>
      </div>

      {/* Official Typography: Non-collapsing, fixed horizontal structure with clear line gap */}
      <div className="flex flex-col text-left shrink-0 whitespace-nowrap">
        <div className="flex items-center gap-1.5 sm:gap-2.5 leading-none whitespace-nowrap">
          <span
            className="font-black text-lg sm:text-xl md:text-2xl lg:text-[27px] tracking-tight font-heading whitespace-nowrap"
            style={{ color: redColor, letterSpacing: "-0.03em" }}
          >
            TARGET
          </span>
          <div className={`flex flex-col justify-center shrink-0 whitespace-nowrap border-l-2 border-slate-300/80 pl-2 sm:pl-2.5 py-0.5 space-y-0.5 sm:space-y-1 ${compactOnMobile ? "hidden md:flex" : ""}`}>
            <span
              className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[12px] font-black uppercase tracking-wider whitespace-nowrap block leading-tight"
              style={{ color: blueColor }}
            >
              ENVIRONMENTAL
            </span>
            <span
              className={`text-[7.5px] sm:text-[8.5px] md:text-[9px] lg:text-[10px] font-extrabold uppercase tracking-wider whitespace-nowrap block leading-tight ${
                isLight ? "text-slate-300" : "text-[#0F2557]/90"
              }`}
            >
              COMPANY (PVT) LTD
            </span>
          </div>
        </div>

        {showTagline && (
          <span
            className={`text-[8.5px] sm:text-[9.5px] tracking-wider uppercase font-semibold mt-1.5 whitespace-nowrap ${
              isLight ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Colombo 14 • Quick &amp; Reliable Services
          </span>
        )}
      </div>
    </Link>
  );
}
