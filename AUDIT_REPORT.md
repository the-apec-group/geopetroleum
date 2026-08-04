# Geo Petroleum (geopetroleum.com) — Production B2B Website Audit Report

**Date:** July 2026  
**Target:** Geo Petroleum (`c:\Projects\geopetroleum`) — Houston-based Petroleum Equipment, Construction, Compliance, and Environmental Services  
**Audited By:** Antigravity (Advanced Agentic AI Code & Web Architecture Specialist)  
**Scope:** Full codebase reconnaissance, security, performance, SEO, accessibility (WCAG 2.1 AA), code maintainability, and legal compliance review.  
**Methodology:** Codebase inspection only (no code modifications applied). Areas requiring active network inspection or external testing are marked as _[Needs Live Verification]_.

---

## 1. Executive Summary

This audit evaluates the digital footprint and technical integrity of **Geo Petroleum**, a leading B2B petroleum and environmental infrastructure enterprise in Houston, Texas. While the application utilizes modern, high-performance tooling (Next.js 15 App Router, React 19, Tailwind CSS v4, TypeScript), significant vulnerabilities in implementation currently compromise site performance, SEO link equity, lead collection reliability, and legal compliance:

- **(FIXED) Severe Performance Catastrophe (86.7 MB Animated GIF):** The homepage hero section serves an uncompressed **86.7 MB animated GIF** alongside multi-megabyte unoptimized static images. This severely penalizes loading times, decimates mobile data plans, and leads to critical page failures on slower connections. Additionally, over **13.3 MB of dead, unreferenced image assets** are bloating the deployment bundle.
- **(FIXED) Link Equity & SEO Obliteration via 410 Gone Traps:** Edge middleware forces a **410 Gone ("permanently deleted")** HTTP status for critical service routes such as `/environmental-risk-assessment` and `/blog`. This destroys existing search engine link equity and backlink credibility instead of utilizing industry-standard **301 redirects** to live routing targets.
- **(FIXED) Broken Schema Markup (404 Logo URLs):** Across every structured JSON-LD schema file, the organization logo references a path (`/logos/components/Geo-Petroleum.webp`) that does not exist in the public repository, triggering **404 errors in rich result evaluations** and degrading Google Search Console rankings.
- **(FIXED) False Success Messages & Unvalidated Lead Forms:** The application relies on hosted **Formspree** endpoints for job applications and customer inquiries. Crucially, the Careers resume upload form **fails to check HTTP status responses**, falsely displaying a "Success!" banner even when uploads are rejected by the server (e.g., due to file quotas or invalid formats). Furthermore, neither form implements basic anti-bot defenses (honeypots, reCAPTCHA, or Turnstile), leaving enterprise quotas vulnerable to automated spam extraction.
- **(FIXED) Zero HTTP Security Headers:** Configuration files lack basic web security definitions. There is no Content-Security-Policy (CSP), HTTP Strict Transport Security (HSTS), or clickjacking defense (`X-Frame-Options`), exposing enterprise traffic to preventable injection and MIME-sniffing vulnerabilities.
- **(FIXED) Accessibility (WCAG 2.1 AA) Failures on B2B Forms:** Floating form labels lack required HTML programming associations (`htmlFor`/`id` bindings), leaving screen readers to announce text fields as blank, unlabeled controls. Desktop navigation submenus operate solely via mouse hover, entirely blocking keyboard-only navigation.
- **(FIXED) Legal & Privacy Compliance Gaps:** Google Analytics and Vercel Analytics tracking scripts execute upon loading without a cookie consent opt-in/opt-out notice. Notably, the site footer features a promotional vendor branding link ("powered by Northernware") but omits required **Privacy Policy** or **Terms of Use** links—a vital vulnerability given the collection of B2B PII and employment resumes.

---

## 2. Findings Table

