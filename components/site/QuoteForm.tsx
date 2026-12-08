"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, MessageSquare, AlertCircle } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/config";
import { QuoteLeadSchema } from "@/lib/security";
import { EASE_EXPO, DURATION } from "@/lib/motion";

const fieldClass =
  "peer w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-ink bg-white focus:outline-none focus:border-slate-300";

const underlineClass =
  "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[#0B1B3D] origin-center scale-x-0 peer-focus:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-b-lg";

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const paramService = searchParams.get("service") || "";
  const defaultService = SERVICES.some((s) => s.id === paramService)
    ? paramService
    : SERVICES[0]?.id || "commercial-cleaning";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: defaultService,
    propertyType: "Commercial Office / Facility",
    size: "",
    suburb: "Colombo",
    preferredDate: "",
    notes: "",
    website: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [referenceId, setReferenceId] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");

  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const selectedServiceTitle =
    SERVICES.find((s) => s.id === form.service)?.title || form.service;

  const whatsappUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    `Hello Target Environmental Services, I would like to request a quote.\n` +
      `Name: ${form.name || "Not provided"}\n` +
      `Phone: ${form.phone || "Not provided"}\n` +
      `Service: ${selectedServiceTitle}\n` +
      `Property Type: ${form.propertyType}\n` +
      `Size: ${form.size || "Not specified"}\n` +
      `Suburb: ${form.suburb || "Colombo"}\n` +
      `Preferred Date: ${form.preferredDate || "Flexible"}\n` +
      `Notes: ${form.notes || "None"}`
  )}`;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const parsed = QuoteLeadSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("loading");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        setStatus("error");
        setServerError(json.error || "Unable to submit your request. Please try again.");
        return;
      }

      setReferenceId(json.referenceId || "");
      setStatus("success");
    } catch {
      setStatus("error");
      setServerError("Network error. Please try again or send via WhatsApp.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-leaf/30 bg-mint p-8 text-center space-y-4">
        {/* Animated checkmark stroke */}
        <svg
          className="w-12 h-12 text-leaf mx-auto"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="21"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeOpacity="0.25"
          />
          <motion.path
            d="M14 24.5L21 31.5L34.5 17.5"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReducedMotion ? undefined : { pathLength: 0 }}
            animate={prefersReducedMotion ? undefined : { pathLength: 1 }}
            transition={{ duration: DURATION.ui, ease: EASE_EXPO }}
          />
        </svg>

        <h3 className="font-heading text-2xl font-bold text-ink">
          Quotation Request Received
        </h3>
        <p className="text-sm text-ink-muted max-w-md mx-auto">
          Thank you, <strong className="text-ink">{form.name}</strong>. Our operations supervisor will contact you on{" "}
          <strong className="text-ink">{form.phone}</strong> to confirm your free on-site assessment.
        </p>

        {referenceId && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: DURATION.ui, delay: 0.25, ease: EASE_EXPO }}
            className="inline-block px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-teal"
          >
            Reference ID: <span className="font-mono">{referenceId}</span>
          </motion.div>
        )}

        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setForm((prev) => ({ ...prev, name: "", phone: "", email: "", notes: "" }));
            }}
            className="btn-ghost text-xs"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Hidden Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-ink mb-1.5">
            Full Name <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              placeholder="e.g. Kamal Perera"
              className={fieldClass}
            />
            <span className={underlineClass} aria-hidden="true" />
          </div>
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-ink mb-1.5">
            Phone / WhatsApp <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              placeholder="e.g. 077 123 4567"
              className={fieldClass}
            />
            <span className={underlineClass} aria-hidden="true" />
          </div>
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">
            Email (Optional)
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="you@company.lk"
              className={fieldClass}
            />
            <span className={underlineClass} aria-hidden="true" />
          </div>
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-ink mb-1.5">
            Service Required
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              value={form.service}
              onChange={handleChange}
              className={fieldClass}
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            <span className={underlineClass} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="propertyType" className="block text-sm font-semibold text-ink mb-1.5">
            Property Type
          </label>
          <div className="relative">
            <select
              id="propertyType"
              name="propertyType"
              value={form.propertyType}
              onChange={handleChange}
              className={fieldClass}
            >
              <option value="Commercial Office / Facility">Commercial Office / Facility</option>
              <option value="Hospital / Healthcare">Hospital / Healthcare</option>
              <option value="Government / University">Government / University</option>
              <option value="Apartment / Residence">Apartment / Residence</option>
              <option value="Post-Construction Site">Post-Construction Site</option>
            </select>
            <span className={underlineClass} aria-hidden="true" />
          </div>
        </div>

        <div>
          <label htmlFor="size" className="block text-sm font-semibold text-ink mb-1.5">
            Approx. Size
          </label>
          <div className="relative">
            <input
              id="size"
              name="size"
              type="text"
              value={form.size}
              onChange={handleChange}
              placeholder="e.g. 5,000 sq ft / 3BR"
              className={fieldClass}
            />
            <span className={underlineClass} aria-hidden="true" />
          </div>
        </div>

        <div>
          <label htmlFor="suburb" className="block text-sm font-semibold text-ink mb-1.5">
            Suburb / Area
          </label>
          <div className="relative">
            <input
              id="suburb"
              name="suburb"
              type="text"
              value={form.suburb}
              onChange={handleChange}
              placeholder="e.g. Colombo 03"
              className={fieldClass}
            />
            <span className={underlineClass} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="preferredDate" className="block text-sm font-semibold text-ink mb-1.5">
            Preferred Inspection Date
          </label>
          <div className="relative">
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              value={form.preferredDate}
              onChange={handleChange}
              className={fieldClass}
            />
            <span className={underlineClass} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-semibold text-ink mb-1.5">
          Scope / Special Notes
        </label>
        <div className="relative">
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={form.notes}
            onChange={handleChange}
            placeholder="Tell us about your facility, shift requirements, or specific cleaning needs..."
            className={fieldClass}
          />
          <span className={underlineClass} aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-gold min-w-[210px] disabled:opacity-70"
        >
          {status === "loading" ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-label="Submitting" />
          ) : (
            <span>Submit Quote Request</span>
          )}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>Send via WhatsApp instead</span>
        </a>
      </div>
    </form>
  );
}
