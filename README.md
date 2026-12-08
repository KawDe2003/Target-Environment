# Target Environmental Services Company (Pvt) Ltd.

Official web application for **Target Environmental Services Company (Pvt) Ltd.**, established in 1999 in Grandpass, Colombo 14, Sri Lanka.

## Head Office
- **Address:** No. 38, Jethawana Road, Grandpass, Colombo 14, Sri Lanka
- **Hotlines:** 011 436 1614 / 011 436 1615
- **WhatsApp:** 077 763 8087
- **Email:** info@targetenv.lk

## Routes
- `/` — Home (hero, stats, core services, institutional clients, FAQ, CTA)
- `/services` — All cleaning services
- `/services/[slug]` — Individual service scope, inclusions, and quote CTA
- `/pricing` — Service packages and quotation tiers
- `/clients` — Verified institutional and commercial clients
- `/about` — Company story, vision, mission, leadership, and values
- `/contact` — Head office contact card, map, and interactive quotation form (`#quote`)
- `/privacy` — Privacy policy

## Tech Stack
- Next.js 15 (App Router) & TypeScript
- Tailwind CSS v4 (`@theme` tokens in `app/globals.css`)
- `framer-motion`, `lucide-react`, `zod`, `resend`

## Development
```bash
npm install
npm run dev
```

## Environment Variables
Copy `.env.example` to `.env.local` and configure:
- `NEXT_PUBLIC_SITE_URL`
- `RESEND_API_KEY` (optional; leads are logged to server console when unset)
- `LEAD_TO_EMAIL`
