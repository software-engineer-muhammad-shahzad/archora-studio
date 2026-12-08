# The Fine Arch

A premium architecture & interior-design portfolio website built with **Next.js 16 (App Router, Cache Components)**, **TypeScript**, **Tailwind CSS v4**, **Motion (Framer Motion)**, **GSAP + ScrollTrigger**, **Lenis**, **React Hook Form + Zod**, and an optional **Supabase** back end.

> **Content status.** The five projects (a DHA Karachi residence, Soneri Bank, Rüya Café, Halan Microfinance Bank and a UBL branch facade) use the studio's own renders. The journal articles, testimonials, statistics and team roles are still placeholders — replace them before launch. Project `year`/`area` are optional and currently blank.

## Features

| Area | Highlights |
| --- | --- |
| Pages | Home, About, Services, Projects (filter + search), Project detail (`/projects/[slug]`), Contact, Journal, Article detail (`/journal/[slug]`), custom 404 |
| Animation | Lenis smooth scroll driven by GSAP's ticker, ScrollTrigger parallax / pinned horizontal showcase / scrubbed timeline, Motion for component transitions, masked reveals, staggered text, magnetic buttons, custom cursor, route curtain transitions, intro loader, scroll-progress bar, animated counters |
| Theme | Light / dark / system, persisted, no flash (inline pre-paint script), smooth colour transition |
| Accessibility | Semantic landmarks, skip link, focus-trapped menu & lightbox, keyboard carousel, ARIA states, `prefers-reduced-motion` honoured everywhere (Lenis off, transforms off, plain text), no hover-only interactions |
| SEO | Metadata API, dynamic OG/Twitter, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD (Organization, WebSite, CreativeWork, BreadcrumbList, BlogPosting, Service list) |
| Marketing | Contact + consultation form (validated client & server), WhatsApp, Instagram, mailto/tel, Google Maps embed, GA4 via env |
| Admin | `/admin` — authentication, CRUD for projects / journal / testimonials / categories, image upload, publish/unpublish, featured projects, inquiries inbox |

## Getting started

```bash
npm install
cp .env.example .env.local     # then edit
npm run dev                    # http://localhost:3000
```

Requirements: Node 20.9+ (tested on Node 24), npm.

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `npm test` | Playwright end-to-end tests (builds and serves the app on port 3100, desktop + mobile) |
| `npm run logo:process` | Rebuild the theme-able logo masks from `public/brand/logo-original.jpg` |

First-time Playwright setup: `npx playwright install chromium`.

## Configuration

Everything is driven by environment variables — see [`.env.example`](.env.example) and [`src/config/site.ts`](src/config/site.ts).

* **Business details** – `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_STUDIO_ADDRESS`, social URLs.
* **Google Maps** – set `NEXT_PUBLIC_MAP_QUERY` to an address or `lat,lng`. (Uses the key-less embed.)
* **Analytics** – set `NEXT_PUBLIC_GA_ID` (`G-XXXXXXXXXX`). Nothing loads when it is empty. Add a consent banner where the law requires one.
* **Site URL and indexing** – see below.

### Production SEO variables

| Variable | Production value | What it controls |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.thefinearch.com` | Origin for canonical URLs, Open Graph URLs, JSON-LD and the sitemap. No trailing slash. Falls back to this value when unset. |
| `NEXT_PUBLIC_SITE_ENV` | `production` | `robots.txt`. Any other value, or unset, gives `Disallow: /`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` | The robots meta tag on pages. Unless it is `true`, with an https production URL, pages are `noindex`. |

Set all three on the **production host only** (not preview, development or `.env.local`). They are baked in at build time, so **redeploy after changing them**. Indexing needs both `NEXT_PUBLIC_SITE_ENV` and `NEXT_PUBLIC_ALLOW_INDEXING`.

## Contact form & spam protection

