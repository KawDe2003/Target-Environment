import React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import PageHeader from "@/components/site/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${SITE_CONFIG.legalName} collects, uses, and protects your inquiry information.`}
      />

      <section className="py-16 bg-white">
        <div className="container-x max-w-3xl space-y-6 text-sm text-ink-muted leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-ink">
              1. Information We Collect
            </h2>
            <p>
              When you submit a quotation request on our website, we collect your name, phone number, email address (optional), property details, and service requirements solely to prepare your cleaning quotation and schedule an on-site assessment.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-ink">
              2. How We Use Your Information
            </h2>
            <p>
              Your contact details are used strictly by our operations and supervisory team to respond to your inquiry, coordinate site inspections, and deliver requested cleaning services. We never sell or rent your personal data to third parties.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-ink">
              3. Data Security &amp; Contact
            </h2>
            <p>
              For any privacy-related questions or to request deletion of your inquiry records, please contact our head office at{" "}
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-teal font-semibold hover:underline">
                {SITE_CONFIG.contact.email}
              </a>{" "}
              or call{" "}
              <a href={`tel:${SITE_CONFIG.contact.phoneRaw}`} className="text-teal font-semibold hover:underline">
                {SITE_CONFIG.contact.phoneDisplay}
              </a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
