# Master's Coffee House & Bakery — Multi-branch platform foundation

A Next.js + React + TypeScript storefront for Master's Coffee House & Bakery, starting with the Meru branch. The project is designed around data-driven branch and menu records so new branches can be added without redesigning the application.

## Stack

- Next.js 16 App Router (server-rendered routes and API routes)
- React 19
- TypeScript
- CSS design system with responsive layouts
- Vercel for deployment
- Local browser persistence for the demo basket
- WhatsApp deep links for order and cake-enquiry handoff

The codebase uses the current stable Next.js 16.5.3 and React 19.3.1 versions as of 18 December 2026. The Next.js 16 App Router is the main application architecture. The framework and versions are checked against the current Next.js release notes and npm package listings.

## Customer experience

- Homepage with branch photography, discovery sections and review references.
- Dedicated menu route with search, category filters and product cards.
- Persistent basket with quantities, pickup/delivery choice and order notes.
- Checkout route with a presentation-only M-Pesa simulation and pay-at-café option.
- Simulated receipt reference and explicit no-money-moved disclosure.
- WhatsApp handoff for the completed order.
- Dedicated cake and event enquiry flow.
- Locations directory and dynamic branch page using the branch slug.
- Responsive mobile navigation and a persistent mobile Call / WhatsApp / Bag action bar.
- Category deep links, SEO metadata, Bakery structured data, robots.txt and sitemap.xml.

## Data and multi-branch model

Branch data is in lib/data.ts. Each branch has a stable id and slug, display name, address, phone, email, status, map URL, opening-hours note and supported services.

Menu products and categories are also typed in lib/data.ts. Checkout sends product IDs and quantities; the demo API re-resolves catalogue prices and calculates the subtotal and delivery fee server-side rather than trusting a browser-supplied total.

Only the Meru branch is seeded as a real location. Other locations must be confirmed by the business before being added. New branches can be introduced as new Branch records, with their own contact information and service settings. Future growth can move the data layer to Supabase or another database without changing the route model.

## Demo contact number

WhatsApp and call actions currently route to the number provided for this demonstration: +254 745 706 087. It is configured in lib/whatsapp.ts and business metadata in lib/data.ts.

## Payment simulation

The endpoint at app/api/demo/payment/route.ts validates the demonstration checkout and generates an MST-DEMO reference. It does not send an STK push, communicate with Safaricom Daraja, capture card data or move money. The interface says so before and after the simulation. A real Daraja integration will require owner-controlled credentials, callback verification, server-side transaction reconciliation and a production privacy/security review.

## Seeded catalogue and pricing

The product catalogue contains representative items drawn from public business descriptions and customer mentions: coffee, cakes, pastries, pizza, burgers, biryani, fish curry, waffles and selected drinks.

All displayed prices are illustrative demo prices. They are not represented as Master's current approved prices or availability. Confirm the real Meru menu, prices and stock before launch. The delivery fee is also a presentation value.

## Branch photography and brand assets

The homepage uses a photo of the actual Master's Meru counter from a public listing. Other food photographs are illustrative art direction from remote image sources. Replace all external demonstration photography with business-owned or properly licensed images before public launch.

The SVG monogram is a proposed digital mark, not a verified official logo file. Replace it with the approved Master's logo when supplied. The actual branch photograph currently shows the Master's counter branding and is used to establish local context.

## Run locally

Use Node.js 20.9 or newer.

~~~bash
npm install
npm run dev
~~~

Open http://localhost:3000.

Production check:

~~~bash
npm run typecheck
npm run build
npm start
~~~

## Environment

The demo needs no secrets. It does not require Supabase or M-Pesa environment variables. A real checkout and multi-branch management layer should only be enabled after credentials and ownership are agreed with the business.

## Main routes

- / — homepage
- /menu — menu discovery
- /order — basket and demo checkout
- /cakes — custom cake enquiry
- /locations — branch directory
- /locations/meru — Meru branch details
- /api/demo/payment — non-financial checkout simulation

## Production checklist

- [ ] Replace the proposed mark with the approved official logo (SVG preferred).
- [ ] Replace illustrative images with owner-approved photographs.
- [ ] Confirm the official name, branch contact, address, landmark and map pin.
- [ ] Add other branches only with verified information.
- [ ] Confirm live hours and holiday hours with the Meru manager.
- [ ] Import the approved menu and prices.
- [ ] Confirm item availability, allergens, fulfilment options, delivery zones and fees.
- [ ] Agree a real order workflow and notification recipient.
- [ ] Review privacy, terms, data retention and marketing consent.
- [ ] Implement Daraja only with business-owned credentials and verified callbacks.
- [ ] Connect a production domain owned by the business.
- [ ] Test mobile, keyboard navigation, image loading, performance and checkout on real devices.
