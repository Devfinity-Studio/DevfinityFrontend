# Concerns, Technical Debt & Architectural Risks

**Architecture Mapping Date:** 2026-10-19  
**Repository:** `AstronautGuy/DevfinityFrontend`  
**Root Path:** `e:\work\DevfinityFrontend`  
**Active Production Branch:** `prod`  
**Canonical Production Domain:** `https://devfinity.net`  
**Founders & Key Authors:** Devansh & Heena

---

## 1. Resolved Historical Concerns (Phases 5-8 Audit)

| Previous Issue | Phase Resolved | Resolution Details |
| :--- | :--- | :--- |
| **Hardcoded Dark Mode** | Phase 5 | Fully migrated to "Light Mode Plus" glassmorphic studio aesthetic (`#FAFAFA` base, `#0F172A` text, `.glass-panel`, `.glass-card`, `.bg-radial-dots`). |
| **Mock Data & Placeholders** | Phase 5 | Replaced generic mockups with real production case studies (`asmee-pharma`, `virat-shivshakti-erp`, `rustechnet`) and real UI previews. |
| **Duplicate Contact Logic** | Phase 5 | Established [`src/components/StudioContactForm.tsx`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx) as the primary conversion form with confetti, toast notifications, UTM attribution, and consent validation. |
| **Domain Fragmentations** | Phase 7-8 | Strictly unified to `https://devfinity.net` across all sitemaps, robots, JSON-LD schemas, and OpenGraph headers; added permanent 308 redirect from `www.devfinity.net` in [`next.config.ts`](file:///e:/work/DevfinityFrontend/next.config.ts). |
| **Deprecated Middleware** | Phase 8 | Migrated legacy `middleware.ts` to Next.js 16 [`src/proxy.ts`](file:///e:/work/DevfinityFrontend/src/proxy.ts) network boundary convention. |

---

## 2. Active Technical Debt & Architectural Risks

### 1. Missing Automated Test Suite
- **Issue:** No automated unit, integration, or end-to-end test framework (Vitest, Jest, Playwright) is configured in [`package.json`](file:///e:/work/DevfinityFrontend/package.json).
- **Risk:** Changes to complex GSAP timelines, Three.js WebGL render loops, UTM attribution caching, or contact API schemas rely solely on TypeScript static type checking and manual testing.
- **Remediation:** Configure Vitest for unit/component testing and Playwright for critical intake flows and accessibility auditing as detailed in [`TESTING.md`](file:///e:/work/DevfinityFrontend/.planning/codebase/TESTING.md).

### 2. ESLint 9 CLI Invocation Target
- **Issue:** The npm script `"lint": "eslint"` in [`package.json`](file:///e:/work/DevfinityFrontend/package.json) lacks a target directory or file pattern.
- **Risk:** Under ESLint 9 Flat Config, executing `eslint` without arguments in non-interactive CI/CD runners or automated terminal tools can wait indefinitely on standard input (`stdin`) instead of evaluating the workspace.
- **Remediation:** Update the script in `package.json` to `"lint": "eslint ."` or `"next lint"`.

### 3. Public Contact API Rate Limiting
- **Issue:** [`src/app/api/contact/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/contact/route.ts) is an open public HTTP POST route without IP-based rate limiting or bot verification (e.g. Cloudflare Turnstile, hCaptcha, or Upstash Ratelimit).
- **Risk:** Susceptible to automated spam scripts that could exhaust Web3Forms monthly submission quotas or flood the studio inbox.
- **Remediation:** Implement token-bucket rate limiting via Upstash Redis / Vercel KV or integrate Cloudflare Turnstile CAPTCHA.

### 4. Concurrent WebGL Contexts on Low-End Mobile Devices
- **Issue:** [`src/components/Bespoke3DStudioCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/Bespoke3DStudioCanvas.tsx) and [`src/components/HeroFloating3D.tsx`](file:///e:/work/DevfinityFrontend/src/components/HeroFloating3D.tsx) mount independent Three.js `WebGLRenderer` instances on the homepage.
- **Risk:** While device pixel ratios are clamped (`Math.min(window.devicePixelRatio, 2)`), low-tier mobile devices with restricted GPU memory could experience thermal throttling or high battery consumption.
- **Remediation:** Implement an IntersectionObserver to pause the render loop when canvas viewports scroll off-screen, or provide a CSS-only static poster fallback for devices with reduced hardware concurrency.

---

## 3. Security, Privacy & Operational Guardrails

### 1. Strict Git Push Protocol (AGENTS.md)
- **Constraint:** Production branch is `prod`.
- **Rule:** NEVER execute `git push` unless the user explicitly requests or confirms a push. All commits and testing must remain local.

### 2. Environment Secret Hygiene
- **Status:** Verified that `.env*` files are strictly excluded from version control in [`.gitignore`](file:///e:/work/DevfinityFrontend/.gitignore).
- **Active Secrets:** `WEB3FORMS_KEY` and `VERCEL_OIDC_TOKEN` are safely isolated in [`.env.local`](file:///e:/work/DevfinityFrontend/.env.local).

### 3. Human Attribution Integrity
- **Standard:** Public UI, article metadata, and OpenGraph previews must attribute designs and engineering strictly to founders Devansh & Heena, ensuring zero AI accreditations appear in customer-facing copy.