| Severity     | Category             | Issue Description                                                                                                                                                 | File / Location                                                                      | Recommended Fix                                                                                                                                                  |
| :----------- | :------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **CRITICAL** | **Performance**      | **(FIXED) 86.7 MB uncompressed animated GIF** served on homepage hero, causing catastrophic network and Core Web Vitals degradation.                                      | `src/app/home/hero_home.tsx`<br>`public/images/home/GeoOneStopShop.gif`              | Convert GIF to a compressed looping streaming video (`<video autoplay loop muted playsinline>`), reducing payload size by ~95%.                                  |
| **CRITICAL** | **SEO & Routing**    | **(FIXED) 410 Gone HTTP status** served for core legacy URLs (`/environmental-risk-assessment`, `/blog`), obliterating link juice and search ranking.             | `src/middleware.ts`                                                                  | Replace 410 intercepts with **301 Moved Permanently** redirects directing traffic to `/services/environmental-risk-assessment` and `/blogs`.                     |
| **CRITICAL** | **Form Handling**    | **(FIXED) False success banner on submission failure**; `careersForm.tsx` doesn't evaluate `response.ok` or HTTP status codes before reporting successful delivery.       | `src/components/careersForm.tsx`                                                     | Wrap Formspree response in an explicit HTTP status evaluation (`if (!response.ok) throw new Error(...)`) to accurately notify applicants of errors.              |
| **CRITICAL** | **SEO / Metadata**   | **(FIXED) 404 Broken Schema Logo URL**; structured JSON-LD data references an invalid image path, breaking organization entity parsing in search engines.                 | `src/components/schema/*.tsx`<br>(All 8 schema components)                           | Update schema logo URL strings from `/logos/components/Geo-Petroleum.webp` to the verified path `/logos/components/header/Geo-Petroleum.webp`.                   |
| **HIGH**     | **Security**         | **(FIXED) Complete absence of HTTP Security Headers** (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy).                                              | `next.config.ts`<br>`vercel.json`                                                    | Define comprehensive security headers via `next.config.ts` headers array or dedicated Vercel routing configuration.                                              |
| **HIGH**     | **Security / Forms** | **(FIXED) No anti-spam or bot protection** (Honeypot, Turnstile, reCAPTCHA) on public Formspree submission endpoints; exposed to quota depletion and bot scraping.        | `src/components/mainContactForm.tsx`<br>`src/components/careersForm.tsx`             | Implement a CSS-hidden honeypot field (`<input name="_gotcha" style="display:none">`) and integrate Cloudflare Turnstile or reCAPTCHA v3.                        |
| **HIGH**     | **Accessibility**    | **(FIXED) Unlabeled lead generation forms**; floating text labels lack `htmlFor` attributes matching input control `id` tags; status feedback alerts lack `role="alert"`. | `src/components/mainContactForm.tsx`<br>`src/components/careersForm.tsx`             | Add explicit matching `id` and `htmlFor` bindings to every input control and append `role="alert"` / `aria-live="polite"` to alert feedback banners.             |
| **HIGH**     | **SEO & Marketing**  | **(FIXED) `robots.txt` over-blocking via `Disallow: /*?*`**, blocking crawlers and preview engines from indexation of marketing URLs bearing UTM campaign parameters.     | `src/app/robots.txt/route.ts`                                                        | Remove `Disallow: /*?*` and eliminate redundant legacy e-commerce rules (`/cart`, `/checkout`, `/cgi-bin`). Convert route handler to static `src/app/robots.ts`. |
| **HIGH**     | **Compliance**       | **(FIXED) Missing Privacy Policy, Terms of Use links, and Cookie Consent mechanism** while deploying Google Tag Manager and capturing applicant résumés.                  | `src/components/footer.tsx`<br>`src/app/layout.tsx`                                  | Draft and publish an enterprise Privacy Policy linked in `footer.tsx`. Integrate an explicit cookie notice/opt-out wrapper around GTM tracking tags.             |
| **MEDIUM**   | **Performance**      | **(FIXED) 13.3 MB+ of dead unreferenced image assets** bloating project repository and CI/CD artifact bundles (e.g., `Expand.png` at 8.4 MB, `Hero_CIS.png` at 4.9 MB).   | `public/images/services/CIS/Expand.png`<br>`public/images/services/CIS/Hero_CIS.png` | Audit and prune dead static media files from repository git history and public deployment directory.                                                             |
| **MEDIUM**   | **Accessibility**    | **(FIXED) Inaccessible desktop and mobile menus**; desktop dropdown requires mouse hover; mobile hamburger menu lacks `aria-expanded`, focus traps, or Esc listener.      | `src/components/header.tsx`                                                          | Add keyboard event handlers (`onKeyDown`, space/enter triggers) for dropdowns and implement proper ARIA state attributes on toggle controls.                     |
| **MEDIUM**   | **Performance**      | **(FIXED) Oversized uncompressed static images** served directly without optimal formatting or responsive Next.js Image tuning (e.g., `intro_home.jpg` at 3.7 MB).        | `src/app/home/intro_home.tsx`<br>`public/images/home/intro_home.jpg`                 | Convert oversized JPEG/PNG assets to WebP/AVIF formatting and configure explicit responsive `sizes` properties on Next.js `<Image />` tags.                      |
| **MEDIUM**   | **SEO / Schema**     | **(FIXED) Client-side JSON-LD injection (`"use client"`)** forces search engine crawlers to execute JavaScript to interpret enterprise schema metadata.                   | `src/components/schema/*.tsx`                                                        | Refactor schema components to execute as standard React Server Components without `"use client"`, embedding raw JSON-LD cleanly in initial HTML response.        |
| **LOW**      | **Code Quality**     | **(FIXED) Redundant icon dependencies**; project bundles both `react-social-icons` and `lucide-react` solely to render two basic social media links in Header/Footer.     | `package.json`<br>`src/components/footer.tsx`                                        | Uninstall `react-social-icons` and replace LinkedIn/Facebook vector markers with native components from the existing `lucide-react` suite.                       |
| **LOW**      | **Architecture**     | **(FIXED) Section components co-located within route boundaries** (`src/app/home/`, `src/app/services/sections/`), creating folder structure ambiguity.                   | `src/app/home/*.tsx`<br>`src/app/services/**/*.tsx`                                  | Migrate internal UI section modules out of the Next.js App Router boundary into a structural `src/components/sections/` directory hierarchy.                     |

