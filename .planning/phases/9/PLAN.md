# Phase 9: Client Authentication System Architecture (Better Auth & PostgreSQL/Neon)

**Status:** Ready for Execution  
**Plan Date:** 2026-10-20  
**Prerequisites:** [CONTEXT.md](file:///e:/work/DevfinityFrontend/.planning/phases/9/CONTEXT.md), [RESEARCH.md](file:///e:/work/DevfinityFrontend/.planning/phases/9/RESEARCH.md), [VALIDATION.md](file:///e:/work/DevfinityFrontend/.planning/phases/9/VALIDATION.md)  
**Target Branch:** `prod`  
**Attribution:** Devansh & Heena  
**Canonical Domain:** `https://devfinity.net`  

---

## Goal Description

Establish a production-grade authentication infrastructure for Devfinity using Better Auth backed by PostgreSQL/Neon. This phase introduces authenticated client accounts, session cookies, credentials sign-in/sign-up, protected client dashboard routing, and navbar session state in the studio's "Light Mode Plus" aesthetic, laying the foundational prerequisite for Phase 10 (Dodo Payments Integration).

---

## Execution Waves & Task Breakdown

### Wave 1: Core Engine, Database & API Routing

- [ ] **Task 9-01-01: Install `better-auth` and `pg` Database Dependencies**
  - **Action:** Install `better-auth`, `pg`, and `@types/pg`, updating `.env.example`.
  - **Files:**
    - `[MODIFY]` [`package.json`](file:///e:/work/DevfinityFrontend/package.json)
    - `[MODIFY]` [`.env.example`](file:///e:/work/DevfinityFrontend/.env.example)
  - **Details:**
    - Ensure package versions align with Next.js 16 and React 19.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-01-02: Configure Better Auth Server Instance & React Client**
  - **Action:** Create `src/lib/auth.ts` (server-side Better Auth initialization) and `src/lib/auth-client.ts` (React client hooks).
  - **Files:**
    - `[NEW]` [`src/lib/auth.ts`](file:///e:/work/DevfinityFrontend/src/lib/auth.ts)
    - `[NEW]` [`src/lib/auth-client.ts`](file:///e:/work/DevfinityFrontend/src/lib/auth-client.ts)
  - **Details:**
    - Configure PostgreSQL connection pool with graceful build-time handling.
    - Enable email/password authentication with 7-day session duration.
    - Export `signIn`, `signUp`, `signOut`, and `useSession` from `auth-client.ts`.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-01-03: Mount Better Auth Catch-All API Route Handler**
  - **Action:** Mount the wildcard handler at `src/app/api/auth/[...all]/route.ts`.
  - **Files:**
    - `[NEW]` [`src/app/api/auth/[...all]/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/auth/[...all]/route.ts)
  - **Details:**
    - Export `toNextJsHandler(auth.handler)` for `GET` and `POST`.
  - **Verification:** `pnpm exec tsc --noEmit`

---

### Wave 2: Authentication UI & Protected Dashboard ("Light Mode Plus")

- [ ] **Task 9-02-01: Build Glassmorphic Sign-In Page (`/auth/sign-in`)**
  - **Action:** Create `src/app/auth/sign-in/page.tsx` with email/password inputs, loading indicators, error toast feedback, and link to sign-up.
  - **Files:**
    - `[NEW]` [`src/app/auth/sign-in/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/auth/sign-in/page.tsx)
  - **Details:**
    - Styled with `bg-stone-50`, glass card (`backdrop-blur-md bg-white/80 border border-stone-200/80`), gradient glow accents, and Next.js Metadata API.
    - Wrap search param callback resolution in `<Suspense>`.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-02-02: Build Glassmorphic Sign-Up Page (`/auth/sign-up`)**
  - **Action:** Create `src/app/auth/sign-up/page.tsx` with registration inputs (Full Name, Email, Password) and mandatory privacy/terms agreement checkbox.
  - **Files:**
    - `[NEW]` [`src/app/auth/sign-up/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/auth/sign-up/page.tsx)
  - **Details:**
    - Strict input validation, animated state transitions, and seamless redirect to dashboard upon account creation.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-02-03: Build Protected Client Dashboard (`/dashboard`)**
  - **Action:** Create `src/app/dashboard/page.tsx` displaying authenticated client overview, active session metrics, project intake history, and quick links to studio services.
  - **Files:**
    - `[NEW]` [`src/app/dashboard/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/dashboard/page.tsx)
  - **Details:**
    - Client component checking session via `useSession()`, showing pleasant loading spinner before rendering dashboard content or redirecting if unauthenticated.
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-02-04: Configure Network Boundary Protection in `src/proxy.ts`**
  - **Action:** Update `src/proxy.ts` to inspect session cookies on `/dashboard` routes, redirecting unauthenticated visitors to `/auth/sign-in`.
  - **Files:**
    - `[MODIFY]` [`src/proxy.ts`](file:///e:/work/DevfinityFrontend/src/proxy.ts)
  - **Verification:** `pnpm exec tsc --noEmit`

---

### Wave 3: Navigation Integration & Full Build Verification

- [ ] **Task 9-03-01: Update Global Navbar with Client Session Dropdown & Sign-In Link**
  - **Action:** Wire `useSession()` into `src/components/Navbar.tsx` to render an authenticated User Avatar Dropdown with "Dashboard" & "Sign Out" or a sleek "Client Portal" sign-in button.
  - **Files:**
    - `[MODIFY]` [`src/components/Navbar.tsx`](file:///e:/work/DevfinityFrontend/src/components/Navbar.tsx)
  - **Details:**
    - Works smoothly alongside existing navigation items ("About", "Services", "Work", "Insights", "Labs", "Contact").
  - **Verification:** `pnpm exec tsc --noEmit`

- [ ] **Task 9-03-02: Execute End-to-End Build and Verification Loop**
  - **Action:** Execute `pnpm exec tsc --noEmit` and `pnpm build` to verify that all new auth routes and components compile cleanly without warnings or static errors.
  - **Verification:**
    - `pnpm exec tsc --noEmit` -> 0 errors
    - `pnpm build` -> 0 errors
