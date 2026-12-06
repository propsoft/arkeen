# ARKENN — SEO deployment checklist

## Required before production
1. Confirm your actual HTTPS production domain. Do not deploy the example domain.
2. Set `VITE_SITE_URL=https://YOUR-REAL-DOMAIN` in `.env.production` (do not commit secrets).
3. Run `SITE_URL=https://YOUR-REAL-DOMAIN npm run seo:generate` before `npm run build` (PowerShell: `$env:SITE_URL="https://YOUR-REAL-DOMAIN"; npm run seo:generate`).
4. Deploy `dist/` with your host's SPA fallback to `/index.html`, preserving real files such as `robots.txt` and `sitemap.xml`.
5. Check `/robots.txt`, `/sitemap.xml`, canonical tags and page titles on live pages.
6. Add domain property in Google Search Console using DNS verification, submit `https://YOUR-REAL-DOMAIN/sitemap.xml`, and use URL Inspection for key pages.

## Important indexing limitation
This site is a client-rendered React SPA. The sitemap and runtime metadata improve discoverability, but Google may take longer to render/index content. For strong SEO, implement **static prerendering or SSR** so every service page returns unique HTML content, title, description and canonical tags without executing JavaScript. This package does NOT claim to implement prerendering.

## Bengaluru and major-city SEO
- Only claim a Bengaluru office, service area, credentials or contact details after verification.
- Use naturally written, service-specific content, e.g. Bengaluru accounting/bookkeeping and GST queries; include accurate local context in visible copy, not just metadata.
- Build city-specific landing pages only where ARKENN actually serves those areas and can provide genuinely distinct local information. Avoid duplicating pages with swapped city names.
- Create/verify Google Business Profile only if eligible under Google's business-profile rules; use a genuine staffed office or valid service-area business setup, not a virtual office.
- Publish verified contact details, qualified team bios, real case studies (with permission), author/reviewer information, and accurate legal policies.
- Do not claim CA audit, assurance, investment advice or other regulated services without appropriate authorizations.
- Insights and Careers are set to `noindex` until substantive content is published.
- Check mobile usability, Core Web Vitals, and Search Console indexing reports after deployment.

## Structured data
Add Organization/ProfessionalService JSON-LD only after verifying real website URL, phone, address/service area, company identity and any professional credentials. Never invent business addresses or ratings.
