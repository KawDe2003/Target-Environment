import { Resend } from "resend";

export interface SanitizedLead {
  referenceId: string;
  receivedAt: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  size: string;
  suburb: string;
  preferredDate: string;
  notes: string;
}

export async function deliverLead(lead: SanitizedLead): Promise<{ delivered: boolean; channel: "resend" | "log" }> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEAD_TO_EMAIL || "info@targetenv.lk";

  if (!apiKey) {
    console.info("[LEAD_DELIVERY:LOG]", JSON.stringify(lead));
    return { delivered: true, channel: "log" };
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: "Target Environmental <onboarding@resend.dev>",
    to: [toEmail],
    subject: `New Quote Request (${lead.referenceId}) — ${lead.service}`,
    text: [
      `Reference ID: ${lead.referenceId}`,
      `Received At: ${lead.receivedAt}`,
      `Name: ${lead.name}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email || "Not provided"}`,
      `Service: ${lead.service}`,
      `Property Type: ${lead.propertyType}`,
      `Size: ${lead.size || "Not specified"}`,
      `Suburb / Area: ${lead.suburb || "Not specified"}`,
      `Preferred Date: ${lead.preferredDate || "Earliest available"}`,
      `Notes: ${lead.notes || "None"}`,
    ].join("\n"),
  });

  return { delivered: true, channel: "resend" };
}
