# Phase 9: Dodo Payments Integration & Studio Retainer Checkout Architecture

**Status:** Ready for Execution  
**Plan Date:** 2026-10-20  
**Prerequisites:** [CONTEXT.md](file:///e:/work/DevfinityFrontend/.planning/phases/9/CONTEXT.md), [RESEARCH.md](file:///e:/work/DevfinityFrontend/.planning/phases/9/RESEARCH.md), [VALIDATION.md](file:///e:/work/DevfinityFrontend/.planning/phases/9/VALIDATION.md)  
**Target Branch:** `prod`  
**Attribution:** Devansh & Heena  
**Canonical Domain:** `https://devfinity.net`  

---

## Goal Description

Integrate Dodo Payments into Devfinity's Next.js 16 App Router platform as the Merchant of Record (MoR), establishing a developer-extensible pricing catalog, hosted checkout session handling, cryptographic Standard Webhooks verification, an authenticated customer billing portal, and high-conversion "Light Mode Plus" pricing and onboarding interfaces.

---

## Execution Waves & Task Breakdown

### Wave 1: Core SDK, Configuration & Type-Safe Infrastructure

- [ ] **Task 9-01-01: Install `dodopayments` SDK & Configure Environment Secrets**
  - **Action:** Install the official `dodopayments` TypeScript SDK and define environment variables in `.env.example`.
  - **Files:**
    - `[MODIFY]` [`package.json`](file:///e:/work/DevfinityFrontend/package.json)
    - `[MODIFY]` [`.env.example`](file:///e:/work/DevfinityFrontend/.env.example)
  - **Details:**
    - Ensure package versions align with Next.js 16 and React 19.
    - Add documented keys: `DODO_PAYMENTS_API_KEY`, `DODO_PAYMENTS_WEBHOOK_KEY`, `DODO_PAYMENTS_ENVIRONMENT`, `DODO_PAYMENTS_RETURN_URL`.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-01-02: Implement Dodo Environment Narrowing & Client Singleton**
  - **Action:** Create `src/lib/dodo-env.ts` to strictly narrow the environment to `'test_mode' | 'live_mode'`, and create `src/lib/dodo.ts` as the central DodoPayments client singleton.
  - **Files:**
    - `[NEW]` [`src/lib/dodo-env.ts`](file:///e:/work/DevfinityFrontend/src/lib/dodo-env.ts)
    - `[NEW]` [`src/lib/dodo.ts`](file:///e:/work/DevfinityFrontend/src/lib/dodo.ts)
  - **Details:**
    - Safe fallback: If `DODO_PAYMENTS_ENVIRONMENT` is not `'live_mode'`, always default to `'test_mode'`.
    - Handle missing API keys gracefully during build-time static page generation.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-01-03: Implement Developer-Controlled Plan & Pricing Configuration**
  - **Action:** Create `src/config/pricing.ts` as the single source of truth for all studio plans, prices, features, intervals, badges, and Dodo product IDs.
  - **Files:**
    - `[NEW]` [`src/config/pricing.ts`](file:///e:/work/DevfinityFrontend/src/config/pricing.ts)
  - **Details:**
    - Export `PricingPlan` interface and `pricingPlans` array.
    - Initial starter packages:
      1. *Architecture & Tech Stack Audit* ($950 one-time)
      2. *MVP Sprint Build Deposit* ($3,500 one-time)
      3. *Dedicated Studio Retainer* ($4,800/mo recurring)
    - Include helper utility `getPlanById(id: string)` and `getPlansByInterval(interval)`.
  - **Verification:** `pnpm exec tsc --noEmit`

---

### Wave 2: Next.js 16 App Router API Handlers

- [ ] **Task 9-02-01: Implement Hosted Checkout Session Route Handler**
  - **Action:** Build `src/app/api/checkout/route.ts` to accept checkout requests, validate the plan from `src/config/pricing.ts`, create a session via `dodoClient.checkoutSessions.create()`, and return the hosted checkout URL.
  - **Files:**
    - `[NEW]` [`src/app/api/checkout/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/checkout/route.ts)
  - **Details:**
    - Validate plan exists; reject invalid plan IDs with HTTP 400.
    - Pass return URL pointing to `https://devfinity.net/checkout/success`.
    - Attach plan metadata and client attribution for downstream tracking.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-02-02: Implement Standard Webhooks Signature Verification Route**
  - **Action:** Build `src/app/api/webhook/dodo/route.ts` to verify inbound Dodo webhook signatures on the raw body string and handle payment lifecycle events.
  - **Files:**
    - `[NEW]` [`src/app/api/webhook/dodo/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/webhook/dodo/route.ts)
  - **Details:**
    - Extract `webhook-id`, `webhook-timestamp`, and `webhook-signature` from headers.
    - Call `dodoClient.webhooks.unwrap(rawBody, { headers })` — return HTTP 401 on verification error.
    - Handle `payment.succeeded` and `subscription.active` events.
    - Dispatch studio intake notification email via Resend to Devfinity founders (Devansh & Heena).
    - Return `{ received: true }` with HTTP 200.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-02-03: Implement Customer Billing Portal Session Handler**
  - **Action:** Build `src/app/api/customer-portal/route.ts` to generate short-lived customer portal links for retainer clients to view invoices and update payment methods.
  - **Files:**
    - `[NEW]` [`src/app/api/customer-portal/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/customer-portal/route.ts)
  - **Details:**
    - Protect against unauthenticated access; validate customer ID before creating portal session via `dodoClient.customerPortal.create()`.
  - **Verification:** `pnpm exec tsc --noEmit`

---

### Wave 3: Studio Pricing & Checkout User Experience ("Light Mode Plus")

- [ ] **Task 9-03-01: Create Dedicated Pricing Page (`/pricing`)**
  - **Action:** Build `src/app/pricing/page.tsx` and interactive pricing component featuring billing interval toggle (Monthly Retainers vs. One-Time Sprints), glassmorphic cards, feature checkmarks, and direct checkout triggers.
  - **Files:**
    - `[NEW]` [`src/app/pricing/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/pricing/page.tsx)
    - `[NEW]` [`src/components/PricingTable.tsx`](file:///e:/work/DevfinityFrontend/src/components/PricingTable.tsx)
  - **Details:**
    - Incorporate "Light Mode Plus" studio styling: `bg-stone-50`, `#FAFAFA` cards, translucent glass cards (`backdrop-blur-md bg-white/70`), gradient pill badges ("Most Popular", "Sprint Ready"), and glowing hover states.
    - Dynamic Next.js Metadata API with canonical URL `https://devfinity.net/pricing` and OpenGraph tags.
    - Transparent MoR disclosure footer note explaining Dodo Payments billing.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-03-02: Create Post-Checkout Onboarding Hub (`/checkout/success` & `/checkout/cancel`)**
  - **Action:** Build `src/app/checkout/success/page.tsx` (client onboarding hub) and `src/app/checkout/cancel/page.tsx` (cancellation recovery state).
  - **Files:**
    - `[NEW]` [`src/app/checkout/success/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/checkout/success/page.tsx)
    - `[NEW]` [`src/app/checkout/cancel/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/checkout/cancel/page.tsx)
  - **Details:**
    - Success Hub features celebratory confetti, payment confirmation details, clear 3-step technical kickoff checklist, and "Schedule Kickoff Call" primary button.
    - Cancel page provides friendly reassurance and options to return to pricing or chat with founders Devansh & Heena for custom scoping.
    - Wrap search parameter reading in `<Suspense>` boundaries.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-03-03: Update Global Navigation & Footer with Pricing Link**
  - **Action:** Add "Pricing" to the global sticky navigation header and footer sitemap.
  - **Files:**
    - `[MODIFY]` [`src/components/Navbar.tsx`](file:///e:/work/DevfinityFrontend/src/components/Navbar.tsx)
    - `[MODIFY]` [`src/components/Footer.tsx`](file:///e:/work/DevfinityFrontend/src/components/Footer.tsx)
  - **Details:**
    - Ensure active slider highlights work seamlessly on `/pricing`.
  - **Verification:** `pnpm exec tsc --noEmit`

---

### Wave 4: Legal Transparency & Full Build Verification

- [ ] **Task 9-04-01: Update Legal Documents with Merchant of Record Invoicing Terms**
  - **Action:** Update `/refund`, `/terms`, and `/privacy` to explicitly document Dodo Payments as the global Merchant of Record handling sales tax, invoicing, and PCI-DSS compliance.
  - **Files:**
    - `[MODIFY]` [`src/app/refund/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/refund/page.tsx)
    - `[MODIFY]` [`src/app/terms/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/terms/page.tsx)
    - `[MODIFY]` [`src/app/privacy/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/privacy/page.tsx)
  - **Details:**
    - Ensure complete harmony with Indian and international commerce regulations while preserving Devansh & Heena authorship standards.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-04-02: Execute End-to-End Build and Verification Loop**
  - **Action:** Run full TypeScript static analysis and Next.js production build to verify zero errors across all static routes, dynamic APIs, and prerendered pages.
  - **Verification:**
    - `pnpm exec tsc --noEmit` -> 0 errors
    - `pnpm build` -> 0 errors across all routes
  - **Details:**
    - Verify that all newly created routes (`/pricing`, `/checkout/success`, `/checkout/cancel`, `/api/checkout`, `/api/webhook/dodo`) pass without warnings.
