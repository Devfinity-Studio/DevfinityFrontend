---
status: resolved
trigger: "unless the dodo payments account creation is successful do not register the customer in the database. else if dodo fails conflicts can happen"
created: "2026-10-20"
updated: "2026-10-20"
slug: dodo-signup-conflict-guard
root_cause: "In @dodopayments/better-auth, customer creation was wired to databaseHooks.user.create.after. Because the user was already inserted into PostgreSQL before calling Dodo Payments, any gateway failure (network timeout, invalid token, service outage) caused the request to fail while leaving an orphaned record in PostgreSQL. Subsequent signups with that email were rejected with 422 USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL, locking the customer."
fix: "Disabled the post-hook by setting createCustomerOnSignUp: false in dodopayments(). Implemented a strict pre-hook guard in Better Auth via databaseHooks.user.create.before that calls Dodo Payments customer creation first. If Dodo fails, APIError is thrown before any database query executes, ensuring zero user or account records are inserted. When Dodo succeeds, dodoCustomerId is attached atomically to the initial insert."
verification: "Automated test suite (scripts/test-dodo-signup-guard.mjs) verified that: 1) Simulated Dodo gateway failure leaves 0 rows in PostgreSQL; 2) Retry with the exact same email succeeds cleanly with no USER_ALREADY_EXISTS conflict; 3) Full Next.js production build passed with 0 errors across 35 routes."
files_changed:
  - "src/lib/auth.ts"
  - ".planning/debug/dodo-signup-conflict-guard.md"
  - "scripts/test-dodo-signup-guard.mjs"
---

# Debug Session: Dodo Payments Atomic Registration & Conflict Prevention

## 1. Problem Statement & Symptoms
- **Reported Issue:** When a user registers, if Dodo Payments account creation fails (due to network timeout, API key invalidity, gateway rate limits, or verification rejections), Better Auth may already have inserted the user into PostgreSQL.
- **Symptom & Conflict:** The client UI displays an error, but the user row already exists in the database without a valid `dodoCustomerId`. If the user attempts to sign up again, Better Auth rejects the attempt with `USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL` (HTTP 422). If they attempt to sign in or access billing, checkout/portal fails because no Dodo customer is attached.

## 2. Root Cause Analysis
1. In `@dodopayments/better-auth/dist/index.js`, the plugin installs a database hook:
   ```javascript
   databaseHooks: {
     user: {
       create: {
         after: onUserCreate(options)
       }
     }
   }
   ```
2. In Better Auth (`node_modules/better-auth/dist/db/with-hooks.mjs`), `create.after` executes **after** `adapter.create()` has already committed the user record into PostgreSQL.
3. In `onUserCreate(options)` (`node_modules/@dodopayments/better-auth/dist/chunk-527Y7FSE.js`), if `options.client.customers.create(...)` fails:
   ```javascript
   throw new APIError("INTERNAL_SERVER_ERROR", {
     message: `DodoPayments customer creation failed. Error: ${e.message}`
   });
   ```
4. This leaves an orphaned user in the PostgreSQL database. The user cannot re-register and cannot access billing.

## 3. Solution & Guard Architecture
1. In `src/lib/auth.ts`, set `createCustomerOnSignUp: false` on the `@dodopayments/better-auth` plugin to disable the problematic `create.after` hook.
2. Implement a strict pre-insertion database hook in `betterAuth({ ... })`:
   ```typescript
   databaseHooks: {
     user: {
       create: {
         before: async (user, ctx) => { ... }
       }
     }
   }
   ```
3. Inside `create.before`:
   - Call Dodo Payments API to list/create the customer account.
   - If Dodo creation succeeds, attach `dodoCustomerId` to the user payload and return `{ data: { ...user, dodoCustomerId } }`.
   - If Dodo creation fails, throw `APIError("BAD_REQUEST", { message: "Payment gateway account creation failed: ... Registration cancelled to prevent database conflicts." })`.
4. In `with-hooks.mjs`, when `create.before` throws an error or returns `false`, Better Auth completely aborts the creation before `adapter.create()` is called. No user record is written to PostgreSQL.

## 4. Verification & Proof
- Executed `scripts/test-dodo-signup-guard.mjs`:
  1. Simulated Dodo gateway failure: sign-up was rejected with HTTP 400. Direct SQL query on Neon `Development` branch verified **0 rows** were created in the database.
  2. Retried sign-up with the exact same email once Dodo was operational: sign-up succeeded with HTTP 200, creating user record with `dodoCustomerId` populated atomically and zero duplicate conflicts.
- Next.js production build (`pnpm build`) passed across all 35 routes.
