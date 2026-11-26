"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, MessageSquare, Phone, Copy, Check, Printer, X, ShieldCheck } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export interface QuoteModalData {
  referenceId: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  propertyType?: string;
  size?: string;
  suburb: string;
  date?: string;
  notes?: string;
  estimatedPrice?: string;
}

interface QuoteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: QuoteModalData | null;
}

export default function QuoteConfirmationModal({
  isOpen,
  onClose,
  data,
}: QuoteConfirmationModalProps) {
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeBtn = dialogRef.current?.querySelector<HTMLElement>("button");
    closeBtn?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen || !data) return null;

  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const waMessage = `*TARGET ENVIRONMENTAL SERVICES - QUOTE CONFIRMATION*
Reference ID: ${data.referenceId}
Client: ${data.name}
Phone: ${data.phone}
Location: ${data.suburb}
Service: ${data.service}
${data.propertyType ? `Property: ${data.propertyType}` : ""}
${data.size ? `Size: ${data.size}` : ""}
${data.estimatedPrice ? `Estimated Range: ${data.estimatedPrice}` : ""}
Preferred Date: ${data.date || "Earliest Available"}

Hello Operations Desk, I have submitted this quote request on the website. Please confirm scheduling.`;

  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(waMessage)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(data.referenceId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0B1B3D]/80 backdrop-blur-sm animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      {/* Printable Sheet & Modal Body */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Quote confirmation details"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E2E8F0] overflow-hidden my-8 print:shadow-none print:border-none print:m-0 animate-scale-in"
      >
        {/* Header Ribbon */}
        <div className="bg-[#0B1B3D] text-white p-6 pr-16 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-white print:hidden"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#16A34A] flex items-center justify-center text-white shadow-md">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-200 block">
                Quote Registered with Dispatch Desk
              </span>
              <h3 className="text-xl font-black text-white font-heading">
                Cleaning Request Confirmed
              </h3>
            </div>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            Target Environmental Services Company (Pvt) Ltd • Colombo 14 Operations
          </p>
        </div>

        {/* Reference ID Pill Box */}
        <div className="p-6 space-y-6">
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Official Reference ID
              </span>
              <span className="text-lg font-black font-mono text-[#0F2557]">
                {data.referenceId}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg bg-white text-[#0F2557] hover:bg-slate-100 border border-[#E2E8F0] text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-all print:hidden"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span className="text-[#16A34A]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy ID</span>
                </>
              )}
            </button>
          </div>

          {/* Detailed Summary Table */}
          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Client Name:</span>
              <span className="font-bold text-[#0B1B3D]">{data.name}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Contact Number:</span>
              <span className="font-bold text-[#0B1B3D]">{data.phone}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Location / Suburb:</span>
              <span className="font-bold text-[#0B1B3D]">{data.suburb}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Requested Service:</span>
              <span className="font-bold text-[#0F2557]">{data.service}</span>
            </div>
            {data.propertyType && (
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Property Type:</span>
                <span className="font-semibold text-[#0B1B3D]">{data.propertyType}</span>
              </div>
            )}
            {data.size && (
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Size / Layout:</span>
                <span className="font-semibold text-[#0B1B3D]">{data.size}</span>
              </div>
            )}
            {data.estimatedPrice && (
              <div className="flex justify-between py-1.5 border-b border-slate-100 bg-[#F8FAFC] px-2 rounded-lg">
                <span className="font-bold text-[#0F2557]">Estimated Range:</span>
                <span className="font-black text-[#DC2626] text-sm">{data.estimatedPrice}</span>
              </div>
            )}
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500">Preferred Inspection Date:</span>
              <span className="font-semibold text-[#0B1B3D]">{data.date || "Earliest Available"}</span>
            </div>
          </div>

          {/* Guarantee Note */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-600 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
            <span>
              All personnel are vetted permanent staff. 24-Hour Satisfaction Re-Clean Guarantee applies.
            </span>
          </div>

          {/* Action CTAs (Hidden when printing) */}
          <div className="space-y-2.5 pt-2 print:hidden">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 btn-pressable"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Send Reference ID to WhatsApp Desk</span>
            </a>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 min-h-[42px] py-2 px-3 rounded-xl font-bold text-xs text-[#0B1B3D] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all flex items-center justify-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5 text-slate-600" />
                <span>Print / Save Quote</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 min-h-[42px] py-2 px-3 rounded-xl font-bold text-xs text-slate-600 hover:text-[#0B1B3D] hover:bg-slate-100 border border-slate-200 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
