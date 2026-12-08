# SEO setup — The Fine Arch

Everything here uses free tooling only (Next.js Metadata API, JSON-LD, Google Search Console, GA4). No backend, database, paid plugin or API was added.

## Architecture notes

- Next.js 16 App Router with Cache Components. The site is **not** a static export (`output: "export"` is not used) because it has an admin dashboard and an enquiry API. Public pages are prerendered (static / partial prerender), so titles, headings, body copy and JSON-LD are in the initial HTML — nothing important depends on client JavaScript.
- All SEO values come from one file: [src/config/seo.ts](src/config/seo.ts) (contact details still come from [src/config/site.ts](src/config/site.ts), which is env-overridable).

## What was implemented

| Area | Implementation |
|---|---|
| Metadata | Title template (`%s \| The Fine Arch`), unique title + description per page, canonical per page, `metadataBase`, Open Graph + Twitter cards via the `pageMetadata()` helper. Dynamic metadata for every project and journal article. Descriptions are kept ≤ ~160 chars. |
| Indexing safety | Pages are **noindex** unless `NEXT_PUBLIC_ALLOW_INDEXING=true` **and** `NEXT_PUBLIC_SITE_URL` is an `https://` production domain (not localhost / vercel.app / netlify.app / pages.dev). `robots.txt` says `Disallow: /` unless `NEXT_PUBLIC_SITE_ENV=production`. `/admin` is always noindex. |
| robots.txt | [src/app/robots.ts](src/app/robots.ts): with `NEXT_PUBLIC_SITE_ENV=production` it allows `/`, disallows `/api/` and links the sitemap. |
| sitemap.xml | [src/app/sitemap.ts](src/app/sitemap.ts): home, About, Services, Projects, Journal, Contact, every project and every journal article (read from the content store, so admin edits appear automatically). Private routes excluded. |
| Structured data | Site-wide (in the `(site)` layout): one `ProfessionalService`/`Organization` node (logo, address, area served, contact point, service catalogue, optional geo/hours/social) and a `WebSite` node. Per page: typed `WebPage` (`AboutPage`, `ContactPage`, `CollectionPage`) + `BreadcrumbList`. Projects: `CreativeWork` with images + breadcrumb. Journal: `BlogPosting` + breadcrumb. Services: `ItemList` of `Service`. |
| Not published (on purpose) | No `Review`/`AggregateRating` (testimonials are placeholders), no opening hours, no social `sameAs` and no geo until you supply real values via env. |
| Headings | Exactly one `<h1>` per page, no skipped levels (visually hidden `<h2>`s added above the project grid, journal list and services list; visuals unchanged). |
| Images | All content images have descriptive `alt`; decorative images have `alt=""`. Served through `next/image` (AVIF/WebP, responsive `sizes`, explicit dimensions → CLS 0). Hero image has priority; the rest lazy-load. Journal article hero now has alt text. |
| Social/app assets | 1200×630 share image `/og/the-fine-arch-og.jpg`, favicon, Apple touch icon, web manifest + 192/512 icons (regenerate with `npm run logo:process`). |
| Analytics | GA4 only loads when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is a valid `G-…` id. Consent Mode defaults: ad storage/personalisation denied, Google signals off; analytics storage follows `NEXT_PUBLIC_ANALYTICS_CONSENT_DEFAULT`. |
| Search Console | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` renders the verification meta tag (Bing optional). |
| Performance | Hero film (5.5 MB) starts loading only after the page `load` event, so the poster image stays the LCP candidate. Intro loader runs only on the home page (deep links skip it) and was shortened from 1.5 s to 1 s; hero copy reveal made ~0.4 s faster. Optional `NEXT_PUBLIC_DISABLE_PRELOADER=true` removes it entirely. All animations are kept and still honour `prefers-reduced-motion`. |
| Contact form | Untouched (Web3Forms relay still works). |

## Files

Created: `src/config/seo.ts`, `src/components/seo/PageSchema.tsx`, `src/app/manifest.ts`, `src/app/apple-icon.png`, `public/og/the-fine-arch-og.jpg`, `public/brand/icon-192.png`, `public/brand/icon-512.png`, `tests/seo.spec.ts`, this file.

Modified: `src/app/layout.tsx`, `src/app/(site)/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, every page under `src/app/(site)/` (metadata + schema), `src/components/layout/Analytics.tsx`, `src/components/sections/Hero.tsx`, `src/components/animations/Preloader.tsx`, `src/components/projects/ProjectCard.tsx`, `ProjectsExplorer.tsx`, `Testimonials.tsx`, `HorizontalShowcase.tsx`, `ContactCTA.tsx`, `scripts/process-logo.mjs`, `.env.example`, `tests/site.spec.ts`. Removed unused Next.js starter SVGs from `public/`.

