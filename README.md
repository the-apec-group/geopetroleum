# Geo Petroleum

Corporate and B2B lead-generation website for **Geo Petroleum** (`geopetroleum.com`), a subsidiary of **The APEC Group** headquartered in Houston, Texas. Showcases environmental risk assessment (Phase I/II/III ESA), UST environmental compliance & remediation, retail fuel canopy imaging solutions, technical resources, careers, and inquiry channels.

## Tech Stack

* **Next.js 16.4** (App Router & Turbopack) — Static & server-rendered React architecture with route-level Open Graph image generation (`next/og`).
* **React 19.3** — Server-first component model with targeted interactive client islands.
* **Tailwind CSS v4** — Utility-first styling configured via `@tailwindcss/postcss`.
* **TypeScript 5** — Strict static type checking across routes, API handlers, and JSON-LD schemas.
* **Framer Motion** — Declarative animations using RSC-compatible `framer-motion/client` primitives.
* **Lucide React** — Lightweight SVG iconography.
* **Vercel Analytics & Speed Insights** (`@vercel/analytics`, `@vercel/speed-insights`) — B2B conversion event tracking and real-user Core Web Vitals monitoring.

## Getting Started

### Prerequisites

* Node.js 20+
* npm

### Installation

```bash
npm install
```

### Environment Variables

The site runs locally out of the box with no required environment variables. Optional server-side overrides can be placed in `.env.local`:

```env
# Optional Formspree endpoint overrides for server-side form handlers
FORMSPREE_MAIN_CONTACT_URL=https://formspree.io/f/<your-contact-form-id>
FORMSPREE_CAREERS_URL=https://formspree.io/f/<your-careers-form-id>?ajax=true
```

### Development & Verification

```bash
# Start local development server (http://localhost:3000)
npm run dev

# Type-check and lint
npx tsc --noEmit
npm run lint

# Build and serve production bundle locally
npm run build
npm run start
```

## Project Structure

* `src/app/` — Next.js App Router pages (`services/`, `blogs/`, `glossary/`, `careers/`, `contact/`, `developers/`, `privacy-policy/`, `terms-of-use/`), OpenAPI 3.1 route (`openapi.json/`), metadata routes (`robots.txt/`, `sitemap.ts`, `manifest.ts`), and dynamic `opengraph-image.tsx` cards.
* `src/app/api/` — Server-side Route Handlers (`/api/llm`, `/api/contact`, `/api/careers`) with structured JSON error responses, IP rate limiting, honeypot filtering, field validation, and resume file magic-byte verification.
* `src/components/` — Shared layout, tracked CTA links, interactive forms, accessible carousels, and structured JSON-LD schema components (`src/components/schema/`).
* `src/data/` — Typed content modules for blog articles (`blogs.ts`) and environmental/petroleum glossary terms (`glossary.ts`).
* `src/lib/` — Server utilities (`rateLimit.ts`, `ogCard.tsx`, `markdownNegotiation.ts`).
* `src/proxy.ts` — Next.js 16 request proxy handling `Accept: text/markdown` content negotiation, structured JSON API `404`s, legacy `301`/`410` URL routing, and response headers.
* `public/` — Optimized `.webp` imagery, hero video & poster, favicons, and AI crawler indexes (`llms.txt`, `llms-full.txt`).
* `.github/workflows/ci.yml` — Automated GitHub Actions typecheck and ESLint gate on pushes and pull requests.

## Deployment

Deployed on **Vercel**. Pushing or merging to `main` triggers an automated production build (`next build`).
---

## Enterprise Handover & Emergency Continuity

> **Bus Factor = 1 Continuity Appendix** — Preserved original documentation above; added quick operational recovery details below for **Enterprise** (`/docs`).

- **GitHub Org / Repo:** https://github.com/the-apec-group/geopetroleum (Branch: `main`)
- **Hosting / Rollback:** Deployed on Vercel (`graphics02s-projects`). To roll back a bad release immediately, use **Enterprise → Overview → Vercel Deployment Radar → Rollback** or **Vercel → Deployments → Instant Rollback**.
- **Admin Logins:** Check **Enterprise → Admin Vault** (`/vault`) for any admin portal, database, or third-party credentials (requires the offline Vault Master Passphrase).
- **Uptime & Security:** Monitored automatically via **Enterprise → Traffic & Security** (`/security`) and **Incidents** (`/incidents`).
- **Additional Env Var Keys Detected in Code (Values stored in Vercel / `.env.local`):** `FORMSPREE_CAREERS_ID`, `FORMSPREE_CONTACT_ID`
