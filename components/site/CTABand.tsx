import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

interface CTABandProps {
  title?: string;
  description?: string;
}

export default function CTABand({
  title = "Ready for a tailored cleaning quotation?",
  description = "Schedule a free on-site assessment anywhere in Greater Colombo. Zero advance fees, 550+ permanent police-vetted staff.",
}: CTABandProps) {
  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Target Environmental Services, I would like to request a cleaning quotation."
  )}`;

  return (
    <section className="py-16 bg-teal text-white">
      <div className="container-x flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
          <Link href="/contact#quote" className="btn-gold">
            <span>Request a quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-height-[44px] px-5 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp {SITE_CONFIG.contact.whatsappDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
