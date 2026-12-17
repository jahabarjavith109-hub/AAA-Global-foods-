# AAA Global Foods — Website

Singapore-based importer, exporter and distributor of **brand-name foodstuffs**.
Nestlé · Mars · Mondelez · PepsiCo · Bragg — chocolates, coffee, culinary, snacks, gum and natural food products.
Import · Export · Distribution · Wholesale.

ACRA-registered · UEN 200309786E · Incorporated 1 Oct 2003 (formerly AAA Exports).

## Tech Stack

- **Framework**: Next.js 15 (App Router) · TypeScript · Tailwind CSS v3
- **Design**: Hallmark "Meridian" — modern-minimal, OKLCH palette, Space Grotesk + Inter
- **Hosting**: Vercel (recommended)

## The Catalogue — 5 Categories · 22 Brands · 21 Product Lines

| # | Category | Brands / Lines |
|---|----------|----------------|
| 01 | Chocolates & Confectionery | KitKat · Snickers · Bounty · Toblerone |
| 02 | Coffee, Beverages & Drink Mixes | Nescafé (Classic, Original, Matinal, Tradição, 3-in-1, RTD) · Milo (Powder, RTD) · Coffee-mate |
| 03 | Food & Cooking Products | Maggi (Instant Noodles & Food Products) · Quaker Oats 500g Tins |
| 04 | Snacks & Chewing Gum | Pringles · 5 Gum · Orbit · Extra |
| 05 | Natural Food Products | Bragg Apple Cider Vinegar (with “The Mother”) |

Product specifications are shown as “Available on request” where not public.
The Digital Showroom on `/our-brands` shows original brand logos; click a brand card to see its products. Brands without published pack data display a “range on request” state and link to the enquiry form.

## Verified Trade Lanes

- **Brazil → Singapore** — instant coffee (Nescafé Matinal & Tradição). 20+ shipments 2022–2025, ~$1.77M.
- **Singapore → Bangladesh** — food preparations (HS 210690) & confectionery (HS 170490), ~$142K (2022).
- **Singapore → Jordan, Aqaba** — branded food products.
- **Singapore → GCC** via Jebel Ali — consolidated redistribution.

## Key Pages

- **/** — *We deal in brand-name foodstuffs* (hero + ledger + marquee of brand logos)
- **/our-brands** — 5 catalogue categories, brand cards with original logos, **Digital Showroom** (click a card) — the single catalogue experience
- **/our-services**, **/about-us**, **/contact-us**
- **/privacy**, **/terms**, **/cookies**, **/accessibility** — legal and compliance pages
- **/api/enquiries** — validated contact-form endpoint (Resend email + optional Supabase lead storage)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
npm run build && npm start
```

Type checks: `npm run type-check`. Linting: `npm run lint`.

## Content

All catalogue data is typed, local TypeScript in `src/data/` —
`catalogue` (22 brands, 21 product lines, 5 categories), markets & trade lanes, news, company info and legal copy.
Specs shown as **“Available on request”** wherever not publicly published — no invented data.

## Deployment (Vercel)

Connect repo → set env vars from `.env.example` → build command `npm run build`.

For live enquiries, set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `RESEND_TO_EMAIL`.
To store leads, also set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
(the `enquiry_leads` table is defined by the `EnquiryLead` interface in
`src/lib/supabase/client.ts`). Without either provider the form falls back to a
pre-filled email to `info@aaagf.sg` instead of silently pretending to send.
