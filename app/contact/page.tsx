import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import PageHeader from "@/components/site/PageHeader";
import QuoteForm from "@/components/site/QuoteForm";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description: `Request a free cleaning quotation or on-site inspection in Colombo. Call ${SITE_CONFIG.contact.phoneDisplay} or visit ${SITE_CONFIG.contact.address}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Target Environmental Services, I would like to request a cleaning quotation."
  )}`;

  const mapQuery = encodeURIComponent(SITE_CONFIG.contact.address);

  return (
    <main>
      <PageHeader
        eyebrow="Contact & Dispatch"
        title="Request a Free Quotation"
        description="Speak directly with our Colombo 14 operations desk or submit your facility details below for a tailored quotation."
      />

      <section className="py-16 bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Contact Card & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-mint p-6 sm:p-8 space-y-5">
              <h2 className="font-heading text-xl font-bold text-ink">
                Head Office &amp; Dispatch
              </h2>

              <ul className="space-y-4 text-sm text-ink">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-ink-muted">{SITE_CONFIG.contact.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Hotlines</p>
                    <p className="text-ink-muted">
                      <a href={`tel:${SITE_CONFIG.contact.phoneRaw}`} className="hover:text-teal font-medium">
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                      {" / "}
                      <a href={`tel:${SITE_CONFIG.contact.phoneSecondaryRaw}`} className="hover:text-teal font-medium">
                        011 436 1615
                      </a>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-leaf shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal hover:underline font-medium"
                    >
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-ink-muted hover:text-teal">
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Operating Hours</p>
                    <p className="text-ink-muted">{SITE_CONFIG.contact.workingHours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 h-64 bg-slate-100">
              <iframe
                title="Target Environmental Services Head Office Location"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Quote Form */}
          <div className="lg:col-span-7" id="quote">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="font-heading text-2xl font-bold text-ink mb-2">
                Request a Free Quotation
              </h2>
              <p className="text-sm text-ink-muted mb-6">
                Fill in your property details below. All services are custom quoted following a free on-site assessment.
              </p>

              <Suspense fallback={<div className="py-8 text-sm text-ink-muted">Loading quotation form...</div>}>
                <QuoteForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
