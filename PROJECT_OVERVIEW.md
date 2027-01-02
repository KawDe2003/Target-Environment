# Target Environmental Services Company (Pvt) Ltd. — Website Documentation

- **Domain:** `https://targetenviro.com`
- **Repository:** `https://github.com/KawDe2003/Target-Environment` (`master`)
- **Framework:** Next.js 15 (App Router), React, TypeScript, Tailwind CSS

---

## 1. Company & Single Source of Truth (`lib/siteConfig.ts` & `lib/config.ts`)

| Setting | Value |
|---|---|
| **Company Name** | Target Environmental Services Company (Pvt) Ltd. |
| **Positioning** | Sri Lanka's No. 01 Cleaning Service |
| **Founded Year** | `1999` *(stored in `FOUNDED_YEAR` — confirm 1996 / 1999 / 2004 with client)* |
| **Address** | No. 38, Jethawana Road, Grandpass, Colombo 14, Sri Lanka |
| **Landline Hotlines** | `011 436 1614` / `011 436 1615` |
| **WhatsApp** | `077 788 8637` (`https://wa.me/94777888637`) |
| **Email** | `target@sltnet.lk` |
| **Working Hours** | Mon–Sun: 7:30 AM – 7:30 PM. 24/7 shifts for commercial and hospital contracts. |
| **Coverage** | Serving Colombo and Greater Colombo within a 30 km radius. |
| **Vision** | *"A cleaner, healthier Sri Lanka, built on trust."* |
| **Mission** | *"Reliable, eco-safe cleaning delivered by trained professionals and guaranteed every time."* |
| **Feature Flags** | `SHOW_BLOG = false`, `SHOW_TESTIMONIALS = false` |

---

## 2. Pages & Routes

| Route | Purpose | Key Features |
|---|---|---|
| **`/`** (`app/page.tsx`) | Homepage | One-scroll-per-section snap layout (`Hero`, `ServicesGrid`, `BeforeAfterSlider`, `ClientContracts`, `MiniFaq`, `CTASection`) |
| **`/services`** (`app/services/page.tsx`) | Services Directory | Heading: *"Services Across Colombo and Greater Colombo"*, 30 km radius coverage, 8 cleaning services, `MiniFaq`, `CTASection` |
| **`/services/[slug]`** (`app/services/[slug]/page.tsx`) | Service Detail Pages | Unique intro, what's included checklist, `MiniFaq`, prefilled WhatsApp quote link |
| **`/pricing`** (`app/pricing/page.tsx`) | Price Estimator | (1) Quick Inquiry Desk (`QuoteForm` with themed dropdown & free-text Location) at top, (2) `PricingCalculator` (*Indicative only*), (3) `PricingTable` & Feature Matrix at bottom, (4) `MiniFaq` |
| **`/clients`** (`app/clients/page.tsx`) | Clients & Results | Combined heading, sector filter (`15` verified clients), auto-scrolling + left/right movable logo carousel, `InstitutionalTenderModal` with `Other` + `Please specify` |
| **`/about`** (`app/about/page.tsx`) | About Us | Compact story (`FOUNDED_YEAR`), Vision & Mission, 3-point Why Choose Us strip, Leadership block |
| **`/contact`** (`app/contact/page.tsx`) | Contact Our Team | 4-field enquiry form (`Name`, `Email`, `Mobile Number`, `Enquiry`, `Submit`) + `"Contact Our Team"` details |
| **`/faq`** (`app/faq/page.tsx`) | Standalone FAQ | Single-open accordion from `/data/faqs.ts`, 44px category tabs, `FAQPage` JSON-LD, WhatsApp & Call CTA |
| **`/privacy`** (`app/privacy/page.tsx`) | Privacy Policy | Standard privacy notice & contact details |
| **`/sitemap.xml` & `/robots.txt`** | SEO Crawling | Configured for `https://targetenviro.com` (includes `/faq`, excludes `/blog` while `SHOW_BLOG = false`) |

---

## 3. Verified Client Portfolio (`VERIFIED_CLIENTS` — 15 Clients)

1. Airport & Aviation Services (BIA) — Katunayake
2. Mattala Rajapaksa International Airport (MRIA) — Mattala *(newly added)*
3. Ministry of Public Administration — Independence Square, Colombo 07
4. Department of Inland Revenue Sri Lanka — Colombo 02 *(newly added)*
5. Sri Lanka Broadcasting Corporation (SLBC) — Colombo 07 *(newly added)*
6. Sri Lanka Pension Department — Maligawatta
7. Sri Jayewardenepura General Hospital (SJGH) — Nugegoda
8. Welisara Chest Hospital — Welisara
9. Buttala Regional Hospital — Buttala
10. Rajarata University of Sri Lanka — Mihintale
11. South Eastern University of Sri Lanka — Oluvil
12. Milco (Pvt) Ltd — Colombo
13. Highland Dairy Products — Colombo
14. Colombo Municipal Council (CMC) — Town Hall, Colombo 07 *(initials badge `CMC`)*
15. *(Plus commercial & institutional contracts managed from Colombo 14 HQ)*

---

## 4. Navigation, Mobile & Global UX

- **Header (`components/Navbar.tsx`)**: Desktop links (`Home`, `Services`, `Price Estimator`, `Clients`, `About`, `Contact`) at `14px` (`text-sm`), 1-click WhatsApp `"Get Free Quote"` CTA; clean 6-link mobile drawer with `WhatsApp Quote` & `Call Now` buttons.
- **Floating Quick Actions (`components/FloatingWhatsApp.tsx`)**: Persistent 1-click **Email** (`mailto:target@sltnet.lk`) and **WhatsApp** (`077 788 8637`) buttons on every page.
- **Back to Top (`components/BackToTop.tsx`)**: Positioned above the floating action buttons on mobile (`bottom-[calc(env(safe-area-inset-bottom)+76px)]`) to avoid overlap.
- **Footer (`components/Footer.tsx`)**: `Explore Pages` (including `FAQ`), `Our Services`, `Contact Our Team` + `Business Hours` side-by-side, and highlighted `Vision & Mission`.

---

## 5. Pending Client Confirmations & Setup

1. **Founding Year (`FOUNDED_YEAR`):** Confirm `1999` vs `1996` (established) vs `2004` (incorporated).
2. **FAQ Items (`confirm: true` in `data/faqs.ts`):**
   - Water & electricity access / rescheduling policy.
   - Payment methods (cash, bank transfer, LankaQR, corporate invoicing).
3. **Email Delivery (`/api/lead`):** Set `RESEND_API_KEY` in Vercel Environment Variables to forward contact form submissions to `target@sltnet.lk`.
4. **Vercel Domain:** Attach `targetenviro.com` and `www.targetenviro.com` in Vercel Project Settings → Domains.
5. **Phase 2 Content:** Provide real testimonials, blog articles, additional leadership names, and CMC logo before enabling `SHOW_TESTIMONIALS` / `SHOW_BLOG`.
