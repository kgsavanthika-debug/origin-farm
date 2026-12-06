# PRD — ORIGIN.FARM Official Website (v1.0)

## Original problem statement
Build Origin.farm into a premium, internationally styled agricultural brand website — a brand and product-enquiry platform (no prices, no e-commerce). Communicate who we are, what we offer, where the farm is, how to contact us, and what makes the brand distinctive. Official palette (#2f3e28 / #c9ae7d / #faf5e9 / #d6b98a / #3e4a34), Cormorant Garamond headings, Inter body, tagline "Where Love Grows", founder Anandh. Exactly four product categories (Live Goats, Mutton, Chicken, Eggs) with dedicated pages, WhatsApp enquiry buttons with prepared messages, exact Google Maps pin (11.1852748, 77.268972 — https://maps.app.goo.gl/AwHhZc5RaUiAwLrF7), Privacy Policy + Terms, SEO configuration, mobile-first, WCAG 2.2 AA.

## User decisions gathered
- Photography: curated premium farm/livestock photography (swappable for originals later)
- Stack: React + Tailwind (instead of Next.js) — confirmed OK
- Enquiries: saved to database AND emailed
- GA4: added with placeholder measurement ID (loads only when a real G-XXXX ID is configured)
- Enquiry email inbox: hello.originfarm@gmail.com (provided by user)

## Architecture
- Frontend: React 19 (CRA/Craco) + Tailwind + framer-motion + Lenis smooth scroll + sonner toasts; routes: /, /story, /products, /products/:slug (live-goats, mutton, chicken, eggs), /farm, /contact, /privacy, /terms, 404
- Backend: FastAPI (/api prefix) — GET /api/health, POST /api/enquiries (Pydantic validation → MongoDB `enquiries` collection → transactional email via Emergent-managed Resend proxy to OWNER_EMAIL, with server-side template, escaped fields, guardrail gate)
- SEO: index.html meta/OG/JSON-LD Farm schema, per-page titles via usePageMeta hook, public/robots.txt, public/sitemap.xml, favicon.svg (original "o." mark, no leaf in O)

## Implemented (2026-11-16)
- Full 11-route site with kinetic masked-line hero, parallax + mouse-tilt badge, slow editorial marquee, scroll reveals
- 4 product pages + home product cards, all WhatsApp enquiry links with prepared message template
- Contact page: phone/WhatsApp/Instagram/email cards, enquiry form, embedded exact-location map + exact pin link
- Enquiry backend: validation, Mongo storage, email delivery to hello.originfarm@gmail.com (verified email_sent: true)
- Footer with founder identity, Privacy Policy, Terms & Conditions
- GA4 conditional loader (placeholder ID in /app/frontend/.env: REACT_APP_GA_MEASUREMENT_ID)

## Verification done
- curl: /api/health ok; valid enquiry → success + email_sent true + document in Mongo; invalid enquiry → 422 validation errors
- Screenshots (desktop 1440 + mobile 390): home, product detail, contact — no overflow, all testids present

## Backlog (P0/P1/P2)
- P0: Replace curated photography with original farm photos (swap URLs in frontend/src/data/products.js + IMG map in site.js)
- P1: Connect origin.farm domain + Deploy; replace GA4 placeholder with real measurement ID
- P1: Google Search Console + sitemap submission (sitemap.xml ready)
