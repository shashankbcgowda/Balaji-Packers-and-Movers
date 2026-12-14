# Balaji Packers and Movers

Responsive Next.js portfolio and enquiry site for Balaji Packers and Movers, Mysore.

## Run locally

Use Node.js 20.9 or later and npm. From this folder:

- `npm install`
- `npm run dev` — local development server
- `npm run lint` — ESLint
- `npm run build` — production build
- `npm start` — serve the production build

## Security notes

Production responses set a Content Security Policy, frame and MIME protections, a strict referrer policy, and a restrictive Permissions Policy. HSTS is sent only in production and assumes the site is served over HTTPS. The CSP permits inline scripts for Next.js static-page hydration; do not render untrusted HTML. The enquiry form has no backend and hands its validated, length-limited fields to WhatsApp without storing them on this site.

## Before deployment

1. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS website origin in the deployment environment. This is used to create `sitemap.xml` and the sitemap reference in `robots.txt`.
2. Replace the illustrative Unsplash images with approved business photographs when available. They are marked in the gallery as sample imagery.
3. WhatsApp click-to-chat currently opens the first listed contact, 8197702225. Confirm that number is WhatsApp-enabled before launch; both contact numbers are available as click-to-call links.
4. Review the phone, service coverage and structured business details before publishing.

The enquiry form validates in the browser and opens a prefilled WhatsApp message; it does not store or transmit form data to a website backend.