`POST /api/contact` validates with the same Zod schema as the browser, then applies: same-origin check, per-IP rate limit (5 / 10 min), a hidden **honeypot** field, and a minimum-fill-time check. Valid enquiries are stored (Supabase `inquiries` table, or the local demo store) and, if `RESEND_API_KEY` + `CONTACT_TO_EMAIL` are set, emailed. If `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is set, the browser also relays each validated enquiry to your inbox through Web3Forms (its free plan rejects server-side calls). The key is public by design; restrict it to your domain in the Web3Forms dashboard.

**It never fakes success.** With no storage backend (production build, no Supabase, no `ENABLE_LOCAL_STORE`) the API returns `503` and the form shows an error with email/WhatsApp fallbacks.

> The rate limiter is in-memory (per server instance). On serverless hosting, swap `src/lib/rate-limit.ts` for Upstash Redis / Vercel KV for strict limits, and consider adding Cloudflare Turnstile or reCAPTCHA.

## Admin dashboard

Visit `/admin`. It is `noindex`, and every page **and** Server Action calls `requireAdmin()` server-side.

### Option A — Local demo mode (no Supabase)

1. In `.env.local` set `ADMIN_PASSWORD` (long & random) and `ADMIN_SESSION_SECRET` (`openssl rand -hex 32`).
2. `npm run dev`, sign in at `/admin/login`.

Data is written to `.data/store.json` and uploads to `public/uploads/` (both git-ignored). This is **for development/demos only** — serverless filesystems are read-only/ephemeral. Production builds refuse the local store unless `ENABLE_LOCAL_STORE=true`.

### Option B — Supabase (recommended for production)

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor. It creates `content_items` and `inquiries`, **enables Row Level Security** (public may read *published* content only; inquiries are never publicly readable), and creates the public `media` storage bucket.
3. Authentication → Users → add the admin user(s) with email + password.
4. Set in your environment:
   ```
   NEXT_PUBLIC_SUPABASE_URL=…
   NEXT_PUBLIC_SUPABASE_ANON_KEY=…
   SUPABASE_SERVICE_ROLE_KEY=…      # server only — never expose
   ADMIN_EMAILS=you@studio.com      # allow-list of admin emails
   ```
5. Sign in at `/admin/login` with a Supabase user whose email is in `ADMIN_EMAILS`.

The service-role key is only imported in server-only modules (`src/services/supabase.ts`, `src/lib/env.ts` use `server-only`). Admin sessions expire with the Supabase access token (~1 h by default); sign in again when prompted.

### How content works

Until you edit anything, the site serves the seed content in `src/data/*`. The first time you create/edit/delete an item in the admin, that collection's seed is copied into the store so you can manage it. Public reads are cached (`'use cache'`, tagged per collection) and are expired instantly when an admin saves (`updateTag`).

## Replacing content

* **Photography** – project images live in `public/images/projects/` (or upload via the admin) and are referenced from `src/data/projects.ts`. For remote images add the host to `images.remotePatterns` in `next.config.ts` (Supabase Storage is pre-configured when its URL env var is set).
* **Stats, team, copy** – `src/config/stats.ts`, `src/app/(site)/about/page.tsx`, `src/data/*`.
* **Fonts** – Cormorant Garamond + Inter via `next/font/google` in `src/app/layout.tsx`.

## Project structure

```
src/
  app/            routes: (site)/ public pages, admin/, api/contact, sitemap, robots
  components/     layout/ sections/ ui/ animations/ projects/ forms/ admin/
  config/         site, stats, admin collection definitions
  data/           seed content (demo)
  hooks/ lib/     utilities, auth, validation, GSAP registration, rate limiting
  services/       content (cached reads), store (Supabase | local), supabase clients
  types/
supabase/schema.sql   database, RLS, storage
tests/                Playwright specs
scripts/              logo processing
```

### Animation architecture

* **Lenis** is the only scroller; it is ticked by `gsap.ticker` and feeds `ScrollTrigger.update`, so all libraries share one RAF loop.
* **GSAP** owns scroll-scrubbed work (hero/image parallax, pinned horizontal showcase, timeline line). **Motion** owns enter/exit/hover/layout work. They never animate the same property on the same element.
* All GSAP setup uses `useGSAP` + `gsap.matchMedia()` so tweens/ScrollTriggers are reverted on unmount and automatically disabled for reduced motion; mobile gets a native swipe/snap row instead of the pinned scroller.

## Deployment (Vercel)

1. Push to GitHub and import the repo in Vercel (framework preset: Next.js).
2. Add the environment variables from `.env.example` (for the Production environment, at minimum the three [production SEO variables](#production-seo-variables); plus Supabase + `ADMIN_EMAILS` for the admin and enquiry storage).
3. Deploy and add your domain. Redeploy after changing any `NEXT_PUBLIC_*` variable.

Other Node hosts: `npm run build && npm start`.

## Known behaviours & limitations

* **Unknown project/article slugs** stream the page shell before the not-found check (Cache Components), so the HTTP status is `200` with the 404 UI and an automatically injected `noindex`. Truly unmatched URLs return a real `404`. Sitemaps only list real pages.
* **Admin uploads** accept JPEG/PNG/WebP/AVIF up to 8 MB. Images are served as uploaded (Next/Image optimises on request).
* **Admin editing UI** is deliberately simple (forms, no drag-and-drop ordering or rich text).
* Lighthouse figures were not measured in this build — run Lighthouse against `npm run build && npm start` before launch.

## SEO

See [SEO_SETUP.md](SEO_SETUP.md) for the SEO implementation, required environment variables, Google Search Console / GA4 setup and the post-deployment checklist. Search engines are blocked until the [production SEO variables](#production-seo-variables) are set.