## Information the business still needs to provide

1. **Production domain** → `https://www.thefinearch.com` (see Environment variables).
2. **Service areas** → `NEXT_PUBLIC_SERVICE_AREAS` (only *Karachi* is assumed, from the office address). Add other cities you actually serve; then location keywords can be extended.
3. **Address details** — confirm the structured address in `src/config/seo.ts` (street, locality "Bahria Town, Karachi", region Sindh) and add `NEXT_PUBLIC_POSTAL_CODE`.
4. **Exact map coordinates** → `NEXT_PUBLIC_GEO="lat,lng"`.
5. **Opening hours** → `NEXT_PUBLIC_OPENING_HOURS="Mo-Fr 09:00-18:00"` (the "Mon–Fri 9–18" text on the site is still a placeholder and is *not* in schema).
6. **Real social profiles** (Instagram / LinkedIn / Pinterest URLs are placeholders) → set the three `NEXT_PUBLIC_*_URL` vars; only then do they enter `sameAs`.
7. **Google Business Profile URL** → `NEXT_PUBLIC_GOOGLE_BUSINESS_URL`.
8. **Real content**: journal articles, testimonials, stats and team roles are demonstration text. Replace (or unpublish) them before launch — thin/placeholder content hurts indexing.
9. Project **year / area / location** for each project (strong, unique on-page content). Descriptions were written from the images — review for accuracy.
10. Rights to publish client branding and imagery (UBL, Soneri, Halan, 75 Degrees Hot).

## Environment variables

| Variable | Production value | What it controls |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.thefinearch.com` | Origin for canonical URLs, Open Graph URLs, JSON-LD and the sitemap. No trailing slash. Falls back to this value when unset. |
| `NEXT_PUBLIC_SITE_ENV` | `production` | `robots.txt`. Any other value, or unset, gives `Disallow: /`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` | The robots meta tag on pages. Unless it is `true`, with an https production URL, pages are `noindex`. |

Set all three on the **production host only** (not preview, development or `.env.local`). They are baked in at build time, so **redeploy after changing them**. Indexing needs both `NEXT_PUBLIC_SITE_ENV` and `NEXT_PUBLIC_ALLOW_INDEXING`.

Other optional variables:

```
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=      # Search Console token
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_ANALYTICS_CONSENT_DEFAULT=granted   # or "denied" if you add a consent banner
NEXT_PUBLIC_SERVICE_AREAS=Karachi
NEXT_PUBLIC_POSTAL_CODE=
NEXT_PUBLIC_GEO=
NEXT_PUBLIC_OPENING_HOURS=
NEXT_PUBLIC_GOOGLE_BUSINESS_URL=
```
Set the optional ones in your host's dashboard (and `.env.local` locally). `NEXT_PUBLIC_*` values are baked in at build time — **redeploy after changing them**.

## Google Search Console

1. Open <https://search.google.com/search-console> → *Add property* → **URL prefix** → enter your production URL.
2. Choose **HTML tag** verification, copy only the `content="…"` token into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, then click *Verify*. (A **Domain** property via DNS TXT record also works and covers www/non-www.)
3. *Sitemaps* → submit `sitemap.xml`.
4. *URL Inspection* → paste the home page → *Request indexing*; repeat for About, Services, Projects, Contact and your best project pages.
5. Check *Pages* and *Enhancements* (Breadcrumbs, etc.) after a few days.

## Google Analytics 4

1. <https://analytics.google.com> → Admin → create a property → *Web* data stream with your domain.
2. Copy the **Measurement ID** (`G-…`) into `NEXT_PUBLIC_GA_MEASUREMENT_ID`, redeploy.
3. Verify in *Reports → Realtime* while visiting the site.
4. If you serve visitors in the EEA/UK, add a consent banner, set `NEXT_PUBLIC_ANALYTICS_CONSENT_DEFAULT=denied` and call `gtag("consent","update",{analytics_storage:"granted"})` when the visitor accepts. Link GA4 to Search Console (Admin → Product links).

