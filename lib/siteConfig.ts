/**
 * Single Source of Truth for Target Environmental Services Company (Pvt) Ltd.
 * All phone, WhatsApp, email, address, coverage, and feature flags live here.
 */

// Confirmed WhatsApp number
export const WHATSAPP_NUMBER = "+94777888637";
export const WHATSAPP_DISPLAY = "077 788 8637";

// TODO: CONFIRM WITH CLIENT (older company materials say established 1996, incorporated 2004; the site currently says 1999)
export const FOUNDED_YEAR = 1999;
export const YEARS_IN_BUSINESS = `${new Date().getFullYear() - FOUNDED_YEAR}+`;

export const SHOW_BLOG = false;
export const SHOW_TESTIMONIALS = false;

export const SITE_INFO = {
  name: "Target Environmental Services",
  legalName: "Target Environmental Services Company (Pvt) Ltd.",
  url: "https://targetenviro.com",
  establishedYear: FOUNDED_YEAR,
  yearsInBusiness: YEARS_IN_BUSINESS,
  vision: "A cleaner, healthier Sri Lanka, built on trust.",
  mission: "Reliable, eco-safe cleaning delivered by trained professionals and guaranteed every time.",
  coverage: "Serving Colombo and Greater Colombo within a 30 km radius.",
  workingHours: "Mon-Sun: 7:30 AM - 7:30 PM. 24/7 shifts for commercial and hospital contracts.",
  address: "No. 38, Jethawana Road, Grandpass, Colombo 14, Sri Lanka",
  email: "target@sltnet.lk",
  fax: "011 239 2180",
  phones: [
    { display: "011 436 1614", raw: "+94114361614" },
    { display: "011 436 1615", raw: "+94114361615" },
  ],
  whatsapp: {
    display: WHATSAPP_DISPLAY,
    raw: WHATSAPP_NUMBER,
  },
} as const;

export function getCleanWhatsAppNumber(): string {
  return WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
}

export function getWhatsAppUrl(
  message = "Hello Target Environmental Services, we would like to request a cleaning quote."
): string {
  return `https://wa.me/${getCleanWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

export function getEmailUrl(
  subject = "Cleaning Quote / Enquiry — Target Environmental Services",
  body = "Hello Target Environmental Services team,\n\nWe would like to request a cleaning quote.\n\nName:\nPhone:\nLocation:\nDetails:\n"
): string {
  return `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getTelUrl(raw = SITE_INFO.phones[0].raw): string {
  return `tel:${raw}`;
}
