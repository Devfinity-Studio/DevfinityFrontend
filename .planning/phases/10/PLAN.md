# Phase 10: Dodo Payments Integration & Studio Retainer Checkout Architecture

**Status:** Completed & Verified  
**Plan Date:** 2026-10-20  
**Completion Date:** 2026-10-20  
**Prerequisites:** [CONTEXT.md](file:///e:/work/DevfinityFrontend/.planning/phases/10/CONTEXT.md), [RESEARCH.md](file:///e:/work/DevfinityFrontend/.planning/phases/10/RESEARCH.md), [VALIDATION.md](file:///e:/work/DevfinityFrontend/.planning/phases/10/VALIDATION.md)  
**Target Branch:** `prod`  
**Attribution:** Devansh & Heena  
**Canonical Domain:** `https://devfinity.net`  

---

## Goal Description

Integrate Dodo Payments into Devfinity's Next.js 16 App Router platform as the Merchant of Record (MoR) using `@dodopayments/better-auth`, establishing a developer-extensible pricing catalog, hosted checkout session handling, cryptographic Standard Webhooks verification, an authenticated customer billing portal, and high-conversion "Light Mode Plus" pricing and onboarding interfaces.

---

## Execution Waves & Task Breakdown

### Wave 1: Core SDK, Configuration & Type-Safe Infrastructure

- [x] **Task 10-01-01: Install `dodopayments` & `@dodopayments/better-auth` SDK & Configure Environment Secrets**
  - **Action:** Installed `@dodopayments/better-auth` (1.6.6) and `dodopayments` (2.55.0) and defined environment variables in `.env.example` and `.env.local`.
  - **Files:**
    - `[MODIFY]` [`package.json`](file:///e:/work/DevfinityFrontend/package.json)
    - `[NEW]` [`.env.example`](file:///e:/work/DevfinityFrontend/.env.example)
  - **Verification:** `pnpm exec tsc --noEmit` -> 0 errors

- [x] **Task 10-01-02: Implement Dodo Environment Narrowing & Client Singleton**
  - **Action:** Created `src/lib/dodo-env.ts` to strictly narrow the environment to `'test_mode' | 'live_mode'`, and created `src/lib/dodo.ts` as the central DodoPayments client singleton.
  - **Files:**
    - `[NEW]` [`src/lib/dodo-env.ts`](file:///e:/work/DevfinityFrontend/src/lib/dodo-env.ts)
    - `[NEW]` [`src/lib/dodo.ts`](file:///e:/work/DevfinityFrontend/src/lib/dodo.ts)
  - **Verification:** `pnpm exec tsc --noEmit` -> 0 errors

- [x] **Task 10-01-03: Implement Developer-Controlled Plan & Pricing Configuration**
  - **Action:** Created `src/config/pricing.ts` as the single source of truth for all studio plans, prices, features, intervals, badges, and Dodo product IDs.
  - **Files:**
    - `[NEW]` [`src/config/pricing.ts`](file:///e:/work/DevfinityFrontend/src/config/pricing.ts)
  - **Details:**
    - 3 packages: Architecture & Stack Audit ($950), MVP Sprint Build Deposit ($3,500), Dedicated Studio Retainer ($4,800/mo).
    - Exported helpers: `getPlanById`, `getPlanBySlug`, `getPlansByInterval`, `getBetterAuthDodoProducts`.
  - **Verification:** `pnpm exec tsc --noEmit` -> 0 errors

---

### Wave 2: Better Auth Plugin & App Router Handlers

- [x] **Task 10-02-01: Database Schema Migration (`dodoCustomerId`) on Neon Development Branch**
  - **Action:** Migrated `user` table on Neon Postgres (`Development` branch) to add `dodoCustomerId TEXT`.
  - **Files:**
    - `[NEW]` [`scripts/migrate-dodo-schema.mjs`](file:///e:/work/DevfinityFrontend/scripts/migrate-dodo-schema.mjs)
  - **Verification:** Verified column existence and type on `Development` branch.

- [x] **Task 10-02-02: Register `@dodopayments/better-auth` Plugin in Server and Client**
  - **Action:** Integrated `dodopayments` server plugin with `checkout`, `portal`, `webhooks`, and `dodopaymentsClient` React client hooks.
  - **Files:**
    - `[MODIFY]` [`src/lib/auth.ts`](file:///e:/work/DevfinityFrontend/src/lib/auth.ts)
    - `[MODIFY]` [`src/lib/auth-client.ts`](file:///e:/work/DevfinityFrontend/src/lib/auth-client.ts)
  - **Verification:** `pnpm exec tsc --noEmit` -> 0 errors

- [x] **Task 10-02-03: Implement Authenticated Checkout & Customer Portal Route Handlers**
  - **Action:** Built `/api/checkout` and `/api/customer-portal` handlers.
  - **Files:**
    - `[NEW]` [`src/app/api/checkout/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/checkout/route.ts)
    - `[NEW]` [`src/app/api/customer-portal/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/customer-portal/route.ts)
  - **Verification:** Protected endpoints return 401 when unauthenticated.

---

### Wave 3: Studio Pricing & Checkout User Experience ("Light Mode Plus")

- [x] **Task 10-03-01: Create Dedicated Pricing Page (`/pricing`) & `PricingTable.tsx`**
  - **Action:** Built high-conversion glassmorphic pricing interface with interval toggle, deliverable breakdown, FAQ accordions, and direct checkout trigger.
  - **Files:**
    - `[NEW]` [`src/app/pricing/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/pricing/page.tsx)
    - `[NEW]` [`src/components/PricingTable.tsx`](file:///e:/work/DevfinityFrontend/src/components/PricingTable.tsx)
  - **Verification:** `pnpm exec tsc --noEmit` -> 0 errors

- [x] **Task 10-03-02: Create Post-Checkout Onboarding Hub (`/checkout/success` & `/checkout/cancel`)**
  - **Action:** Built `/checkout/success` (confetti, 3-step kickoff checklist, dashboard link) and `/checkout/cancel` (recovery state with founder contact).
  - **Files:**
    - `[NEW]` [`src/app/checkout/success/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/checkout/success/page.tsx)
    - `[NEW]` [`src/app/checkout/cancel/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/checkout/cancel/page.tsx)
  - **Verification:** Dynamic search parameters wrapped in `<Suspense>`.

- [x] **Task 10-03-03: Update Global Navigation (`Header.tsx`, `Footer.tsx`, `Dashboard.tsx`, `sitemap.ts`)**
  - **Action:** Added "Pricing" to sticky navigation header, footer sitemap row, client dashboard billing hub, and XML sitemap.
  - **Files:**
    - `[MODIFY]` [`src/components/Header.tsx`](file:///e:/work/DevfinityFrontend/src/components/Header.tsx)
    - `[MODIFY]` [`src/components/Footer.tsx`](file:///e:/work/DevfinityFrontend/src/components/Footer.tsx)
    - `[MODIFY]` [`src/app/dashboard/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/dashboard/page.tsx)
    - `[MODIFY]` [`src/app/sitemap.ts`](file:///e:/work/DevfinityFrontend/src/app/sitemap.ts)
  - **Verification:** `pnpm exec tsc --noEmit` -> 0 errors

---

### Wave 4: Legal Transparency & Full Build Verification

- [x] **Task 10-04-01: Update Legal Documents with Merchant of Record Invoicing Terms**
  - **Action:** Updated `/refund`, `/terms`, and `/privacy` with Dodo Payments Merchant of Record disclosures, PCI-DSS compliance, and canonical URLs `https://devfinity.net/*`.
  - **Files:**
    - `[MODIFY]` [`src/app/refund/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/refund/page.tsx)
    - `[MODIFY]` [`src/app/terms/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/terms/page.tsx)
    - `[MODIFY]` [`src/app/privacy/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/privacy/page.tsx)
    - `[MODIFY]` [`next.config.ts`](file:///e:/work/DevfinityFrontend/next.config.ts)
  - **Verification:** `pnpm exec tsc --noEmit` -> 0 errors

- [x] **Task 10-04-02: Execute End-to-End Build and Verification Loop**
  - **Action:** Ran full TypeScript static analysis and Next.js production build.
  - **Verification Results:**
    - `pnpm exec tsc --noEmit` -> 0 errors
    - `pnpm build` -> 35/35 routes built successfully with 0 errors
    - `scripts/test-dodo-endpoints.mjs` -> All 3 suite tests passed