Google Tag Manager was not added (not required; it would add weight). GA4 is loaded once, never duplicated.

## Domain configuration

- Pick one canonical host (e.g. `https://www.…`) and 301-redirect the other to it at your host/DNS. `NEXT_PUBLIC_SITE_URL` must match the canonical host exactly (no trailing slash).
- Force HTTPS. Add the domain in your hosting dashboard and the DNS records it asks for.

## Target keywords (used naturally in titles, descriptions, headings and project copy)

Primary: *architecture and interior design Karachi*, *architectural design company Karachi*, *interior design studio Karachi*.
Secondary: *residential architecture Pakistan*, *commercial interior design Pakistan*, *modern house design Karachi*, *bank branch interior design*, *café interior design*, *space planning*, *design and build apartment DHA Karachi*.
Add *luxury interior design*, *architectural visualization*, *interior renovation* only where the studio really offers/targets them, and extend location terms once more service areas are confirmed.

## Remaining improvements

- Replace placeholder journal articles with real, locally relevant writing (one article per target keyword/theme); add `lastmod` to the sitemap from real edit dates.
- Add per-project facts (client type, year, area, location) and 3–5 sentences of unique description for the thinner projects (single-image ones).
- Rename image files to descriptive names (e.g. `apartment-design-dha-karachi-facade.jpg`) — only worth doing together with alt-text review, since it changes URLs.
- Create the Google Business Profile, add the same name/address/phone, and collect genuine reviews (then add review markup only with real data).
- Optional visible breadcrumbs on project/journal pages (currently breadcrumb data is in JSON-LD only, to leave the design untouched).
- Consider turning the intro loader off (`NEXT_PUBLIC_DISABLE_PRELOADER=true`) if LCP on mobile matters more than the intro.
- Larger source images for the project covers that are only ~830 px wide.

## Test and build results (this workspace, 2026-12-05)

- `tsc --noEmit`: clean. `eslint`: clean. `next build`: succeeds.
- Playwright: **50 / 50 passing** (28 existing functional tests + 22 new SEO tests covering robots, sitemap, manifest, unique titles, descriptions, canonicals, one `<h1>`, JSON-LD validity, alt attributes).
- Crawl of all 23 sitemap URLs in a browser: HTTP 200, one h1, no heading-level skips, no images without alt, valid JSON-LD on every page, unique titles/descriptions, correct canonicals, **0 console errors**; 23 internal links checked, 0 broken.
- Production-mode check (indexing enabled, `https` domain): `robots.txt` allows `/`, blocks `/admin` and `/api/`, references the sitemap; pages emit `index, follow`; canonical and Open Graph URLs use the configured domain.
- Lighthouse 12 (mobile emulation, local production server, indexing enabled): **SEO 100, Accessibility 100, Best Practices 100** on `/`, `/projects`, `/projects/ruya-cafe`, `/contact`. **Performance 78–81**; CLS 0, TBT 110–200 ms. Simulated-mobile **LCP was ~4.2–4.9 s** — above the 2.5 s target in this lab test (4× CPU throttle on a local machine; the animated intro loader and JS-driven reveals contribute). INP was not measured (needs real-user data from Search Console / CrUX). Treat these as lab numbers, not field results; re-test on the deployed site with PageSpeed Insights.

## Post-deployment checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_ENV=production` and `NEXT_PUBLIC_ALLOW_INDEXING=true` on **production only**; redeploy.
- [ ] Open `/robots.txt` and `/sitemap.xml` on the live domain and check the URLs.
- [ ] View source of the home page: `<meta name="robots" content="index, follow">`, correct canonical, JSON-LD present.
- [ ] Validate schema with the Rich Results Test and <https://validator.schema.org>.
- [ ] Verify the property in Search Console, submit the sitemap, request indexing for key pages.
- [ ] Add the GA4 id and confirm Realtime data.
- [ ] Test sharing a project URL on WhatsApp / LinkedIn / X to confirm the preview image.
- [ ] Confirm the Web3Forms contact form delivers to your inbox from the live domain (restrict the key to your domain in the Web3Forms dashboard).
- [ ] Run PageSpeed Insights on `/`, `/projects` and one project page; review field data after ~28 days.
- [ ] Fill in the "business information still needed" list above and redeploy.