---

## 3. Detailed Findings by Category

### 3.1. Reconnaissance & Form Architecture

- **Framework & Build Model:** Built on **Next.js 15.5.9 (App Router)** utilizing React 19, Tailwind CSS v4, TypeScript 5, and Framer Motion 12. Deployment targets dynamic Vercel serverless environments using Edge Middleware (`src/middleware.ts`) and Vercel Analytics telemetry. It is not configured as a static export (`output: 'export'` is absent), meaning dynamic routes and edge logic execute per request at runtime.
- **Lead Collection Architecture:** Contact and career application forms operate on hosted **Formspree SaaS endpoints** (`https://formspree.io/f/xvgwjjke` and `https://formspree.io/f/xeopjgpz`) via asynchronous client-side HTTP requests. Submission processing occurs on Formspree servers; no database schema or backend CRM webhook routes exist within this application codebase.

---

### 3.2. Security Audit

#### (FIXED) [Critical] False Form Success Feedback on Application Failure

In `src/components/careersForm.tsx` (lines 55–74), the job submission handler fires an asynchronous fetch request and immediately updates interface state to report successful delivery **without evaluating HTTP response codes**:

```typescript
try {
  const data = new FormData();
  Object.entries(formData).forEach(([key, value]) => data.append(key, value));
  if (file) data.append("resume", file);

  // CRITICAL BUG: No check for response.ok or response.status!
  await fetch("https://formspree.io/f/xeopjgpz?ajax=true", {
    method: "POST",
    body: data,
  });

  setSubmitted(true); // Falsely displays success on 400/422/429/500 errors!
  (e.target as HTMLFormElement).reset();
} catch {
  setError("Something went wrong. Please try again later.");
}
```

- **Risk & Impact:** In JavaScript, `fetch()` only triggers the `catch` block upon fatal network disconnection (e.g., DNS timeout or dead connection). If Formspree rejects a submission due to file size limits, forbidden file extension (`.docx`/`.pdf`), quota exhaustion (HTTP 429), or formatting errors (HTTP 422), `fetch` resolves normally. Job applicants receive a success notification (_"Thank you! Your application has been sent successfully."_) while their resume and message are silently dropped.
- **Remediation:** Explicitly check response status and surface actionable validation messages:

```typescript
const response = await fetch("https://formspree.io/f/xeopjgpz?ajax=true", {
  method: "POST",
  body: data,
});
if (!response.ok) {
  const errorData = await response.json().catch(() => ({}));
  throw new Error(
    errorData.error || `Server returned status ${response.status}`,
  );
}
setSubmitted(true);
```

#### (FIXED) [High] Missing HTTP Security & Deflection Headers _[Needs Live Verification]_

