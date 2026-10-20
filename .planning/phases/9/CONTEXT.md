# Phase 9: Client Authentication System Architecture (Better Auth & PostgreSQL/Neon) — Context

**Date:** 2026-10-20  
**Phase:** 9  
**Status:** Ready for Planning & Immediate Execution  
**Source:** User Requirement (Authentication prerequisite before Dodo Payments integration)

---

## 1. Executive Summary & Objective

Implement a production-grade, secure authentication system using **Better Auth** backed by **PostgreSQL (Neon Serverless)**.

This phase equips Devfinity with authenticated client accounts, session cookies, credential-based sign-in/sign-up, protected dashboard routes, and user profile management in Devfinity's "Light Mode Plus" glassmorphic studio aesthetic.

Crucially, Better Auth is chosen because of its official first-class `@dodopayments/better-auth` plugin, ensuring a seamless, native bridge into Phase 10 (Dodo Payments Integration & Retainer Checkout).

All customer-facing UI, documentation, and metadata follow strict human craftsmanship attributed directly to founders Devansh & Heena (with zero AI tool accreditation) and maintain the canonical domain `https://devfinity.net`.

---

## 2. Core Implementation Decisions

### 2.1 Better Auth & Database Engine
- **Auth Engine:** `better-auth` (v1.x) with React client hooks (`better-auth/react`).
- **Database Engine:** PostgreSQL using `@neondatabase/serverless` / `pg` connection pool.
- **Database Connection String:** Configured via `DATABASE_URL` in `.env.local` with fallback mock/memory adapter or graceful failure modes for local builds when the database is offline.
- **Core Schema Tables:**
  - `user`: `id`, `name`, `email`, `emailVerified`, `image`, `createdAt`, `updatedAt` (and ready for `dodoCustomerId` in Phase 10).
  - `session`: `id`, `userId`, `token`, `expiresAt`, `ipAddress`, `userAgent`, `createdAt`, `updatedAt`.
  - `account`: `id`, `userId`, `accountId`, `providerId`, `accessToken`, `refreshToken`, `expiresAt`, `password`.
  - `verification`: `id`, `identifier`, `value`, `expiresAt`, `createdAt`, `updatedAt`.

### 2.2 Next.js 16 App Router Integration
- **Server Auth Instance (`src/lib/auth.ts`):** Initializes `betterAuth` with PostgreSQL pool, email/password credentials provider, session expiration policies, and secret configuration.
- **Browser Client (`src/lib/auth-client.ts`):** Exports `createAuthClient` with `signIn`, `signUp`, `signOut`, `useSession`.
- **Catch-All Route Handler (`src/app/api/auth/[...all]/route.ts`):** Mounts `toNextJsHandler(auth.handler)` for `GET` and `POST`.
- **Network Boundary Protection (`src/proxy.ts`):** Next.js 16 proxy intercepts requests to `/dashboard` and checks for session cookies, redirecting unauthenticated visitors to `/auth/sign-in?callbackUrl=/dashboard`.

### 2.3 User Interface & Client Experience ("Light Mode Plus")
- **Sign-In Page (`/auth/sign-in`):**
  - Glassmorphic card (`backdrop-blur-md bg-white/80 border border-stone-200/80 shadow-xl`).
  - Clean credentials form (Email, Password) with inline validation, loading states, and error toasts.
  - "Don't have an account? Sign up" toggle link.
- **Sign-Up Page (`/auth/sign-up`):**
  - Clean registration form (Full Name, Email, Password, Confirm Password).
  - Mandatory privacy consent checkbox adhering to Phase 6 compliance ("I agree to Devfinity Terms of Service and Privacy Policy").
- **Client Dashboard (`/dashboard`):**
  - Protected client workspace displaying active session status, client name, email, project inquiry history, and quick access to studio services and upcoming retainer billing (Phase 10).
- **Navigation Integration:**
  - Navbar updates to show a "Client Portal / Sign In" button or an authenticated User Avatar Dropdown with "Dashboard" and "Sign Out" actions.

---

## 3. Success Metrics

1. `pnpm exec tsc --noEmit` exits with 0 errors across all auth files, client hooks, and route handlers.
2. `pnpm build` completes with 0 errors, prerendering auth pages and dashboard.
3. Sign-in, sign-up, and sign-out flows execute smoothly with reactive session state in the browser.
4. Unauthenticated visits to `/dashboard` are properly redirected to `/auth/sign-in`.
