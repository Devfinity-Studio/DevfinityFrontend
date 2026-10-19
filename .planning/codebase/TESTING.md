# Testing Strategy & Quality Assurance

**Architecture Mapping Date:** 2026-10-19  
**Repository:** `AstronautGuy/DevfinityFrontend`  
**Root Path:** `e:\work\DevfinityFrontend`  
**Active Production Branch:** `prod`  
**Canonical Production Domain:** `https://devfinity.net`  
**Founders & Key Authors:** Devansh & Heena

---

## 1. Current State of Quality Verification

- **Automated Test Runners:** No automated unit (Vitest/Jest) or end-to-end (Playwright/Cypress) test runner is currently defined in [`package.json`](file:///e:/work/DevfinityFrontend/package.json).
- **Static Type Checking:**
  - TypeScript 5.x compiler runs with strict settings enabled (`"strict": true` in [`tsconfig.json`](file:///e:/work/DevfinityFrontend/tsconfig.json)).
  - Command: `pnpm exec tsc --noEmit`
  - Current status: **0 compile errors** across all components, API routes, data registries, and dynamic OG generators.
- **Production Compilation:**
  - Command: `pnpm run build` (`next build --turbopack`)
  - Verification: Compiles cleanly across all 18 sitemap routes, 3 dynamic project routes, 3 editorial insight routes, and Edge OpenGraph handlers.
- **Static Code Analysis & Linting:**
  - Configured in [`eslint.config.mjs`](file:///e:/work/DevfinityFrontend/eslint.config.mjs) utilizing ESLint 9 Flat Config extending `next/core-web-vitals` and `next/typescript`.

---

## 2. Testing Gap Analysis & Risk Matrix

| Layer | Coverage Status | Risk Level | Target Modules / Critical Paths |
| :--- | :--- | :--- | :--- |
| **Unit Testing** | None | Low-Medium | [`src/lib/utils.ts`](file:///e:/work/DevfinityFrontend/src/lib/utils.ts) (`cn` merging), [`src/hooks/useUtmCapture.ts`](file:///e:/work/DevfinityFrontend/src/hooks/useUtmCapture.ts) (query parsing & sessionStorage fallback) |
| **Component Testing** | None | Medium | [`src/components/StudioContactForm.tsx`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx) (validation & consent checks), [`src/components/CookieConsentBanner.tsx`](file:///e:/work/DevfinityFrontend/src/components/CookieConsentBanner.tsx) (dataLayer pushes & storage persistence), [`src/components/AccordionFAQ.tsx`](file:///e:/work/DevfinityFrontend/src/components/AccordionFAQ.tsx) (ARIA expanded state) |
| **API Integration** | None | Medium-High | [`src/app/api/contact/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/contact/route.ts) (payload validation, Web3Forms integration, offline mock fallback) |
| **WebGL & Canvas Safety** | None | Medium | [`src/components/Bespoke3DStudioCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/Bespoke3DStudioCanvas.tsx) (canvas mounting, resize listener, context destruction) |
| **E2E & Accessibility** | Manual | Medium | Cross-device navigation, keyboard tab order, skip link functionality, WCAG 2.1 AA focus rings, and conversion event firing |

---

## 3. Recommended Implementation Roadmap

### Phase A: Unit & Component Testing (Vitest + React Testing Library)
1. **Dependencies:**
   ```bash
   pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom @vitejs/plugin-react
   ```
2. **Priority Test Suites:**
   - **`useUtmCapture`:** Test parsing of UTM parameters (`utm_source`, `utm_medium`, etc.) from URL search strings, persistence to `sessionStorage`, and silent graceful handling in restricted environments.
   - **`StudioContactForm`:** Verify submit prevention when email is invalid or privacy consent is unchecked; assert correct loading state, reset, and `lead_form_submitted` dataLayer push on success.
   - **`CookieConsentBanner`:** Test reading existing preferences from `localStorage`, modal customization toggles, and verify exact payload sent to `pushConsentToDataLayer`.

### Phase B: API Integration Testing (Node Test Runner / Vitest)
1. **Target:** [`src/app/api/contact/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/contact/route.ts)
2. **Scenarios to Test:**
   - Rejecting invalid email addresses or empty briefing/message with HTTP 400.
   - Accepting either `message` or `briefing` property in request body.
   - Safe fallback when `WEB3FORMS_KEY` is undefined (logs warning, returns HTTP 200 simulation).
   - Network failure handling when upstream Web3Forms is down (returns HTTP 200 graceful message to keep UI intact).

### Phase C: End-to-End & Accessibility Testing (Playwright + axe-core)
1. **Dependencies:**
   ```bash
   pnpm add -D @playwright/test @axe-core/playwright
   ```
2. **Critical User Journeys to Automate:**
   - **Navigation & Mobile Drawer:** Test sticky header behavior and full open/close lifecycle of the mobile menu.
   - **Accessibility Audit:** Run automated `axe-core` sweeps ensuring 0 WCAG 2.1 AA violations on `/`, `/services`, `/work`, `/insights`, and `/privacy`.
   - **Host Redirection:** Verify HTTP 308 redirect from `www.devfinity.net` to canonical `https://devfinity.net`.
   - **Intake Pipeline:** Submit inquiry form and verify confetti trigger, toast appearance, and UTM parameter forwarding.
