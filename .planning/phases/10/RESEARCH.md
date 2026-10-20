# Phase 9: Dodo Payments Integration & Studio Retainer Checkout Architecture — Research

**Date:** 2026-10-20  
**Phase:** 9  
**Status:** Complete  
**Reference Document:** Dodo Payments Official Documentation (`https://docs.dodopayments.com/llms-full.txt`)

---

## 1. Dodo Payments Architecture & Core Concepts

### 1.1 Merchant of Record (MoR) Mechanics
- **Role:** Dodo Payments acts as the Merchant of Record for Devfinity. They assume legal responsibility for processing transactions, remitting global sales tax/VAT across 100+ countries, generating compliant customer tax invoices, and shielding the studio from card network dispute overhead.
- **Base URLs:**
  - **Live Mode:** `https://live.dodopayments.com`
  - **Test Mode:** `https://test.dodopayments.com`
  - *(Note: `api.dodopayments.com` has no DNS record and must never be called directly).*
- **Authentication:** Bearer token via `Authorization: Bearer dodo_test_...` or `dodo_live_...`.

### 1.2 SDK Installation & Initialization
- **Package:** `dodopayments` (official TypeScript SDK)
- **Runtime Environment:** Node.js 18+ / Next.js 16 App Router
- **Client Construction:**
  ```typescript
  import DodoPayments from 'dodopayments';
  import { dodoEnvironment } from '@/lib/dodo-env';

  export const dodoClient = new DodoPayments({
    bearerToken: process.env.DODO_PAYMENTS_API_KEY,
    environment: dodoEnvironment, // 'test_mode' | 'live_mode'
  });
  ```
- **Safe Environment Narrowing:**
  In TypeScript, `process.env.DODO_PAYMENTS_ENVIRONMENT` is `string | undefined`. The SDK requires literal union `'test_mode' | 'live_mode'`.
  ```typescript
  // src/lib/dodo-env.ts
  export const dodoEnvironment: 'test_mode' | 'live_mode' =
    process.env.DODO_PAYMENTS_ENVIRONMENT === 'live_mode' ? 'live_mode' : 'test_mode';
  ```
  Defaulting to `'test_mode'` ensures local development or missing configuration never accidentally charges real cards.

---

## 2. API Route Handlers in Next.js 16 App Router

### 2.1 Hosted Checkout Sessions (`/api/checkout`)
- **API Method:** `client.checkoutSessions.create(params)`
- **Request Parameters:**
  ```typescript
  const session = await dodoClient.checkoutSessions.create({
    product_cart: [{ product_id: resolvedProductId, quantity: 1 }],
    customer: {
      email: customerEmail,
      name: customerName,
    },
    return_url: `${process.env.NEXT_PUBLIC_APP_URL || 'https://devfinity.net'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    metadata: {
      plan_id: planId,
      source: 'devfinity_web_pricing',
    },
  });
  ```
- **Response:** Returns `session.checkout_url` to client for browser redirect.

### 2.2 Standard Webhooks Verification (`/api/webhook/dodo`)
- **Spec:** Standard Webhooks specification (HMAC-SHA256 over `webhook-id.webhook-timestamp.raw_body`).
- **Signature Verification:**
  Never hand-roll HMAC or parse JSON before verification. Next.js App Router provides `await req.text()` which preserves byte accuracy:
  ```typescript
  const webhookId = req.headers.get('webhook-id');
  const webhookSignature = req.headers.get('webhook-signature');
  const webhookTimestamp = req.headers.get('webhook-timestamp');
  const rawBody = await req.text();

  const event = dodoClient.webhooks.unwrap(rawBody, {
    headers: {
      'webhook-id': webhookId,
      'webhook-signature': webhookSignature,
      'webhook-timestamp': webhookTimestamp,
    },
  });
  ```
- **Critical Webhook Events:**
  - `payment.succeeded`: Fires when one-time sprint deposits or consultation payments succeed.
  - `subscription.active`: Fires when a recurring retainer subscription is activated.
  - `subscription.renewed`: Fires upon recurring billing cycle renewals.
  - `subscription.cancelled`: Fires if a retainer is terminated.
- **Idempotency:** Webhook requests may be retried. Use an in-memory/cache set or database check on `webhook-id` to prevent duplicate emails or actions.

### 2.3 Customer Billing Portal (`/api/customer-portal`)
- **API Method:** `client.customerPortal.create({ customer_id })`
- **Security Rule:** Never accept unauthenticated `customer_id` from query parameters without verification. Provide a secure endpoint that generates a short-lived portal session link for clients.

---

## 3. Config-Driven Pricing Architecture (`src/config/pricing.ts`)

To satisfy the developer requirement (*"I as a developer should be able to add, remove, change plans and prices"*), all plan definitions reside in a clean configuration schema:

```typescript
export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  price: number; // in USD
  currency: string;
  interval: 'one_time' | 'month';
  dodoProductId: string;
  featured?: boolean;
  features: string[];
  ctaText: string;
  idealFor: string;
}
```

This decouples the visual presentation from the payment processing logic:
- Adding a new plan takes 10 lines of config.
- Updating prices or features updates the UI and backend validation simultaneously.
- Graceful fallback product IDs allow offline/preview testing without active Dodo API access.

---

## 4. Visual Design & Brand Alignment ("Light Mode Plus")

- **Aesthetic:** `bg-stone-50`, `#FAFAFA` cards, translucent backdrop blur (`backdrop-blur-md bg-white/80`), subtle slate border rings (`border-stone-200/80`), and vibrant brand gradients (Electric Indigo to Sunset Tangerine).
- **Interactive Elements:** Billing interval toggle switch (One-Time Sprint Deposits vs. Monthly Studio Retainers), hover tilt micro-interactions, expandable feature breakdown, and animated celebratory confetti upon successful checkout completion.
- **Human Attribution:** Explicitly attributes studio engineering and architectural leadership to founders Devansh & Heena, keeping 100% human craftsmanship in all copy.

---

## 5. Security & Threat Modeling

| Threat | Risk Level | Mitigation in Phase 9 |
| :--- | :--- | :--- |
| **Tampered Webhook Payload** | Critical | Standard Webhooks HMAC-SHA256 signature verification over raw request body via `client.webhooks.unwrap()`. Rejects invalid signatures with 401. |
| **Webhook Replay Attack** | High | Validation of `webhook-timestamp` (enforced by SDK) and idempotency deduplication by `webhook-id`. |
| **Accidental Live Card Charges** | High | Type-narrowed `dodoEnvironment` defaulting to `'test_mode'` unless `DODO_PAYMENTS_ENVIRONMENT === 'live_mode'` explicitly. |
| **Leaked API Keys** | Critical | Client-side bundle isolation: `DODO_PAYMENTS_API_KEY` and `DODO_PAYMENTS_WEBHOOK_KEY` are only ever accessed in server-side route handlers. Never prefixed with `NEXT_PUBLIC_`. |
| **Unauthenticated Portal Access** | Medium | `/api/customer-portal` validates session before calling `client.customerPortal.create()`. |

---

## 6. Validation Strategy (Nyquist Verification)

- **Static Type Safety:** `pnpm exec tsc --noEmit` verifies strict types for SDK methods, route handler signatures, and pricing configuration.
- **Build Verification:** `pnpm build` verifies that `/pricing`, `/checkout/success`, and `/checkout/cancel` build cleanly and prerender without hydration mismatch.
- **Route Handler Tests:** Test `/api/checkout` with invalid plan IDs (returns 400), valid plan IDs (returns 200 with checkout URL), and verify `/api/webhook/dodo` rejects unsigned POST requests with 401.
