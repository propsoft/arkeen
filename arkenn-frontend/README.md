# ARKENN — Financial Accounting & Advisory

Responsive React + TypeScript + Vite corporate website starter, designed around the supplied ARKENN brand artwork and "Illuminating Financial Growth" identity.

## Local development

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Current implementation

- Home, About, Services, 12 service detail routes, Industries, 8 industry routes, Insights, Our Approach, Contact, Careers, four legal templates and custom 404.
- Responsive header, mobile menu, accessible accordions, service cards, animated SVG sunrise, forms with client-side Zod validation.
- Placeholder-safe business content: service/industry offerings are *proposed* and must be approved before production publication.

## Launch blockers and verification

1. **Confirm business details:** email, phone, address, business hours, verified leadership, legal identity, exact service scope and regulated professional qualifications.
2. **Contact backend:** `server/contact.php` validates input but deliberately returns HTTP 503 until authenticated SMTP, abuse throttling and secure server-side delivery are implemented. It does not pretend to send email. Deploying it unchanged means enquiries are unavailable.
3. **Legal:** privacy, terms, disclaimer and cookie pages are drafts requiring business/legal approval.
4. **SEO:** this SPA currently changes document titles client-side. Production launch needs prerendered HTML for every approved route, per-route canonical and social tags, sitemap/robots generation and verified Organization schema. Do not index unapproved services.
5. **Brand:** the supplied WEBP contains white background. Header uses a cropped version. A professionally prepared transparent SVG/PNG, favicon variants and social-sharing graphics are recommended.
6. **Images/content:** approved editorial articles and licensed industry imagery have not been supplied. Insights intentionally shows an empty state.
7. **Testing:** run browser accessibility, responsive, functional and cross-browser checks after deploying. Do not assume Lighthouse or WCAG scores without testing.
8. **Security:** configure HTTPS, appropriate headers, server-side validation, SMTP secrets, anti-spam, rate limiting and privacy-conscious analytics before public launch.

## Deployment

`npm run build` creates `dist/`. Upload `dist/` contents to a static web root. Configure your web server to fall back to `index.html` for application routes. For shared PHP hosting, put the contact endpoint under `/api/contact.php`, configure secure SMTP, and verify it independently before enabling form submissions. Do not put SMTP secrets in `VITE_*` environment variables.
