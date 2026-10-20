# Phase 9: Dodo Payments Integration & Studio Retainer Checkout Architecture — Validation Strategy

**Date:** 2026-10-20  
**Phase:** 9  
**Status:** Defined  
**Target:** 100% Verification across TypeScript, Next.js Build, and Dodo Route Handlers

---

## 1. Automated Verification Gates

### Gate 1: Strict TypeScript Type Check
```bash
pnpm exec tsc --noEmit
```
- **Criteria:** Exits with code `0` and 0 errors.
- **Coverage:**
  - `src/config/pricing.ts`: All plans strictly satisfy `PricingPlan` interface.
  - `src/lib/dodo-env.ts`: Narrows to `'test_mode' | 'live_mode'`.
  - `src/lib/dodo.ts`: Initializes `DodoPayments` without type errors.
  - `src/app/api/checkout/route.ts`: Strongly typed request/response with error handling.
  - `src/app/api/webhook/dodo/route.ts`: Raw body string unwrap and event type exhaustiveness.
  - `src/app/pricing/page.tsx` & components: Strict prop types and Next.js 16 metadata types.

### Gate 2: Production Build Verification
```bash
pnpm build
```
- **Criteria:** Production build completes with code `0`.
- **Coverage:**
  - Route `/pricing` compiles and prerenders cleanly.
  - Route `/checkout/success` compiles and prerenders cleanly with `<Suspense>` handling for query parameters.
  - Route `/checkout/cancel` compiles and prerenders cleanly.
  - API routes `/api/checkout`, `/api/webhook/dodo`, and `/api/customer-portal` compile without bundling private server keys into client bundles.

---

## 2. Behavioral & Security Verification

### Gate 3: Webhook Cryptographic Rejection Test
- **Test:** Send a POST request to `/api/webhook/dodo` without valid Standard Webhooks headers or with tampered body.
- **Expected Result:** HTTP `401 Unauthorized` response with `{ error: "Invalid webhook signature" }`.

### Gate 4: Checkout Plan Validation Test
- **Test:** Send a POST request to `/api/checkout` with an invalid or non-existent `planId`.
- **Expected Result:** HTTP `400 Bad Request` response with `{ error: "Invalid pricing plan ID" }`.

### Gate 5: Config-Driven Extensibility Test
- **Test:** Verify that adding a mock plan in `src/config/pricing.ts` immediately appears in `/pricing` without modifying any React component JSX or logic.
- **Expected Result:** The new plan renders in the appropriate tab (one-time or monthly) with all features, pricing, and functional checkout button.

### Gate 6: Canonical Domain & Brand Compliance (AGENTS.md)
- **Criteria:**
  - Canonical URL for `/pricing` is `https://devfinity.net/pricing`.
  - All public copy references craftsmanship by Devansh & Heena.
  - Zero AI tool attributions appear anywhere in customer-facing copy.
  - Production git branch is `prod`; zero unprompted `git push` operations.

---

*Validation Strategy locked for Phase 9 implementation.*