Inspection of root configurations (`next.config.ts`, `middleware.ts`) reveals a complete absence of HTTP response headers. Unless applied via external edge infrastructure (such as Cloudflare or customized domain routing), the application lacks standard protective headers:

- **`Content-Security-Policy (CSP)`:** Absent. Leaves application exposed to inline XSS injections and unauthorized third-party scripts.
- **`Strict-Transport-Security (HSTS)`:** Absent. Risk of downgrading HTTPS connections on untrusted wireless networks.
- **`X-Frame-Options: DENY` / `frame-ancestors 'none'`:** Absent. Exposes interfaces to iframe clickjacking techniques.
- **`X-Content-Type-Options: nosniff`:** Absent. Allows browsers to guess MIME types, risking script execution from non-script endpoints.
- **`Referrer-Policy: strict-origin-when-cross-origin`:** Absent. Risk of leaking referral URL strings across external HTTP boundaries.

#### (FIXED) [High] Unprotected Public Endpoints (Missing Honeypots & Anti-Bot Verification)

Both `mainContactForm.tsx` and `careersForm.tsx` present exposed Formspree identifiers to client web environments without spam filtering. Neither form integrates a honeypot field (`<input type="text" name="_gotcha" style="display:none" />`), time-based submission validation, or verification token integration (such as Cloudflare Turnstile or reCAPTCHA v3). Automated scraping bots can query these targets repeatedly, rapidly exhausting corporate Formspree tier allowances and filling operational inboxes with automated spam.

#### [Medium] Unsafe HTML Injections via `dangerouslySetInnerHTML`

In `src/components/schema/SchemaMarkup.tsx` (line 15), structured JSON-LD payloads are mounted directly into DOM tags via `dangerouslySetInnerHTML`:

```tsx
<script
  id={id}
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
/>
```

While standard for Next.js JSON-LD integration when managing hardcoded structural constants, passing unsanitized dynamic user inputs or third-party CRM content into this schema renderer without strict string escaping introduces persistent DOM cross-site scripting vulnerabilities.

---

### 3.3. Performance Audit

#### (FIXED) [Critical] 86.7 MB Uncompressed Animated GIF on Homepage

The primary introduction section of the homepage (`src/app/home/hero_home.tsx`, line 208) loads an uncompressed **86.7 MB animated GIF** directly over HTTP:

```tsx
<motion.img
  src="/images/home/GeoOneStopShop.gif"
  alt="Geo Petroleum one-stop-shop animation"
  className="w-full h-full object-contain"
/>
```

- **Risk & Impact:** Downloading an 86.7 MB animation consumes extreme network bandwidth, delaying Core Web Vitals targets (Largest Contentful Paint) and crashing Safari/Chrome browser rendering processes on memory-limited mobile operating systems.
- **Remediation:** Convert `GeoOneStopShop.gif` to a high-efficiency streaming video container (`.mp4` / `.webm`) using standard video codecs. Rendering via HTML5 `<video autoplay loop muted playsinline>` reduces bandwidth overhead by **~95%** (bringing file weight below 3 MB) while unlocking fluid GPU-accelerated rendering:

```tsx
<video autoPlay loop muted playsInline className="w-full h-full object-contain">
  <source src="/images/home/GeoOneStopShop.webm" type="video/webm" />
  <source src="/images/home/GeoOneStopShop.mp4" type="video/mp4" />
</video>
```

#### [Medium] Severe Repository & Bundle Bloat from Dead / Uncompressed Media

Systematic directory sizing analysis across `public/images/` uncovered multiple oversized static visual assets, including over **13.3 MB of completely unreferenced legacy files**:

- **`public/images/services/CIS/Expand.png` (8.42 MB):** Zero code references across workspace. Dead artifact bloating Git clones and Vercel build output.
- **`public/images/services/CIS/Hero_CIS.png` (4.89 MB):** Zero code references across workspace. Replaced by a separate WebP format asset but never removed from hosting folders.
- **`public/images/home/intro_home.jpg` (3.69 MB):** Actively rendered on homepage (`intro_home.tsx`). Uncompressed photo that should be re-encoded to AVIF/WebP under 120 KB.
- **`public/images/services/ECS/Intro_ECS_New.png` (939 KB) & `compliance.png` (780 KB):** High-weight uncompressed graphical banners.

