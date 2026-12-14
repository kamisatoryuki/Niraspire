# Niraspire Labs — Product Requirements (PRD)

## 1. Product Summary

Build a responsive, bilingual company-profile website for **Niraspire Labs**, a Creative Technology Studio. The site introduces the studio, explains its services to UMKM and local businesses, showcases projects, displays starting prices, introduces four founders, and turns visitors into WhatsApp enquiries.

This is a simple marketing website, not a full web application.

## 2. Goals

- Build trust and establish an online presence.
- Attract UMKM and local-business clients.
- Explain services and starting prices clearly.
- Show real work with accurate project statuses.
- Make WhatsApp contact easy.
- Support Indonesian and English.
- Keep key content easy to update in code.

## 3. Out of Scope

Do not build login, user accounts, admin dashboard, CMS, database, backend API, payment gateway, booking system, CRM, client portal, or blog in this version. Do not add complex 3D experiences or unnecessary architecture.

## 4. Audience and Brand

- **Primary audience:** UMKM, local shops, food businesses, and service businesses.
- **Secondary audience:** startups, organizations, and growing businesses.
- **Brand:** Niraspire Labs.
- **Slogan:** Explore. Create. Aspire.
- **Positioning:** Creative Technology Studio.
- **Tone:** professional, creative, approachable, and easy to understand.
- The owner will upload the official logo to Google AI Studio. Use that asset; do not generate a replacement.

## 5. Page Sections

Create one page with anchor navigation:

1. Navigation and ID/EN switcher.
2. Hero with value proposition and WhatsApp CTA.
3. Slogan section.
4. Editable customer/project statistics.
5. About Niraspire Labs.
6. Services.
7. Selected projects.
8. Four-step process: Discuss, Plan, Build, Launch.
9. Starting-price list.
10. Meet Our Founders (four profiles).
11. Contact and social links.
12. Footer.

## 6. Functional Requirements

### Navigation and Hero
- Navigation links must scroll to the correct sections.
- Mobile navigation must open and close reliably.
- Hero must explain what Niraspire Labs does in plain language.
- Provide WhatsApp and Explore Our Work buttons.
- WhatsApp URL: `https://wa.me/6285129396916`.

### Statistics
- Customer count must be editable in one clearly named code configuration value.
- Do not invent statistics. Hide unknown values or use neutral text until real numbers are supplied.
- Optional count-up animation should run once when visible.

### Services
Show these services with short, customer-friendly descriptions:
- Website Development.
- Digital Catalog.
- Web Application Development.
- UI/UX Design.
- AI Integration.
- Website Maintenance.

Give Website Development and Digital Catalog the strongest emphasis for the UMKM audience.

### Projects
- **MuaraKu:** AI-powered lost-and-found platform; `https://muaraku.id`.
- **HADIR:** digital attendance platform; mark In Development / Concept Showcase unless a live URL is confirmed.
- **TEMAN:** team management platform; mark In Development / Concept Showcase unless a live URL is confirmed.
- GitHub profile: `https://github.com/Konatsu13`.
- Use real screenshots/assets when supplied. Do not invent project links, screenshots, testimonials, or claims.

### Pricing
Display “Start from” in English and “Mulai dari” in Indonesian.

| Service | Starting price |
|---|---:|
| Simple Landing Page | Rp500.000+ |
| Company Profile Website | Rp1.000.000+ |
| Digital Catalog | Rp1.500.000+ |
| Business Website | Rp2.000.000+ |
| UI/UX Design | Rp500.000+ |
| Custom Web Application | Custom quotation |
| AI Integration | Custom quotation |
| Maintenance | Based on scope |

Explain that Rp500.000 is only the starting point for a simple, limited landing-page scope. More pages, content, custom design, databases, admin panels, integrations, and advanced features can increase the final price. Domain, hosting, paid APIs, and third-party subscriptions are separate when applicable. Add a WhatsApp quotation CTA. Do not show fake discounts or false urgency.

### Founders
- Provide a responsive layout for exactly four founder profiles in the initial content.
- Each profile supports photo, name, role, short bio, and optional profile link.
- Use clearly marked placeholders until the owner provides the real details. Do not invent names, images, titles, or biographies.

### Contact
Show:
- WhatsApp: `+62 851-2939-6916` — `https://wa.me/6285129396916`.
- GitHub: `https://github.com/Konatsu13`.
- Facebook, Instagram, X, and email: pending owner-provided links/details.

Keep links in one configuration object. Do not create fake links; hide unavailable links. Make WhatsApp the primary CTA in navigation, hero, pricing, and contact sections.

### Bilingual Content
- Default language: Indonesian (`ID`).
- Secondary language: English (`EN`).
- All page content must switch, including navigation, descriptions, services, projects, prices, buttons, founders, contact, and footer.
- Keep translations together in a simple content structure and update the document language attribute.

### Motion and Responsive Behavior
- Use subtle hero/section entrance, scroll reveal, button/card transitions, and optional statistics count-up.
- Respect `prefers-reduced-motion` and never block content behind animation.
- Support mobile, tablet, and desktop without horizontal overflow.
- Ensure buttons and navigation are usable by keyboard and touch.

## 7. Content Configuration

Keep editable information in one simple configuration/content file:
- Brand name, slogan, and logo asset reference.
- Customer/project counts.
- Services and starting prices.
- Project descriptions, statuses, images, and URLs.
- Four founder profiles.
- WhatsApp and social/contact URLs.
- Indonesian and English text.

The owner will update these values in code. Do not create a backend or admin dashboard for this purpose.

## 8. Technical Direction

Use a straightforward Google AI Studio Build Mode implementation:
- React + TypeScript.
- Tailwind CSS.
- Motion library only if needed for the subtle interactions above.
- Lucide icons or an equivalent lightweight icon set.

Prefer reusable, simple components. Avoid unnecessary packages, complex state management, server infrastructure, and premature abstractions.

## 9. SEO and Quality

- Add a clear page title and meta description.
- Use semantic HTML and sensible heading order.
- Add social preview metadata where practical.
- Optimize images and avoid unnecessary heavy assets.
- Provide meaningful alt text for informative images.
- Verify all navigation, language switching, pricing content, and WhatsApp links.
- Test desktop and mobile layouts.

## 10. Definition of Done

The first version is complete when:
- The owner-supplied logo is used correctly.
- All required sections are present and responsive.
- The slogan section and four-founder layout are implemented.
- Customer statistics can be edited in code and are not fabricated.
- Projects have accurate statuses and working confirmed links.
- Prices use Start from / Mulai dari and begin at Rp500.000+ for a simple landing page.
- Price scope caveats and separate third-party costs are explained.
- Indonesian and English work throughout the page.
- WhatsApp and confirmed social links work; missing links are not invented.
- Motion is subtle and respects reduced-motion settings.
- No backend, database, login, CMS, or admin dashboard has been added.
