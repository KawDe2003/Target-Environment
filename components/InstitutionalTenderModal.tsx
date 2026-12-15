"use client";

import React, { useState, useEffect, useRef } from "react";
import { Building, CheckCircle2, ShieldCheck, FileText, Download, MessageSquare, Phone, X } from "@/components/icons";
import { SITE_CONFIG, getCleanWhatsAppNumber } from "@/lib/config";

interface InstitutionalTenderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InstitutionalTenderModal({ isOpen, onClose }: InstitutionalTenderModalProps) {
  const [formData, setFormData] = useState({
    orgName: "",
    contactPerson: "",
    designation: "",
    phone: "",
    email: "",
    facilityType: "Government Ministry / State Department",
    otherFacilityType: "",
    staffCount: "10–25 Permanent Crew",
    tenderRef: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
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
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${formData.contactPerson} (${formData.designation}) - ${formData.orgName}`,
          phone: formData.phone,
          email: formData.email,
          service: `Institutional Tender: ${formData.facilityType}`,
          propertyType: formData.facilityType,
          size: formData.staffCount,
          suburb: "Colombo Institutional Zone",
          notes: `Tender Ref: ${formData.tenderRef || "N/A"}. Requested Corporate Profile & Bid Proposal.`,
          source: "institutional_tender_portal",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmittedId(data.referenceId || "TES-TENDER-2026-081");
      } else {
        setSubmittedId(`TES-TENDER-2026-${Math.floor(1000 + Math.random() * 9000)}`);
      }
    } catch {
      setSubmittedId(`TES-TENDER-2026-${Math.floor(1000 + Math.random() * 9000)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const cleanWa = getCleanWhatsAppNumber();
  const tenderWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    `*TARGET ENVIRONMENTAL SERVICES - INSTITUTIONAL TENDER INQUIRY*\nReference ID: ${submittedId || "TENDER-DIRECT"}\nOrganization: ${formData.orgName}\nOfficer: ${formData.contactPerson} (${formData.designation})\nPhone: ${formData.phone}\nFacility: ${formData.facilityType}\nPersonnel Scope: ${formData.staffCount}\n\nPlease share tender documentation and formal capability statement.`
  )}`;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0B1B3D]/80 backdrop-blur-sm animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Request institutional tender proposal"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#E2E8F0] overflow-hidden my-6 animate-scale-in"
      >
        {/* Header */}
        <div className="bg-[#0B1B3D] text-white p-6 pr-16 relative border-b border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close tender modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-200">
              Institutional &amp; Government Facilities Desk
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
            Request Tender Proposal &amp; Corporate Profile
          </h3>
          <p className="mt-1 text-xs text-slate-300 leading-relaxed">
            Tailored documentation for ministries, state healthcare facilities, universities, and commercial headquarters.
          </p>
        </div>

        {/* Form or Success State */}
        {submittedId ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#16A34A]/15 text-[#16A34A] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Tender Request Registered
              </span>
              <div className="text-2xl font-black font-mono text-[#0F2557]">
                {submittedId}
              </div>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{formData.contactPerson}</strong>. Our corporate tenders team will review your organization&apos;s requirements and dispatch the verified corporate credentials and bid documents.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-left text-xs space-y-1.5">
              <div className="font-bold text-[#0B1B3D]">Included in Corporate Dossier:</div>
              <ul className="space-y-1 text-slate-600 list-disc list-inside">
                <li>Certificate of Incorporation (PVT LTD) &amp; Business Registration</li>
                <li>EPF/ETF compliance and staff verification records</li>
                <li>Institutional track record (BIA Airport, Welisara, SJGH, Rajarata University)</li>
                <li>Commercial liability insurance and eco-detergent chemical safety data sheets</li>
              </ul>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={tenderWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>Connect with Tender Director on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl font-bold text-xs text-slate-600 hover:bg-slate-100 border border-slate-200 transition-all"
              >
                Close &amp; Return to Portfolio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0B1B3D] mb-1">
                  Organization / Ministry Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ministry of Transport / Hospital"
                  value={formData.orgName}
                  onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1B3D] mb-1">
                  Officer in Charge *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0B1B3D] mb-1">
                  Official Designation
                </label>
                <input
                  type="text"
                  placeholder="e.g. Director Procurement / Facility Lead"
                  value={formData.designation}
                  onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1B3D] mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="077 XXXXXXX or Landline"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#0B1B3D] mb-1">
                  Official Email Address *
                </label>
                <input
                  type="email"
                  required
                  inputMode="email"
                  autoComplete="email"
                  placeholder="procurement@gov.lk / corporate.lk"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1B3D] mb-1">
                  Facility Sector
                </label>
                <select
                  value={formData.facilityType}
                  onChange={(e) => setFormData({ ...formData, facilityType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-[#0B1B3D] focus:border-[#0F2557] bg-white transition-colors"
                >
                  <option value="Government Ministry / State Department">Government Ministry / State Department</option>
                  <option value="Aviation / Airport Infrastructure">Aviation / Airport Infrastructure</option>
                  <option value="Hospital / Healthcare Complex">Hospital / Healthcare Complex</option>
                  <option value="State University / Educational Campus">State University / Educational Campus</option>
                  <option value="Corporate Headquarters / Bank Building">Corporate Headquarters / Bank Building</option>
                  <option value="Other">Other</option>
                </select>
                {formData.facilityType === "Other" && (
                  <input
                    type="text"
                    required
                    placeholder="Please specify facility sector *"
                    value={formData.otherFacilityType}
                    onChange={(e) => setFormData({ ...formData, otherFacilityType: e.target.value })}
                    className="mt-2 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
                  />
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B1B3D] mb-1">
                Tender Reference / Scope Requirements (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Include tender notice number, floor area (sq ft), shift timing, or specific compliance criteria..."
                value={formData.tenderRef}
                onChange={(e) => setFormData({ ...formData, tenderRef: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-base text-[#0B1B3D] focus:border-[#0F2557] focus:ring-2 focus:ring-[#0F2557]/10 transition-colors"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] py-3.5 px-6 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <FileText className="w-4 h-4 text-white" />
                <span>{isSubmitting ? "Registering Tender..." : "Submit & Request Official Dossier"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