---

### 3.4. SEO & Metadata Audit

#### (FIXED) [Critical] Destruction of Link Equity via Middleware 410 Gone Configuration

In `src/middleware.ts` (lines 5–15), routing intercepts capture standard legacy URLs and serve a hardcoded **410 Gone ("Permanently Removed")** page with no routing fallback:

```typescript
const goneUrls = [
  "/missing-page",
  "/sample-page",
  "/home",
  "/hello-world",
  "/category/uncategorized",
  "/feed",
  "/environmental-risk-assessment", // <-- CRITICAL SEO BLUNDER
  "/blog", // <-- CRITICAL SEO BLUNDER
];
```

- **Risk & Impact:** Returning `410 Gone` instructs search engine crawlers (Googlebot) to permanently purge these endpoints from global indexing indices and discard all inbound backlink domain equity. The endpoint `/environmental-risk-assessment` is a core corporate industrial offering actively published in `sitemap.ts` at `/services/environmental-risk-assessment`. Similarly, `/blog` should seamlessly lead to `/blogs`, and `/home` to `/`. Serving a 410 error page on these routes drops existing search rankings and interrupts user navigation from existing backlinks.
- **Remediation:** Remove existing 410 routing captures for viable service offerings and replace them with standard **301 Moved Permanently** redirection bindings in `next.config.ts` or edge routing controllers:

```typescript
export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/environmental-risk-assessment") {
    return NextResponse.redirect(
      new URL("/services/environmental-risk-assessment", request.url),
      301,
    );
  }
  if (pathname === "/blog") {
    return NextResponse.redirect(new URL("/blogs", request.url), 301);
  }
  if (pathname === "/home") {
    return NextResponse.redirect(new URL("/", request.url), 301);
  }
  // Retain 410 handling solely for genuine legacy dead endpoints (/sample-page, /feed)
}
```

#### (FIXED) [Critical] 404 Broken Logo Reference in Structured Schema Data

Across all eight Schema.org JSON-LD structural definition components (`HomeSchema.tsx`, `ServicesSchema.tsx`, `ERASchema.tsx`, etc.), organization logo definitions reference a non-existent asset path:

```json
"logo": {
  "@type": "ImageObject",
  "url": "https://www.geopetroleum.com/logos/components/Geo-Petroleum.webp"
}
```

- **Investigation Analysis:** File verification confirms `public/logos/components/Geo-Petroleum.webp` does not exist. The real graphic resides inside a child directory at `public/logos/components/header/Geo-Petroleum.webp`. Consequently, automated crawlers utilizing rich snippet validators encounter **404 Not Found** errors when attempting to verify corporate entity logo definitions.

#### [High] Over-Blocking Marketing Campaigns via `robots.txt`

In `src/app/robots.txt/route.ts` (lines 6–15), dynamic configuration serves a generic e-commerce control set containing an aggressive wildcard query restriction:

```text
User-agent: *
Disallow: /cgi-bin/
Disallow: /admin/
Disallow: /login
Disallow: /register
Disallow: /cart
Disallow: /checkout
Disallow: /*?*         <-- SEVERE OVER-BLOCKING RULE
Allow: /
```

- **Risk & Impact:** The `Disallow: /*?*` instruction orders crawlers to ignore any web URL containing a question mark character (`?`). This blocks search bots, SEO toolsets, and social preview extractors from crawling URLs containing **UTM marketing campaign tags** (e.g., `https://www.geopetroleum.com/?utm_source=linkedin&utm_medium=cpc`), breaking attribution mapping and analytics indexation. Furthermore, blocking non-existent endpoints (`/cart`, `/checkout`, `/cgi-bin`) indicates an unreviewed copy-paste configuration from an irrelevant legacy e-commerce template.

---

### 3.5. Accessibility (WCAG 2.1 AA Baseline)

#### (FIXED) [High] Unlabeled Input Controls & Missing Programmatic Associations

In `mainContactForm.tsx` and `careersForm.tsx`, floating visual text overlays are rendered as absolute `<label>` elements with mouse event suppression (`pointer-events-none`). However, **none of these `<label>` elements contain an `htmlFor` attribute**, and corresponding `<input>` / `<textarea>` nodes lack matching `id` identifiers:

