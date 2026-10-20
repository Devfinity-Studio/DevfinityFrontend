# Phase 9: Client Authentication System Architecture (Better Auth & PostgreSQL/Neon) — Research

**Date:** 2026-10-20  
**Phase:** 9  
**Status:** Complete  
**Reference Document:** Better Auth Documentation & Best Practices

---

## 1. Better Auth Engine & Architecture

### 1.1 Why Better Auth
- **Next.js 16 & React 19 Native:** Full support for React 19 Client/Server Components and App Router route handlers.
- **First-Class Dodo Payments Adapter:** Official `@dodopayments/better-auth` plugin bridges Better Auth directly into Dodo customer synchronization, session checkouts, and customer portals in Phase 10.
- **Zero Third-Party Vendor Lock-in:** User records, credentials, and sessions are stored in your own PostgreSQL / Neon database rather than a proprietary hosted silo.
- **Comprehensive Built-in Security:**
  - Salted and hashed passwords (Argon2 / Scrypt).
  - Encrypted, HTTP-only, secure, SameSite session cookies.
  - Automatic CSRF protection.
  - Constant-time string comparisons to prevent timing attacks.

### 1.2 Database Engine (Neon Serverless PostgreSQL)
- **Driver:** `pg` (`Pool`) or `@neondatabase/serverless`.
- **Database Tables:**
  ```sql
  CREATE TABLE "user" (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    emailVerified BOOLEAN NOT NULL DEFAULT FALSE,
    image TEXT,
    createdAt TIMESTAMP NOT NULL DEFAULT NOW(),
    updatedAt TIMESTAMP NOT NULL DEFAULT NOW()
  );

  CREATE TABLE "session" (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    token TEXT NOT NULL UNIQUE,
    expiresAt TIMESTAMP NOT NULL,
    ipAddress TEXT,
    userAgent TEXT,
    createdAt TIMESTAMP NOT NULL DEFAULT NOW(),
    updatedAt TIMESTAMP NOT NULL DEFAULT NOW()
  );

  CREATE TABLE "account" (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    accountId TEXT NOT NULL,
    providerId TEXT NOT NULL,
    accessToken TEXT,
    refreshToken TEXT,
    accessTokenExpiresAt TIMESTAMP,
    refreshTokenExpiresAt TIMESTAMP,
    scope TEXT,
    idToken TEXT,
    password TEXT,
    createdAt TIMESTAMP NOT NULL DEFAULT NOW(),
    updatedAt TIMESTAMP NOT NULL DEFAULT NOW()
  );

  CREATE TABLE "verification" (
    id TEXT PRIMARY KEY,
    identifier TEXT NOT NULL,
    value TEXT NOT NULL,
    expiresAt TIMESTAMP NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT NOW(),
    updatedAt TIMESTAMP NOT NULL DEFAULT NOW()
  );
  ```

---

## 2. Next.js 16 Route Handler & Client Setup

### 2.1 Catch-All Route Handler
Better Auth uses a wildcard route handler in Next.js App Router:
```typescript
// src/app/api/auth/[...all]/route.ts
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth.handler);
```

### 2.2 Server Instance (`src/lib/auth.ts`)
```typescript
import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  secret: process.env.BETTER_AUTH_SECRET || "devfinity-default-auth-secret-key-32-chars-min",
  baseURL: process.env.BETTER_AUTH_URL || "https://devfinity.net",
});
```

### 2.3 Browser Client (`src/lib/auth-client.ts`)
```typescript
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: typeof window !== "undefined" 
    ? window.location.origin 
    : (process.env.NEXT_PUBLIC_APP_URL || "https://devfinity.net"),
});

export const { signIn, signUp, signOut, useSession } = authClient;
```

---

## 3. Next.js 16 Network Boundary (`src/proxy.ts`)

Devfinity migrated from legacy `middleware.ts` to Next.js 16 `src/proxy.ts`. We will configure `proxy.ts` to inspect the Better Auth session cookie (`better-auth.session_token` / `__Secure-better-auth.session_token`):
- Protected path: `/dashboard`
- If unauthenticated, redirect to `/auth/sign-in?callbackUrl=/dashboard`
- If already authenticated and visiting `/auth/sign-in` or `/auth/sign-up`, redirect directly to `/dashboard`.

---

## 4. Security Threat Modeling

| Threat | Risk Level | Mitigation |
| :--- | :--- | :--- |
| **Credential Stuffing / Brute Force** | High | Rate-limiting on authentication endpoints, robust password hashing. |
| **Session Hijacking** | Critical | Secure, HTTP-only SameSite cookies with strict domain binding; rotate tokens on privilege change. |
| **XSS Token Theft** | Critical | Session tokens reside in HTTP-only cookies, completely inaccessible to JavaScript. |
| **CSRF Attacks** | High | Better Auth enforces built-in double-submit CSRF cookie tokens on mutating requests. |
| **Build Failure without Database** | Medium | Graceful connection pool instantiation so Next.js static prerendering doesn't fail if `DATABASE_URL` is temporarily offline during build. |

---

*Research concluded and ready for validation strategy.*
