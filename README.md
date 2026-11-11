# Target Environment Services — Official Website

> **Production-ready, eco-friendly professional cleaning services website for Target Environment Services in Kotahena, Colombo, Sri Lanka.**

---

## 1. Project Overview & Business Details
- **Business Name:** Target Environment Services
- **Location:** Kotahena, Colombo 13, Western Province, Sri Lanka
- **Primary Service Coverage:** Colombo 1 through 15 (Fort, Pettah, Maradana, Kollupitiya, Cinnamon Gardens, Havelock Town, Wellawatte, Mutwal) & suburbs (Dehiwala, Mount Lavinia, Nugegoda, Rajagiriya).
- **Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Lucide Icons.
- **Key UX Highlight:** Zero-backend quote generator compiling entries directly into pre-filled WhatsApp deep-links (`https://wa.me/94XXXXXXXXX?text=...`) + mailto fallback.

---

## 2. Brand Identity & Design System
- **Primary Teal:** `#0D9488` (Header, icons, links, section accents)
- **Primary Dark:** `#0F766E` (Hover states, borders)
- **Eco Accent Green:** `#22C55E` (Checkmarks, eco-friendly certifications)
- **CTA Accent Amber:** `#F59E0B` (Every "Get a Quote" / "Book Now" button)
- **Dark Sections:** `#0F172A` (Footer, utility bar, contrast cards)
- **Typography:** Poppins (Headings) + Inter (Body Copy)

---

## 3. Site Architecture & Pages
- **`/` (Home):** Hero with trust badges, 8-service icon grid, Why Choose Us (6 USPs), 4-step process, before/after slider teaser, client reviews carousel, Kotahena Google Maps embed, 3 pricing tiers, FAQ accordion, and dual CTAs.
- **`/services`:** Deep-dive into all 8 services (Residential House Cleaning, Office & Commercial Cleaning, Deep Cleaning, Move-In / Move-Out, Carpet & Upholstery, Post-Construction, Disinfection & Sanitization, Window & Glass) with checklists and instant booking CTAs.
- **`/about`:** Company story in Kotahena, 4 core pillars, hospital-grade equipment, and safety vetting.
- **`/gallery`:** Interactive before-and-after slider comparisons with category filters (Kitchen, Bathroom, Carpet, Post-Construction).
- **`/testimonials`:** Client reviews categorized by service with star ratings and Colombo suburbs.
- **`/pricing`:** Tiered pricing table in Sri Lankan Rupees (LKR) + Interactive quote generator.
- **`/faq`:** Categorized knowledge base with live search/filter.
- **`/contact`:** Kotahena location map, operating hours, direct channels, and WhatsApp contact form.
- **Global Elements:** Sticky Navbar, Floating WhatsApp button, Mobile Sticky Action Bar, Back-To-Top button, and Setup Notice banner.

---

## 4. Business Owner Handover & Setup Checklist
To customize the website for live launch, edit [`lib/config.ts`](./lib/config.ts):

| Field | Current Placeholder | Description |
| :--- | :--- | :--- |
| **Phone Number** | `+94 (0) 7X XXX XXXX [INSERT PHONE NUMBER]` | Direct telephone click-to-call |
| **WhatsApp Number** | `94770000000 [INSERT WHATSAPP NUMBER]` | Country code format without `+` or spaces for wa.me links |
| **Email Address** | `info@targetenvironmentservices.lk [INSERT EMAIL]` | Business inquiries and mailto links |
| **Street Address** | `[INSERT FULL ADDRESS, KOTAHENA, COLOMBO 13]` | Physical address for Google Maps and schema |
| **Established Year** | `[INSERT YEAR]` | Founding date or default copy |
| **Social Links** | `[FACEBOOK URL]`, `[INSTAGRAM URL]` | Social media links |

---

## 5. Development & Deployment

### Local Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view in browser.

### Production Build
```bash
npm run build
npm start
```

### Deploy on Vercel
Push this repository to GitHub or GitLab, connect to [Vercel](https://vercel.com), and deploy in one click.
