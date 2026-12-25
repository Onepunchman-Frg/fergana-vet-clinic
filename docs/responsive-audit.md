# Phase 1 — Responsive website audit

> Historical record of the first phase. File locations and the language/map notes below have since changed; see `README.md`.

## Existing project

The website is a single Russian-language TanStack Start page (`src/routes/index.tsx`). Its existing section components are Nav, Hero, About, Services, Why, Gallery, Testimonials, Contact, MapSection, and Footer. Shared controls live in `src/components/ui`, sizing and visual tokens in `src/styles.css`, and bundled clinic/pet images in `src/assets`.

The root route supplies the document, fonts, favicon, query provider, and error/not-found screens. The router and server bootstrap were inspected and retained. No connected database, accounts, or consultation form exists. Booking links take visitors to the existing contact section. The Google Maps embed and directions link point to Fergana rather than a verified street address.

## Audit coverage

Requested widths: 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1600, and 1920 CSS pixels. Phone checks use an 844px-high viewport; tablet/desktop checks use a 900px-high viewport. Every content section is scrolled into view and measured. Screenshots are taken for the opening view at every width and for sections at representative phone/tablet widths.

## Responsive corrections

- Prevent the smallest-screen heading and introductory badge from expanding their grid track.
- Keep whole headline words where possible, with explicit font-size breakpoints rather than viewport-scaled text.
- Keep compact three-column trust badges inside their available width.
- Use the mobile disclosure menu below 1280px, where six navigation links plus branding and a phone button do not fit reliably.
- Make menu state accessible, close it on Escape or selection, and clear it when resizing to desktop.
- Constrain short-screen menus to the available viewport height.
- Apply shared maximum width, gutters, section spacing, and anchor offsets.
- Keep photo badges inside their images rather than outside the viewport.
- Use landscape photo framing on stacked tablet layouts and preserve portrait framing on desktop.
- Use narrower mobile card padding and safe minimum-width grid tracks for benefits and testimonial names.
- Use a one-column About feature grid on the narrowest phones and a two-column layout from 390px.
- Use two columns for counters until enough space is available for four.
- Give gallery tiles stable dimensions, wrapping labels, an accessible image dialog, Escape-to-close, and focus restoration.
- Make service booking labels real links to the existing contact section, visible on small touch screens and keyboard focus.
- Allow contact button labels to wrap without pushing arrows outside their containers.
- Make map height and footer alignment responsive; reserve footer space for floating phone actions.
- Respect reduced-motion preferences and device safe areas without removing existing animations.
- Preserve existing imagery, branding, section order, phone numbers, WhatsApp destination, and palette.

## Local maintenance

- Edit section content in `src/routes/index.tsx`.
- Adjust shared layout sizes and semantic visual tokens in `src/styles.css`.
- Keep the generated route tree untouched; routing tools regenerate it.
- Install dependencies with Bun and use `bun run dev` locally.
- Keep the existing one-page section anchors when changing content.

## Scope boundaries

This phase does not add language switching or translations, new pages, login, stored appointments, a verified clinic map pin, or a new visual identity. External phone and WhatsApp destinations are checked as links; no calls or messages are sent. Google Maps is an external embedded service, whose availability may depend on network and browser policies.
