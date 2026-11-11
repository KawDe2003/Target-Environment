import React from "react";
import Link from "next/link";

interface LogoProps {
  variant?: "default" | "light" | "footer";
  className?: string;
  showTagline?: boolean;
}

export default function Logo({ variant = "default", className = "", showTagline = false }: LogoProps) {
  const isLight = variant === "light" || variant === "footer";

  return (
    <Link href="/" className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}>
      {/* Leaf + Water Droplet Vector Mark */}
      <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0D9488] via-[#0F766E] to-[#22C55E] flex items-center justify-center shadow-md shadow-teal-900/10 transition-transform duration-300 group-hover:scale-105 shrink-0">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white drop-shadow-sm"
        >
          {/* Stylized Droplet and Leaf synergy */}
          <path
            d="M12 2.5C12 2.5 5.5 10 5.5 15C5.5 18.5899 8.41015 21.5 12 21.5C15.5899 21.5 18.5 18.5899 18.5 15C18.5 10 12 2.5 12 2.5Z"
            fill="currentColor"
            fillOpacity="0.25"
          />
          <path
            d="M12 2.5C12 2.5 18 9.5 18 14.5C18 18.0899 15.3137 21 12 21C8.68629 21 6 18.0899 6 14.5C6 9.5 12 2.5 12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Eco leaf vein branching */}
          <path
            d="M12 8V18M12 11L15 13M12 14L9 16"
            stroke="#22C55E"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#22C55E] rounded-full border-2 border-white dark:border-slate-900" />
      </div>

      <div className="flex flex-col">
        <div className="flex items-baseline gap-1.5 leading-tight">
          <span
            className={`font-extrabold tracking-tight text-lg md:text-xl font-heading ${
              isLight ? "text-white" : "text-[#0F172A]"
            }`}
          >
            TARGET
          </span>
          <span
            className={`font-semibold tracking-wide text-xs md:text-sm font-heading ${
              isLight ? "text-[#22C55E]" : "text-[#0D9488]"
            }`}
          >
            ENVIRONMENT
          </span>
        </div>
        <span
          className={`text-[10px] tracking-wider uppercase font-semibold ${
            isLight ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Cleaning Services • Colombo
        </span>
        {showTagline && (
          <span className="text-[11px] text-[#0D9488] font-medium mt-0.5">
            Eco-Friendly Residential & Commercial
          </span>
        )}
      </div>
    </Link>
  );
}
