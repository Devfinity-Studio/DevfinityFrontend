# Phase 9: Dodo Payments Integration & Studio Retainer Checkout Architecture — Context

**Date:** 2026-10-20  
**Phase:** 9  
**Status:** Ready for Planning  
**Source:** User Discussion (/gsd-discuss-phase)

---

## 1. Executive Summary & Objective

Integrate Dodo Payments into Devfinity's Next.js 16 App Router platform as the Merchant of Record (MoR) for global payments, sales tax compliance, invoicing, and subscription billing.

This phase equips Devfinity with an extensible, developer-friendly pricing and checkout system for studio services, including one-time architecture audits, sprint deposits, and recurring engineering retainers. The system features a config-driven plan catalog, hosted checkout sessions, cryptographic webhook verification via Standard Webhooks, a dedicated post-checkout onboarding hub (`/checkout/success`), and an authenticated customer billing portal endpoint.

All customer-facing UI, documentation, and metadata follow Devfinity's "Light Mode Plus" glassmorphic studio aesthetic and strict human attribution directly to founders Devansh & Heena (with zero AI tool accreditation).

---

## 2. Core Implementation Decisions

### 2.1 Developer-Controlled Plan & Pricing Architecture
- **Config-Driven Source of Truth:** A dedicated TypeScript configuration file ([`src/config/pricing.ts`](file:///e:/work/DevfinityFrontend/src/config/pricing.ts)) defines all plans, pricing, features, billing intervals, and display metadata. The developer can add, edit, or remove plans and update prices in this single location without touching component code.
- **Initial Starter Plans:**
  1. **Architecture & Tech Stack Audit:** $950 one-time deposit / fixed fee (deep-dive review, bottleneck remediation roadmap).
  2. **MVP Sprint Build Deposit:** $3,500 one-time milestone deposit (2-4 week dedicated full-stack development sprint).
  3. **Dedicated Studio Retainer:** $4,800/month recurring subscription (dedicated engineering capacity, weekly sprints, priority SLA).
- **Environment Fallbacks:** Each plan maps to a product ID retrieved from environment variables with safe fallback dummy IDs for local development:
  - `DODO_PRODUCT_ID_AUDIT` (fallback: `'pdt_audit_test'`)
  - `DODO_PRODUCT_ID_SPRINT` (fallback: `'pdt_sprint_test'`)
  - `DODO_PRODUCT_ID_RETAINER` (fallback: `'pdt_retainer_test'`)

### 2.2 Dodo SDK & Environment Narrowing
- **SDK Package:** Core official `dodopayments` SDK and framework helpers.
- **Environment Narrowing:** [`src/lib/dodo-env.ts`](file:///e:/work/DevfinityFrontend/src/lib/dodo-env.ts) strictly types the environment as `'test_mode' | 'live_mode'`, safely defaulting to `'test_mode'` whenever `process.env.DODO_PAYMENTS_ENVIRONMENT !== 'live_mode'`.
- **Dodo Client Singleton:** [`src/lib/dodo.ts`](file:///e:/work/DevfinityFrontend/src/lib/dodo.ts) exports a configured `DodoPayments` client instance initialized with `bearerToken` and `environment`.
- **Environment Variables Required:**
  - `DODO_PAYMENTS_API_KEY`: Bearer token (`dodo_test_...` or `dodo_live_...`)
  - `DODO_PAYMENTS_WEBHOOK_KEY`: Webhook secret key for Standard Webhooks verification
  - `DODO_PAYMENTS_ENVIRONMENT`: `'test_mode'` (dev) or `'live_mode'` (production)
  - `DODO_PAYMENTS_RETURN_URL`: `https://devfinity.net/checkout/success`

### 2.3 Next.js 16 App Router API Handlers
- **Hosted Checkout Session Route (`/api/checkout`):**
  - Accepts `POST` with `planId` and optional customer details (`email`, `name`, `billingAddress`).
  - Resolves plan configuration from [`src/config/pricing.ts`](file:///e:/work/DevfinityFrontend/src/config/pricing.ts).
  - Calls `client.checkoutSessions.create({ product_cart: [{ product_id, quantity: 1 }], return_url, customer, metadata })`.
  - Returns `{ checkoutUrl: session.checkout_url }` for client redirect.
- **Standard Webhook Verification Route (`/api/webhook/dodo`):**
  - Reads raw request body as string.
  - Verifies signature using `client.webhooks.unwrap(rawBody, { headers: { 'webhook-id', 'webhook-signature', 'webhook-timestamp' } })`.
  - Listens for `payment.succeeded`, `subscription.active`, `subscription.renewed`, and `subscription.cancelled`.
  - Idempotency check: logs processed event IDs to prevent duplicate actions.
  - Dispatches studio notification email via Resend to Devfinity founders (Devansh & Heena) with customer details, plan purchased, and payment confirmation.
- **Customer Billing Portal Route (`/api/customer-portal`):**
  - Generates hosted portal session URLs via `client.customerPortal.create({ customer_id })` allowing clients to view invoices, update card details, and manage subscriptions.

### 2.4 User Interface & Client Experience ("Light Mode Plus")
- **Dedicated Pricing Route (`/pricing`):**
  - Interactive pricing switcher (monthly retainers vs. one-time sprint deposits).
  - Glassmorphic plan cards (`backdrop-blur-md bg-white/70`, border rings, gradient glows).
  - Feature lists with Lucide check icons, "Most Popular" badges, and direct "Book Sprint" / "Retain Studio" CTA buttons.
  - Currency transparency notice explaining Dodo Payments as the Merchant of Record handling global tax remittance.
- **Post-Checkout Onboarding Hub (`/checkout/success`):**
  - Dynamic confirmation card with confetti celebration.
  - Client onboarding checklist:
    1. Check email for Dodo MoR VAT/tax invoice and receipt.
    2. Schedule Technical Kickoff Call with founders Devansh & Heena.
    3. Prepare project brief, repository, and design assets.
  - Primary Action Button: "Schedule Kickoff Call" (linking to studio scheduling / contact intake).
- **Checkout Cancellation Route (`/checkout/cancel`):**
  - Polite recovery state reassuring the client that no charges were processed.
  - Easy actions: "Return to Pricing" or "Chat with Devansh & Heena for Custom Scoping".

### 2.5 Compliance & Legal Standards (AGENTS.md)
- **Canonical Domain:** `https://devfinity.net` across all canonical tags, OpenGraph previews, and return URLs.
- **Strict Human Attribution:** In all public copy, email templates, and pages, attribute engineering and design strictly to Devansh & Heena. Zero AI tool citations.
- **Legal Document Updates:** Update [/refund](file:///e:/work/DevfinityFrontend/src/app/refund/page.tsx) and [/terms](file:///e:/work/DevfinityFrontend/src/app/terms/page.tsx) to explicitly reference Dodo Payments as the global Merchant of Record for software and digital service transactions.

---

## 3. Success Metrics

1. `pnpm exec tsc --noEmit` exits with 0 errors across all routes and API handlers.
2. `pnpm build` completes with 0 errors, statically prerendering `/pricing`, `/checkout/success`, and `/checkout/cancel`.
3. Adding a new plan to `src/config/pricing.ts` immediately reflects on the `/pricing` page and in `/api/checkout` validation without component modifications.
4. Cryptographic webhook verification rejects tampered or unsigned payloads with `401 Unauthorized`.
5. Post-checkout flows provide clear next steps and kickoff call scheduling for paying clients.
