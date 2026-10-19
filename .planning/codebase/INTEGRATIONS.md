# Integrations

**Architecture Mapping Date:** 2026-10-19  
**Repository:** `AstronautGuy/DevfinityFrontend`  
**Root Path:** `e:\work\DevfinityFrontend`  
**Active Production Branch:** `prod`  
**Canonical Domain:** `https://devfinity.net`  
**Founders & Key Authors:** Devansh & Heena

---

## 1. External APIs & Third-Party Services

### Web3Forms Contact Submission Pipeline
- **Endpoint:** `https://api.web3forms.com/submit`
- **Implemented In:** [`src/app/api/contact/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/contact/route.ts)
- **Client Invocation:** [`src/components/StudioContactForm.tsx`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx) and [`src/components/ConnectFormWizard.tsx`](file:///e:/work/DevfinityFrontend/src/components/ConnectFormWizard.tsx).
- **Environment Variable:** `WEB3FORMS_KEY` (configured in [`.env.local`](file:///e:/work/DevfinityFrontend/.env.local)).
- **Payload Schema:**
  - `access_key`: Token authenticating the request.
  - `name`: Submitter's full name.
  - `email`: Submitter's validated email address.
  - `capacity`: Budget or system capacity selection.
  - `scopes`: Service categories (e.g., Enterprise Platform, Full-Stack Architecture).
  - `message` / `briefing`: Detailed project requirement briefing.
  - `subject`: `[SYSTEM_INTAKE] New Pipeline from {name}`.
  - `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`: Campaign attribution data.
- **Offline / Local Fallback Mode:** When `WEB3FORMS_KEY` is missing or upstream network is unreachable (local development / offline testing), the route catches errors gracefully, logs the payload to console with `[MAIL_FALLBACK]`, and returns an HTTP 200 response with simulated delivery status to prevent user interface crashes.

---

## 2. Analytics, Ad Attribution & Compliance Integrations

### Google Tag Manager & Consent Mode v2
- **Package:** `@next/third-parties/google` (`16.2.9`).
- **Container ID:** `GTM-KF9WSQZ2`.
- **Implementation:**
  - `<GoogleTagManager gtmId="GTM-KF9WSQZ2" />` mounted in [`src/app/layout.tsx`](file:///e:/work/DevfinityFrontend/src/app/layout.tsx).
  - `<noscript>` iframe fallback mounted immediately inside `<body>` for non-JS user agents.
- **Consent Mode v2 Defaults:** Initialized before GTM in `<head>` via inline script:
  - `ad_storage: 'denied'`
  - `ad_user_data: 'denied'`
  - `ad_personalization: 'denied'`
  - `analytics_storage: 'denied'`
  - `wait_for_update: 500`
- **Dynamic Consent Updates:** [`src/components/CookieConsentBanner.tsx`](file:///e:/work/DevfinityFrontend/src/components/CookieConsentBanner.tsx) invokes `gtag('consent', 'update', ...)` and pushes a `consent_update` event to `window.dataLayer`.
- **Custom Conversion Events:** Form submission in [`src/components/StudioContactForm.tsx`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx) pushes `{ event: "lead_form_submitted" }` to `window.dataLayer` immediately upon HTTP 200 API response.

### Ahrefs Web Analytics
- **Script URL:** `https://analytics.ahrefs.com/analytics.js`
- **Data Key:** `hfZxB5X2kFg74set9raPsA`
- **Implementation:** Asynchronous `<script>` tag in [`src/app/layout.tsx`](file:///e:/work/DevfinityFrontend/src/app/layout.tsx).
- **Security:** CSP directives in [`next.config.ts`](file:///e:/work/DevfinityFrontend/next.config.ts) explicitly allow `script-src`, `img-src`, and `connect-src` to `https://analytics.ahrefs.com`.

### Vercel Platform & Analytics
- **Package:** `@vercel/analytics/next` (`^2.0.1`).
- **Implementation:** `<Analytics />` mounted in [`src/app/layout.tsx`](file:///e:/work/DevfinityFrontend/src/app/layout.tsx) for Real User Monitoring (RUM) and Core Web Vitals tracking.
- **Platform Metadata:** `.vercel/` directory and `.env.local` secrets (`VERCEL_OIDC_TOKEN`).

### Client-Side UTM Ad Attribution
- **Hook:** [`src/hooks/useUtmCapture.ts`](file:///e:/work/DevfinityFrontend/src/hooks/useUtmCapture.ts).
- **Mechanism:** Parses `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` from URL query parameters and persists them across navigation in `sessionStorage` (`devfinity_utm_attribution`). Attached to contact form submissions.

---

## 3. Dynamic Edge Media & Structured Data (SEO / GEO)

### Dynamic Edge OpenGraph Cards (`@vercel/og`)
- **Runtime:** Edge Runtime (`export const runtime = "edge"`).
- **Endpoints:**
  - Root: [`src/app/opengraph-image.tsx`](file:///e:/work/DevfinityFrontend/src/app/opengraph-image.tsx) (Generates 1200x630px high-contrast studio banner with radial background, badge, and brand typography).
  - Editorial Articles: [`src/app/insights/[slug]/opengraph-image.tsx`](file:///e:/work/DevfinityFrontend/src/app/insights/[slug]/opengraph-image.tsx) (Dynamically extracts article title, category, and read time from [`src/data/insightsData.ts`](file:///e:/work/DevfinityFrontend/src/data/insightsData.ts)).
- **Geometry Defaults:** Shared configurations in [`src/data/openGraphDefaults.ts`](file:///e:/work/DevfinityFrontend/src/data/openGraphDefaults.ts).

### Schema.org Microdata & JSON-LD Entity Graphs
1. **Organization / ProfessionalService / LocalBusiness Graph:**
   - **File:** [`src/app/layout.tsx`](file:///e:/work/DevfinityFrontend/src/app/layout.tsx) (`@id: https://devfinity.net/#agency`).
   - **Attributes:** Founders Devansh & Heena, GeoCoordinates (`22.3072, 73.1812`), PostalAddress (Vadodara, Gujarat, IN), Wikipedia knowledge associations (`TypeScript`, `ERP`, `Next.js`, `PostgreSQL`, `Aerospace Telemetry`, `Cybersecurity Protocols`).
2. **WebPage Entity Graph:**
   - **File:** [`src/app/layout.tsx`](file:///e:/work/DevfinityFrontend/src/app/layout.tsx) (`@id: https://devfinity.net/#webpage`).
3. **FAQPage Entity Graph:**
   - **File:** [`src/components/AccordionFAQ.tsx`](file:///e:/work/DevfinityFrontend/src/components/AccordionFAQ.tsx).
   - **Attributes:** Injects structured Question & Answer entities for Generative Engine Optimization (GEO).
4. **TechArticle Entity Graph:**
   - **File:** [`src/app/insights/[slug]/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/insights/[slug]/page.tsx).
   - **Attributes:** Headline, description, author objects for Devansh & Heena, datePublished, dateModified, and publisher reference.

---

## 4. Internal Application Endpoints & Routes

| Endpoint | Method | File Path | Description | Validation & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `/api/contact` | `POST` | [`src/app/api/contact/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/contact/route.ts) | Receives project intake inquiries, attaches UTM data, and delivers to Web3Forms | Zod schema validation; local console fallback simulation when offline |

---

## 5. UI Libraries & External Presentation Links

- **GSAP Suite:** Registered in [`src/components/GSAPProvider.tsx`](file:///e:/work/DevfinityFrontend/src/components/GSAPProvider.tsx) with `ScrollTrigger` (`ignoreMobileResize: true`).
- **Three.js WebGL:** Scene rendering in [`src/components/Bespoke3DStudioCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/Bespoke3DStudioCanvas.tsx) and [`src/components/HeroFloating3D.tsx`](file:///e:/work/DevfinityFrontend/src/components/HeroFloating3D.tsx).
- **External Web Presence Links:**
  - GitHub: [`src/components/Footer.tsx`](file:///e:/work/DevfinityFrontend/src/components/Footer.tsx)
  - Twitter / X: [`src/components/Footer.tsx`](file:///e:/work/DevfinityFrontend/src/components/Footer.tsx)
  - LinkedIn: [`src/components/Footer.tsx`](file:///e:/work/DevfinityFrontend/src/components/Footer.tsx)
- **Community Leadership Links:**
  - Google Developer Group (GDG) Baroda DevFest 2025: [`src/components/CommunityLeadershipSection.tsx`](file:///e:/work/DevfinityFrontend/src/components/CommunityLeadershipSection.tsx)
  - IIT Bombay Techfest Cozmoclench Robotics: [`src/components/CommunityLeadershipSection.tsx`](file:///e:/work/DevfinityFrontend/src/components/CommunityLeadershipSection.tsx)
