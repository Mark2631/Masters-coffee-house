# Master's Coffee House & Bakery — Meru

A mobile-first website concept for the Meru branch. The project is a lightweight static site built with HTML, CSS and vanilla JavaScript. There is no framework, database, authentication system or build step.

**Current state:** working front-end demo committed to the main branch. It is not yet deployed to a public website or connected to an owner-managed menu.

## Preview locally

Run any static web server from the project root. For example:

~~~bash
python3 -m http.server 8000
~~~

Then open http://localhost:8000.

## Included

- Responsive homepage, mobile navigation and a fixed mobile Call / WhatsApp / Directions bar.
- English / Kiswahili toggle with saved browser language preference.
- Filterable menu preview and an interactive order list.
- WhatsApp order flow with item quantities, pickup or delivery, delivery location and notes.
- Cake enquiry form that prepares a WhatsApp message with the date, occasion, size, flavour and cake message.
- Contact details, Google Maps search link, illustrative map graphic and FAQs.
- Privacy and website-terms dialogs that explain the demo's actual data flow.
- SEO metadata and Bakery JSON-LD structured data.
- Reduced-motion support, keyboard focus styles and semantic landmarks.

## Content safeguards

This demo does not invent menu prices, claim live stock or availability, publish unverified opening hours, show an unconfirmed promotion, or list unverified branches.

The menu is based on public review mentions and the café's public self-description. It is not a confirmed live menu. Items are marked as guest-mentioned and visitors are asked to check the current menu, prices and availability with the café.

Public sources disagree on opening hours and payment information. The site therefore asks visitors to call or WhatsApp to confirm. The public Meru listing gives Njuri Ncheke Street, Meru Town and +254 710 125 443. The owner must confirm all business details before launch.

The photographs are illustrative Unsplash images, not Master's products, staff or premises. Captions and alt text identify this. Replace them with owner-approved photographs before launch.

## WhatsApp behaviour

The phone is configured in app.js as 254710125443.

- Menu selections remain in an in-memory basket. Basket data is not uploaded or stored.
- The food order action opens WhatsApp with the item list, quantities, customer's name, fulfilment method and notes.
- Cake enquiries open WhatsApp with event and cake requirements. If the customer has a reference photo, the message reminds them to attach it in the chat.
- Opening WhatsApp is not an order confirmation. The café must confirm availability, prices, delivery fees and collection/delivery details.

No online payment is collected. No backend form storage exists. Do not add marketing opt-in, analytics or additional tracking without an approved privacy notice and a clear lawful basis.

## Design system

The concept uses the palette from the project brief.

| Token | Value |
|---|---|
| Cream | #FBF4E8 |
| Latte | #EFE0C8 |
| Espresso | #2B1A12 |
| Roast | #5C4033 |
| Roasted brown | #4A2C1D |
| Crust gold | #C8893B |
| Highland green | #2F5D46 |
| Terracotta | #B5472F |

Display type: Fraunces. UI/body type: DM Sans. The visual system is a proposal and must be reconciled with the real logo and brand guide when supplied.

## Project files

- index.html — page structure, metadata, structured data and demo content.
- styles.css — design tokens, components, responsive layouts and accessibility states.
- app.js — language, navigation, filters, basket, WhatsApp messages and dialogs.
- favicon.svg — typographic favicon.

## Hosting

This is a static site. Vercel, Cloudflare Pages or Netlify can serve the project root; there is no build command.

Do not connect a custom domain until the owner confirms whether masterscafemeru.com is registered and who controls it. The domain should be held in the business owner's name. No Vercel project currently exists for this repository.

## Photo handling

The demo references images hosted by Unsplash. They are temporary art direction, not a brand asset library. Before launch:

1. Take or obtain permission to use current photographs of the Meru café, team, menu and actual products.
2. Export appropriately sized WebP/AVIF versions for mobile and desktop.
3. Update image sources and alt text to describe the actual content.
4. Remove demo-photo labels only after replacing every illustrative image.
5. Record photo ownership, photographer credits and applicable license conditions.

Source photo IDs currently used include:

- photo-1746454874826-fa87ebd1d40c — hero café/bakery image.
- photo-1659022262772-ed2cc9e7c359 — coffee and pastry image.
- photo-1695606452830-7c245f2dbea6 — pizza image.
- photo-1771415759744-7a3c0972801e — cake image.
- photo-1763683944413-731050054d3a — story image.
- photo-1767065703793-7012f5fced19 — burger image.

Review the Unsplash License at https://unsplash.com/license and the source page for each image. Check the current terms before reusing, downloading or redistributing.

## Pre-launch checklist

Do not call this production-ready until the owner has reviewed and approved the content. Work through LAUNCH_CHECKLIST.md.

## QA checklist

- [ ] Test at 320px, 360px, 390px, 768px, 1024px and wide desktop.
- [ ] Test menu filters and menu-to-basket flows.
- [ ] Test pickup and delivery order messages.
- [ ] Confirm delivery location is required only when Delivery is selected.
- [ ] Test cake enquiry with optional fields blank and populated.
- [ ] Test language toggle and persistence after a reload.
- [ ] Test mobile navigation and its close behaviour.
- [ ] Test dialog close button, backdrop and Escape key.
- [ ] Keyboard-test every interactive control.
- [ ] Check external links, phone, email, Maps and WhatsApp on a real Android phone.
- [ ] Check image loading and page weight on a throttled mobile connection.
- [ ] Replace stock photography and reconfirm all business information.