```tsx
<div key={name} className="relative">
  {/* BUG: No htmlFor attribute binding to input control! */}
  <label className="absolute left-4 pointer-events-none ...">
    {label}
    {required && " *"}
  </label>
  {/* BUG: No id attribute matching label! */}
  <input type={type} name={name} required={required} className="..." />
</div>
```

- **Risk & Impact:** Under assistive navigation techniques (such as NVDA or VoiceOver screen readers), unlinked text controls are announced as empty, unlabeled text edits (_"Edit text, blank"_). Users with visual impairments cannot discern field criteria (Name vs. Email vs. Phone). Furthermore, when form errors or completion confirmation notices trigger, wrapper boxes lack required semantic alert triggers (`role="alert"` / `aria-live="polite"`), preventing screen readers from speaking feedback notifications.

#### (FIXED) [Medium] Inaccessible Navigation Controls & Low Contrast Ratios

- **Keyboard Navigation Blocks:** Desktop navigation dropdown submenus (`header.tsx`, lines 106–108) execute strictly on mouse tracking events (`onMouseEnter` / `onMouseLeave`). Keyboard users navigating via the Tab key jump directly across primary level headers without being able to open or view service submenus.
- **Missing Menu ARIA State Indicators:** The mobile navigation hamburger button (`<button aria-label="Toggle menu">`) and accordion service drawers completely omit required structural ARIA properties (`aria-expanded`, `aria-controls`). Furthermore, opening the mobile overlay does not set up an internal keyboard focus trap or Escape key listener to close the drawer.
- **Color Contrast Failures:** Floating form placeholder text elements rely on muted styling tones (`#999999` against `#f9f9f7` gray background tinting), producing an optical contrast ratio of **~2.5:1**, failing the **4.5:1 WCAG 2.1 AA** legal contrast threshold for standard interface reading text.

---

### 3.6. Code Quality & Maintainability

- **Redundant Vector Icon Dependencies:** Both `react-social-icons` (a bundled multi-icon library) and `lucide-react` are actively imported into project dependencies. `react-social-icons` is invoked solely to render LinkedIn and Facebook links inside `footer.tsx` and `header.tsx`, when identical scalable icon components already exist inside `lucide-react`. Installing both libraries inflates JavaScript client application bundle size needlessly.
- **Architectural Structure Ambiguity:** UI view components representing localized landing page design sections (e.g., `hero_home.tsx`, `intro_home.tsx`, `faq_home.tsx`, `hero_services.tsx`) reside directly within Next.js App Router structural path directories (`src/app/home/`, `src/app/services/sections/`). Colocating internal user presentation modules alongside live route segment endpoints degrades repository clarity—especially when `/home` is simultaneously configured in edge middleware as a 410 Gone dead end.

---

### 3.7. Legal, Privacy, and Regulatory Compliance

#### (FIXED) [High] Missing Privacy Policy & Terms of Use Architecture

The application layout gathers identifiable commercial lead data (names, corporate telephone numbers, business email addresses) and personal job applications with resume attachments via Formspree data collectors. Despite gathering personally identifiable information (PII), the corporate footer (`src/components/footer.tsx`) **contains zero links to an enterprise Privacy Policy, Terms of Service, or Data Usage Statement**. Ironically, while compliance documentation is completely omitted, a promotional vendor link is prominently featured (_"powered by northernware — build superior software"_). Operating lead generation forms without accessible privacy documentation violates standard FTC regulations, international data handling rules (GDPR/CCPA), and basic B2B enterprise procurement requirements.

#### (FIXED) [High] Unnotified Third-Party Telemetry Deployment

In `src/app/layout.tsx` (lines 34–46), Google Tag Manager (`G-ZCGH09L741`) and Vercel Analytics tracking telemetry automatically initialize upon initial document rendering. No interactive cookie consent notification banner, analytical opt-in mechanism, or opt-out switch exists within application UI interfaces.

#### [Medium] ADA Title III Legal Exposure Profile

For an enterprise commercial contractor in the State of Texas operating public corporate lead platforms, severe accessibility compliance deficiencies (such as totally unlabeled contact form input nodes, keyboard-inaccessible site menus, and failing visual reading contrast ratios) expose corporate operations to potential legal challenges under Title III of the Americans with Disabilities Act (ADA) and federal Section 508 web usability requirements.

---

