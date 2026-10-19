# Tech Stack

**Architecture Mapping Date:** 2026-10-19  
**Repository:** `AstronautGuy/DevfinityFrontend`  
**Root Path:** `e:\work\DevfinityFrontend`  
**Active Production Branch:** `prod`  
**Canonical Domain:** `https://devfinity.net`  
**Founders & Key Authors:** Devansh & Heena

---

## 1. Languages & Runtime

- **TypeScript:** `^5.0.0` — Strict compile-time type verification enabled (`strict: true` in [`tsconfig.json`](file:///e:/work/DevfinityFrontend/tsconfig.json), targeting ES2017 with DOM/ESNext libs).
- **Node.js Runtime:** Bundler module resolution (`bundler`) with JSX preserved for Next.js compilation.
- **Package Manager:** `pnpm@11.8.0` with workspace manifest ([`pnpm-workspace.yaml`](file:///e:/work/DevfinityFrontend/pnpm-workspace.yaml), [`pnpm-lock.yaml`](file:///e:/work/DevfinityFrontend/pnpm-lock.yaml)).

---

## 2. Core Frameworks & Routing

- **Next.js:** `16.2.9` — Next.js App Router utilizing React Server Components (RSC) and Turbopack compiler (`next dev --turbopack`, `next build --turbopack`).
- **React & React DOM:** `19.1.0` — React 19 architecture with modern hooks, server component streaming, and form lifecycle support.
- **Next.js 16 Proxy Network Boundary:** [`src/proxy.ts`](file:///e:/work/DevfinityFrontend/src/proxy.ts) — Modern request interception boundary replacing deprecated middleware conventions.
- **Dynamic Edge OpenGraph:** `next/og` (`ImageResponse`) via `@vercel/og` running on Vercel Edge Runtime for root ([`src/app/opengraph-image.tsx`](file:///e:/work/DevfinityFrontend/src/app/opengraph-image.tsx)) and dynamic editorial articles ([`src/app/insights/[slug]/opengraph-image.tsx`](file:///e:/work/DevfinityFrontend/src/app/insights/[slug]/opengraph-image.tsx)).

---

## 3. Styling & Studio Design System

- **Tailwind CSS:** `^4.0.0` — PostCSS pipeline binding via `@tailwindcss/postcss` in [`postcss.config.mjs`](file:///e:/work/DevfinityFrontend/postcss.config.mjs), imported in [`src/app/globals.css`](file:///e:/work/DevfinityFrontend/src/app/globals.css).
- **Design Aesthetic:** "Light Mode Plus" glassmorphic studio aesthetic:
  - Baseline canvas: `#FAFAFA` with subtle radial dot matrix (`.bg-radial-dots`).
  - Translucent surfaces: Glass cards (`.glass-card`), frosted sticky panels (`.glass-panel`).
  - High-contrast typography: `#0F172A` text on light backgrounds.
  - WCAG 2.1 AA focus rings: `outline: 2px solid #0A84FF` with `2px` offset.
- **CSS Theme Tokens:** Configured with `@theme inline` in [`src/app/globals.css`](file:///e:/work/DevfinityFrontend/src/app/globals.css) with CSS custom variables for primary, ring, card, border, and secondary values.
- **Animation Utilities:** `tw-animate-css` (`^1.3.8`) for Tailwind utility keyframe animations.
- **Typography:**
  - Google Font `Outfit` (`--font-outfit`) for display and editorial headers.
  - Google Font `JetBrains_Mono` (`--font-jetbrains-mono`) for technical labels, code snippets, and telemetry data.

---

## 4. 3D Graphics, WebGL & Creative Motion

- **Three.js WebGL Engine:**
  - `three`: `^0.186.1` & `@types/three`: `^0.186.0`.
  - Interactive bespoke 3D WebGL studio canvas in [`src/components/Bespoke3DStudioCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/Bespoke3DStudioCanvas.tsx) (Icosahedron core, Dodecahedron wireframe cage, orbiting compute nodes, point lights).
  - Floating 3D viewport in [`src/components/HeroFloating3D.tsx`](file:///e:/work/DevfinityFrontend/src/components/HeroFloating3D.tsx) and interactive particle field in [`src/components/ParticleMeshCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/ParticleMeshCanvas.tsx).
- **GSAP Animation Suite:**
  - `gsap`: `^3.15.0`.
  - `@gsap/react`: `^2.1.2` — React hook integration (`useGSAP`) with container scoping and `contextSafe` event listeners.
  - `ScrollTrigger` plugin registered globally in [`src/components/GSAPProvider.tsx`](file:///e:/work/DevfinityFrontend/src/components/GSAPProvider.tsx).
- **Confetti Effects:** `canvas-confetti` (`^1.9.4`) & `@types/canvas-confetti` (`^1.9.0`) for celebratory feedback on contact submission in [`src/components/StudioContactForm.tsx`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx).

---

## 5. UI Components & Accessibility Primitives

- **Component Primitives (shadcn/ui):**
  - Configuration in [`components.json`](file:///e:/work/DevfinityFrontend/components.json) (`new-york` style, Lucide icons, `@/components/ui`).
  - Headless Radix UI: `radix-ui` (`^1.6.0`).
  - Variant Builder: `class-variance-authority` (`^0.7.1`).
  - Class Name Merging: `clsx` (`^2.1.1`) and `tailwind-merge` (`^3.3.1`) encapsulated in [`src/lib/utils.ts`](file:///e:/work/DevfinityFrontend/src/lib/utils.ts).
- **Icons:** `lucide-react` (`^0.544.0`) and `lucide` (`^0.544.0`).

---

## 6. Forms, Attribution & Validation

- **Form Management:** `react-hook-form` (`^7.79.0`) and controlled React state patterns.
- **Validation Engine:** `zod` (`^4.4.3`) for client and server-side request schema verification.
- **Resolver Bridge:** `@hookform/resolvers` (`^5.4.0`) linking React Hook Form with Zod schemas.
- **UTM Attribution Hook:** [`src/hooks/useUtmCapture.ts`](file:///e:/work/DevfinityFrontend/src/hooks/useUtmCapture.ts) capturing `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content` to `sessionStorage`.

---

## 7. Analytics, Tags & Compliance

- **Google Tag Manager:** `@next/third-parties/google` (`16.2.9`) loading container `GTM-KF9WSQZ2` with `<GoogleTagManager />` in [`src/app/layout.tsx`](file:///e:/work/DevfinityFrontend/src/app/layout.tsx).
- **Google Consent Mode v2:** Default denied consent configuration in `<head>` script and reactive updates via [`src/components/CookieConsentBanner.tsx`](file:///e:/work/DevfinityFrontend/src/components/CookieConsentBanner.tsx) pushing `consent_update` and `lead_form_submitted` events to `window.dataLayer`.
- **Ahrefs Web Analytics:** Asynchronous tracking script (`analytics.ahrefs.com`) with authorized CSP directives.
- **Vercel Analytics:** `@vercel/analytics/next` (`^2.0.1`) for Core Web Vitals and edge real-user monitoring.

---

## 8. Build, Linting & Configuration Files

- [`package.json`](file:///e:/work/DevfinityFrontend/package.json): Root dependencies, build scripts (`next dev --turbopack`, `next build --turbopack`).
- [`tsconfig.json`](file:///e:/work/DevfinityFrontend/tsconfig.json): TypeScript paths alias `@/*` -> `./src/*`.
- [`next.config.ts`](file:///e:/work/DevfinityFrontend/next.config.ts): Next.js settings, host redirects (`www.devfinity.net` -> `https://devfinity.net`), and strict HTTP security headers (HSTS, CSP, Permissions-Policy).
- [`src/proxy.ts`](file:///e:/work/DevfinityFrontend/src/proxy.ts): Next.js 16 proxy network boundary with static asset filtering.
- [`eslint.config.mjs`](file:///e:/work/DevfinityFrontend/eslint.config.mjs): ESLint 9 Flat Config using `FlatCompat` extending `next/core-web-vitals` and `next/typescript`.
- [`postcss.config.mjs`](file:///e:/work/DevfinityFrontend/postcss.config.mjs): PostCSS pipeline binding `@tailwindcss/postcss`.
- [`components.json`](file:///e:/work/DevfinityFrontend/components.json): shadcn/ui configuration file.
