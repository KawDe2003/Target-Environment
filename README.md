# Target Environment Services — Official Website

> **Production-ready, eco-friendly professional cleaning services website for Target Environment Services in Kotahena, Colombo, Sri Lanka.**

---

## 1. Project Overview & Business Details
- **Business Name:** Target Environment Services
- **Location:** Kotahena, Colombo 13, Western Province, Sri Lanka
- **Primary Service Coverage:** Colombo 1 through 15 (Fort, Pettah, Maradana, Kollupitiya, Cinnamon Gardens, Havelock Town, Wellawatte, Mutwal) & suburbs (Dehiwala, Mount Lavinia, Nugegoda, Rajagiriya).
- **Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Lucide Icons.
- **Key UX Highlight:** Zero-backend quote generator compiling entries directly into pre-filled WhatsApp deep-links (`https://wa.me/...`) + mailto fallback.

---

## 2. Brand Identity & Design System
- **Deep Teal (Primary):** `#0B5351` (Header, icons, links, section accents)
- **Seafoam Mint (Backgrounds):** `#EAF6F2` (Section backgrounds, badges)
- **Sun-Gold (CTA Accent):** `#F2A341` (Strictly used for primary action buttons only)
- **Leaf Green (Eco Badges):** `#3E8E5A` (Checkmarks, eco-safe badges)
- **Ink (Body Text):** `#1C2B2A` (Crisp readable dark ink)
- **Typography:** Sora (Headings) + Work Sans (Body Copy)

---

## 3. Site Architecture & Pages
- **`/` (Home):** Hero with trust badges, 8-service icon-led list, Why Choose Us (6 USPs), 4-step process, before/after slider teaser, client reviews placeholder, Kotahena Google Maps embed, 3 pricing tiers, FAQ accordion, and dual CTAs.
- **`/services`:** Detailed breakdown of all 8 genuine services (Residential House Cleaning, Office & Commercial Cleaning, Deep Cleaning, Move-In / Move-Out, Carpet & Upholstery, Post-Construction, Disinfection & Sanitization, Window & Glass) with checklists and instant booking CTAs.
- **`/about`:** Honest leadership placeholder, company story in Kotahena, and core service values.
- **`/gallery`:** Interactive before-and-after slider comparisons with distinct image pairs for all 4 case studies (Kitchen, Bathroom, Carpet, Post-Construction).
- **`/testimonials`:** Sample copy / empty placeholder state for connecting Google Reviews or real client reviews.
- **`/pricing`:** Tiered pricing table in Sri Lankan Rupees (LKR) with draft pricing disclaimer + interactive cost calculator.
- **`/faq`:** Categorized knowledge base with category filters.
- **`/contact`:** Kotahena location map, operating hours, direct channels, and quote request form.
- **Global Elements:** Sticky Navbar, Floating WhatsApp button, Mobile Sticky Action Bar, Back-To-Top button.

---

## 4. Development & Deployment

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