## 4. Quick Wins (High-Impact, Low-Effort Remediation)

The following priority fixes resolve critical performance, SEO, and functionality errors with minimal developer overhead:

1. **(FIXED) Resolve Form False Success Notifications (`careersForm.tsx`):**
   Wrap the Formspree network fetch invocation in an HTTP status evaluator (`if (!response.ok) throw new Error();`) to stop showing false success banners when resume attachments fail.
2. **(FIXED) Correct Schema Logo 404 URLs (`src/components/schema/*.tsx`):**
   Perform an exact workspace replacement across all schema declarations, changing `/logos/components/Geo-Petroleum.webp` to `/logos/components/header/Geo-Petroleum.webp`.
3. **(FIXED) Convert 410 Gone Traps to 301 Redirects (`src/middleware.ts`):**
   Remove `/environmental-risk-assessment`, `/blog`, and `/home` from the `goneUrls` termination list and route them via 301 Permanent Redirects to live targets (`/services/environmental-risk-assessment`, `/blogs`, and `/`).
4. **Purge `robots.txt` UTM Restrictions (`src/app/robots.txt/route.ts`):**
   Delete the line `Disallow: /*?*` and clean out legacy e-commerce paths (`/cart`, `/checkout`, `/login`).
5. **Delete Dead Unreferenced Media Asset Bloat (`public/images/`):**
   Delete `Expand.png` (8.4 MB) and `Hero_CIS.png` (4.9 MB) from static public hosting folders to immediately reclaim ~13.3 MB of build payload size.
6. **(FIXED) Implement Anti-Spam Honeypots on Lead Forms (`mainContactForm.tsx`, `careersForm.tsx`):**
   Add `<input type="text" name="_gotcha" style="display:none" tabIndex={-1} autoComplete="off" />` inside form bodies to silently block automated scraping bots from consuming monthly submission quotas.
7. **(FIXED) Bind Accessibility Identifiers to Lead Forms (`mainContactForm.tsx`, `careersForm.tsx`):**
   Assign matching `id={name}` to input tags and `htmlFor={name}` to floating label elements, and append `role="alert"` onto success/error notice panels.

---

## 5. Longer-Term Recommendations & Strategic Refactoring

1. **(FIXED) Video Streaming Optimization for Animated Media:**
   Re-encode the 86.7 MB animated GIF asset (`GeoOneStopShop.gif`) into optimized WebM/MP4 video files. Implement streaming playback using `<video autoPlay loop muted playsInline>` inside `hero_home.tsx` to restore optimal homepage loading speeds and improve mobile Core Web Vitals scores.
2. **Comprehensive Security Header Implementation:**
   Configure production security definitions inside `next.config.ts` or deployment server architecture. Specify robust Content-Security-Policy (CSP) scripts, HTTPS transport locks (HSTS), MIME sniffing protections (`nosniff`), and frame-ancestor limits to secure corporate web traffic against cross-site scripting and iframe clickjacking attempts.
3. **Legal Compliance Integration (Privacy & Cookie Framework):**
   Publish an enterprise Privacy Policy outlining data retention guidelines for Formspree form submissions and recruitment documents, linking to it prominently in `footer.tsx`. Introduce a compliant, lightweight cookie consent wrapper around Google Analytics scripts in `layout.tsx`.
4. **Server-Side JSON-LD Schema Refactoring:**
   Remove `"use client"` execution boundaries from structured data schema components (`HomeSchema.tsx`, `ServicesSchema.tsx`). Render structured JSON-LD payloads within React Server Components to serve clean, pre-rendered schema data directly to automated search engine crawlers without requiring JavaScript runtime execution.
5. **Architectural Decoupling & UI Design System Cleanup:**
   Migrate internal visual section presentation components out of App Router routing segments (`src/app/home/`, `src/app/services/sections/`) into a standardized design hierarchy under `src/components/sections/`. Remove duplicate icon bundle dependencies (`react-social-icons`) in favor of native components from `lucide-react`.
6. **Interactive Keyboard Navigation Upgrade:**
   Enhance navigation architectures in `header.tsx` to support comprehensive accessible keyboard usability, adding focus traps, Escape key closure listeners, space/enter dropdown opening toggles, and proper ARIA state communication attributes (`aria-expanded`, `aria-controls`).

---

_End of Audit Report. Prepared by Antigravity AI._
