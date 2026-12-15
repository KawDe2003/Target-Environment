import { SITE_INFO } from "@/lib/siteConfig";

export type FaqCategory =
  | "Quotes & Booking"
  | "Services & Coverage"
  | "Staff & Safety"
  | "Products & Equipment"
  | "Guarantee & Payment";

export interface FaqEntry {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  confirm?: boolean;
}

export const FAQ_CATEGORIES: ("All" | FaqCategory)[] = [
  "All",
  "Quotes & Booking",
  "Services & Coverage",
  "Staff & Safety",
  "Products & Equipment",
  "Guarantee & Payment",
];

export const FAQS: FaqEntry[] = [
  // Quotes & Booking
  {
    id: "how-to-get-a-quote",
    category: "Quotes & Booking",
    question: "How do I get a quote?",
    answer: `Message us on WhatsApp (${SITE_INFO.whatsapp.display}), call ${SITE_INFO.phones[0].display}, or send the short enquiry form. We confirm your price after a free inspection of your property. No advance payment is needed.`,
  },
  {
    id: "price-estimator-final",
    category: "Quotes & Booking",
    question: "Is the Price Estimator on the website the final price?",
    answer:
      "No. It gives an indicative range only. Your final itemised quote is confirmed after our free site inspection, so there are no surprises.",
  },
  {
    id: "how-early-to-book",
    category: "Quotes & Booking",
    question: "How early should I book?",
    answer:
      "We recommend 24 to 48 hours ahead. Same-day service is sometimes possible for urgent jobs, depending on crew availability.",
  },
  {
    id: "working-hours-holidays",
    category: "Quotes & Booking",
    question: "What are your working hours? Do you work on weekends and holidays?",
    answer:
      "We work seven days a week, 7:30 AM to 7:30 PM, with 24/7 shifts for commercial and hospital contracts. For Poya days, public holidays and busy periods such as Sinhala and Tamil New Year, please book early and we will confirm availability.",
  },

  // Services & Coverage
  {
    id: "areas-served",
    category: "Services & Coverage",
    question: "Which areas do you serve?",
    answer:
      "We serve Colombo and Greater Colombo within a 30 km radius of our office in Grandpass, Colombo 14. For institutional contracts outside this area, please contact us to discuss.",
  },
  {
    id: "property-types-cleaned",
    category: "Services & Coverage",
    question: "Do you clean apartments, houses and offices?",
    answer:
      "Yes. We clean apartments and high-rise condos, houses and villas, offices, shops, clinics and commercial premises, as one-off visits or on a regular schedule.",
  },
  {
    id: "new-or-renovated-property",
    category: "Services & Coverage",
    question: "Can you clean a new or renovated property before we move in?",
    answer:
      "Yes. Our move-in/move-out and post-construction cleaning removes plaster dust, paint marks and cement haze, so the property is ready for handover.",
  },
  {
    id: "institutional-contracts",
    category: "Services & Coverage",
    question: "Do you work with hospitals, ministries, universities and other institutions?",
    answer:
      "Yes. Our permanent teams look after airports, state hospitals, ministries and universities across Sri Lanka. Institutions can request a tender proposal and company profile through our form.",
  },
  {
    id: "annual-office-cleaning",
    category: "Services & Coverage",
    question: "Can we arrange regular or annual cleaning for our office?",
    answer:
      "Yes. Our Essential Annual Contract covers offices, clinics, shops and other commercial premises, with a dedicated team and fixed schedules agreed with you.",
  },

  // Staff & Safety
  {
    id: "staff-permanent-vetted",
    category: "Staff & Safety",
    question: "Are your cleaners permanent and police-vetted?",
    answer:
      "Yes. Our 550+ team are permanent employees, police-vetted, uniformed and insured. We do not use casual daily hires.",
  },
  {
    id: "present-during-cleaning",
    category: "Staff & Safety",
    question: "Do I need to be at home during the cleaning?",
    answer:
      "No. Many clients let our team in, review the checklist and return for the final walk-through with our supervisor.",
  },

  // Products & Equipment
  {
    id: "equipment-and-supplies",
    category: "Products & Equipment",
    question: "Do I need to provide equipment or cleaning products?",
    answer:
      "No. Our team brings commercial HEPA vacuums, scrubbers, cloths, poles and eco-friendly detergents. If you prefer a specific product, tell us and we will use it. Please make sure we can access water and electricity at the property. If supply is cut on the day, call us and we will reschedule.",
    confirm: true,
  },
  {
    id: "safe-products",
    category: "Products & Equipment",
    question: "Are your cleaning products safe for children, elderly family members and pets?",
    answer:
      "Yes. We use biodegradable, non-toxic cleaning agents, without harsh chlorine bleach or caustic aerosols.",
  },

  // Guarantee & Payment
  {
    id: "satisfaction-guarantee",
    category: "Guarantee & Payment",
    question: "What if I am not happy with the result?",
    answer:
      "Tell our supervisor within 24 hours and we will re-clean the agreed area at no extra charge.",
  },
  {
    id: "how-and-when-to-pay",
    category: "Guarantee & Payment",
    question: "How and when do I pay?",
    answer:
      "You pay after the job is complete and you have inspected and approved it. We accept cash, bank transfer and LankaQR. For company accounts, speak to our team about invoicing.",
    confirm: true,
  },
];

export const MINI_FAQ_IDS = [
  "how-to-get-a-quote",
  "areas-served",
  "satisfaction-guarantee",
] as const;
