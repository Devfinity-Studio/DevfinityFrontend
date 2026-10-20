# Roadmap

## Phase 1: Foundation
- Setup project configuration and initialize `shadcn/ui`.
- Design the global layout (Header, Footer, layout wrapper).

## Phase 2: Landing Page
- Build the Hero section with engaging copy and call-to-action.
- Build the About section.
- Build the Featured Projects preview section.

## Phase 3: Details & Contact
- Create individual project cards or detailed views.
- Build the Contact section.

## Phase 4: Polish & Launch
- Add micro-animations and transitions.
- Perform SEO optimization (meta tags, sitemap).
- Final cross-browser and mobile testing.

## Phase 5: Ultra-Modern Studio Redesign (Multi-Page Light Theme & Creative Motion)
- **Goal:** Overhaul Devfinity into an ultra-modern, animated Web Developer Studio website with a "Light Mode Plus" aesthetic, vibrant interactive gradients, glassmorphism, and playful micro-interactions.
- **Global Design & Navigation:**
  - Establish "Light Mode Plus" design tokens (soft whites `#FAFAFA`, creams `#F5F5F0`, `bg-stone-50`, electric blue to orchid purple and sunset tangerine gradients).
  - Modern typography pairing (bold creative display sans-serif + sleek monospace accents).
  - Glassmorphic sticky navbar (`backdrop-blur-md bg-white/70`) with animated underline sliders and a magnetic "Let's Build 🚀" CTA button.
  - Interactive custom cursor cues ("View", "Drag") and ambient background glowing mesh blobs.
- **Page 1 (Home & Experience):**
  - Hero with animated gradient typography ("WE BUILD THE DIGITAL FUTURE") and floating, bobbing 3D glassmorphic blocks that tilt on hover.
  - Interactive magnetic action buttons with expanding gradient shadows.
  - 3x2 Bento Grid with glassmorphic cards, hover glows, and floating, clickable tech stack icons (React, Web3, WebGL, Tailwind, Node) with tooltips.
- **Page 2 (About, Work & Services):**
  - "The Process" visual pipeline (Ideate, Design, Build, Launch) featuring an animated scroll-driven light trail.
  - Animated stat counters (e.g., "91+ Projects Done") that count up into view with expandable tech-stack hover cards.
  - "Featured Works" showcase with zoom overlays, custom cursor-follow cues, and interactive project cards.
- **Page 3 (Contact Us):**
  - Dynamic form with animated gradient focus states and floating placeholder transitions.
  - Playful submission animation (paper airplane/spinner -> "Success 🎉" checkmark with confetti particles).
  - Interactive 3D particle/mesh canvas reacting to mouse movements.
  - Spring-physics social grid with glowing hover effects for GitHub, LinkedIn, and Twitter/X.

## Phase 6: Global Compliance, Accessibility & Ethical UI Audit
- **Goal:** Implement strict international legal compliance, WCAG AA accessibility, data privacy consent structures, and ethical design standards across the Devfinity platform.
- **Deliverables:**
  - **1. Legal & Compliance Pages Generation:**
    - Privacy Policy (`/privacy`): Detail data collection, usage, dedicated Data Deletion Requests section/mailto, and Minor Age Consent clause.
    - Terms of Service (`/terms`): Scope of service, liability limitations, intellectual property rights, and jurisdiction.
    - Refund Policy (`/refund`): Clear terms for custom digital software services, payment milestones, and consultation cancellations.
    - Cookie Policy (`/cookies`): Full breakdown of functional, analytical, and marketing cookies with opt-out mechanisms.
    - Business Details Hub / Impressum (`/legal`): Official Devfinity business address (Vadodara, Gujarat, IN), contact information, and tax identification details.
    - Shared Sticky Sidebar Navigation: Clean responsive navigation layout for legal documents with active section spy.
  - **2. Data Privacy & Consent UI:**
    - Cookie Consent Banner: Non-intrusive sticky bottom banner with 'Accept All', 'Reject Non-Essential', and 'Customize' options (with unchecked marketing/analytics defaults) and localStorage persistence.
    - Form Consents: Mandatory, unchecked consent checkbox on all inquiry and contact forms ("I consent to the collection of my details to process this inquiry.") and minimization of required input fields.
  - **3. Accessibility (WCAG AA a11y) Implementation:**
    - Color Contrast Audit: Tune all text and background pairings (especially muted grays on light backgrounds) to meet WCAG AA contrast standards (minimum 4.5:1 for normal text).
    - Screen Reader Optimization: Descriptive ARIA labels on interactive elements, landmark tags, and descriptive `alt` tags on all images.
    - Keyboard Navigation: Visible focus indicator rings (`focus-visible:ring-2 focus-visible:ring-blue-500`) and trap-free tab flow across modals, sliders, and navigation drawers.
  - **4. Ethical UI & Trust Refactoring:**
    - Dark Pattern Removal: Equal visual prominence for 'Cancel'/'Opt-out' vs 'Accept' actions; elimination of artificial scarcity timers.
    - Authentic Social Proof: Ground all representations in verified Devfinity case studies (AsmeePharma, Virat ShivShakti ERP, Rustechnet).
    - Developer Audit Checklist: Verification of 3rd-party tracking scripts, email unsubscribe compliance, asset commercial licensing, and database logging minimization.

## Phase 7: Technical SEO & Generative Engine Optimization (AIO/GEO) Architecture
- **Goal:** Upgrade the Devfinity website's Next.js/React codebase to rank on traditional search engines (Google) and be cited by AI Answer Engines (ChatGPT, Perplexity, Google AI Overviews), maximizing Google Ads Quality Score, lowering CPC, and boosting organic and AI referral conversions.
- **Deliverables:**
  - **1. Semantic HTML & Technical SEO Foundation:**
    - Semantic Tags: Replace generic `<div>` wrappers across layout and page sections with strict semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) to establish clear page hierarchy for AI crawlers.
    - Next.js Metadata API: Implement dynamic `generateMetadata` / comprehensive metadata definitions across all pages with dynamic titles, meta descriptions, OpenGraph tags (`og:title`, `og:description`, `og:image`, `og:type`), Twitter cards, and canonical URLs for every route.
    - Performance & Core Web Vitals: Ensure all images use Next.js `<Image>` with WebP/AVIF formatting, responsive sizing, and lazy loading. Ensure above-the-fold Hero images have the `priority` attribute to optimize LCP (Largest Contentful Paint).
  - **2. AIO (Artificial Intelligence Optimization) Content Structure:**
    - Answer-First Format: Under every `<h2>` heading on the Services and Work pages, write a 40-60 word direct, definitive answer/summary immediately without fluff or jargon.
    - Extraction UI: Structure content into bulleted lists for features, numbered lists for processes, and Markdown-style scannable comparison tables favored by AI retrieval systems.
    - Conversational FAQ Sections: Implement sleek, accordion-style FAQ components at the bottom of Home (`/`) and Services (`/services`) targeting natural prompts clients ask AI (e.g. enterprise ERP tech stacks, Next.js healthcare compliance, performance benchmarks).
  - **3. Advanced JSON-LD Schema Markup:**
    - Organization Schema: On Home and About pages detailing official entity name, founders (Heena & Devansh), logo URL, social links, contact info, and knownAbout topics.
    - FAQPage Schema: Inject dynamic `<script type="application/ld+json">` blocks wrapping all FAQ components so search and AI engines can parse exact Q&A pairs.
    - CreativeWork / SoftwareApplication Schema: On `/work` and `/projects/[id]` portfolio case studies (AsmeePharma, Virat ShivShakti ERP, Rustechnet), detailing tech stack, application category, and industry served.
  - **4. Trust & Authority Signals (AI Citation Readiness):**
    - Visible author attributions, publication dates, and "Last Updated" timestamps on case studies and technical articles.
    - Trust Banner near top of landing pages highlighting verifiable statistics ("91+ Projects Completed", "99.98% Regulatory Uptime"), client credentials, and explicit mentions of the secure tech stack (PostgreSQL, Kinde Auth, tRPC).

## Phase 8: Enterprise Security, Ad-Readiness, Dynamic OG, Bespoke 3D & The Insights & Labs Architecture Hub (Completed)
- **Goal:** Fortify Devfinity's enterprise production posture with strict HTTP security headers, Google Consent Mode v2 and URL UTM ad-attribution pipelines, programmatic OpenGraph social image generation (`@vercel/og`), an editorial `/insights` technical deep-dive architecture hub with explicit Devfinity author provenance, and community leadership authority signals (GDG Baroda DevFest 2025, IIT Bombay Techfest Cozmoclench).
- **Deliverables:**
  - **1. Infrastructure Security & Ad-Tracking:**
    - Strict HTTP Security Headers: Content Security Policy (CSP), Strict-Transport-Security (HSTS), X-Frame-Options, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy configured in `next.config.ts`.
    - Google Consent Mode v2: Connect Cookie Consent Banner to `gtag.js` Consent Mode v2 dispatching `ad_storage`, `ad_user_data`, `ad_personalization`, and `analytics_storage` status.
    - UTM Attribution Capture: Client-side URL hook capturing `utm_source`, `utm_campaign`, `utm_medium`, `utm_term`, and `utm_content` automatically injected into contact form submissions and passed to the intake API without page reloads.
  - **2. Dynamic OpenGraph Social Image Generation (`@vercel/og`):**
    - Programmatic social share image generation using Next.js `ImageResponse` for dynamic `/projects/[id]` case studies and `/insights` articles with custom typography, tech stack badges, and Devfinity branding.
  - **3. Programmatic SEO & The 'Insights' Technical Architecture Hub:**
    - Dedicated `/insights` hub and individual article routes (`/insights/[slug]`) engineered with Light Mode Plus glassmorphism, semantic article markup, reading times, and Next.js Metadata API.
    - Explicit Attribution Override: Zero AI tooling mentions; all architectural designs, codebases, and analyses are explicitly authored by Devfinity founders Heena & Devansh.
    - Seed Technical Deep-Dives:
      1. *"Migrating Enterprise Systems: Why We Choose the T3 Stack & Kinde Auth Over Vite"*
      2. *"High-Performance Workflows with Next.js, TypeScript, and Drizzle ORM"*
  - **4. Community Authority & Leadership Footprint:**
    - Visually striking 'Community & Leadership' showcase highlighting real-world technical footprint: organizing GDG Baroda DevFest 2025 and robotics competitions at IIT Bombay's Techfest (Cozmoclench).
## Phase 9: Client Authentication System Architecture (Better Auth & PostgreSQL/Neon)
- **Goal:** Implement a production-grade, secure authentication system using Better Auth backed by PostgreSQL (Neon Serverless), establishing client accounts, session cookies, OAuth & credentials login, protected dashboard routing, and user profile management in Devfinity's "Light Mode Plus" aesthetic.
- **Deliverables:**
  - **1. Better Auth & Database Engine Setup:**
    - Install `better-auth`, `pg` / `@neondatabase/serverless`, and configure schema migrations.
    - Setup `src/lib/auth.ts` (server instance) and `src/lib/auth-client.ts` (React client hooks).
    - Configure environment variables (`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `DATABASE_URL`).
  - **2. Next.js 16 App Router Route Handlers & Middleware:**
    - Mount Better Auth wildcard route handler at `src/app/api/auth/[...all]/route.ts`.
    - Protect client dashboard and account areas in `src/proxy.ts` (Next.js 16 network boundary).
  - **3. Authentication UI & Session Components ("Light Mode Plus" Aesthetic):**
    - Sign-In & Sign-Up modal/page (`/auth/sign-in`, `/auth/sign-up`) with email/password and social login options.
    - User Profile & Session Dropdown in Navbar showing authenticated client status, avatar, and sign-out button.
    - Protected Client Dashboard (`/dashboard`) displaying active client session, project inquiry status, and billing shortcuts.
  - **4. Brand & Security Compliance:**
    - Canonical URL compliance `https://devfinity.net`.
    - Strict human craftsmanship attributed to Devansh & Heena. Zero AI tool citations in customer-facing UI.

## Phase 10: Dodo Payments Integration & Studio Retainer Checkout Architecture (@dodopayments/better-auth & Next.js 16 App Router)
- **Goal:** Integrate Dodo Payments into Devfinity's Next.js 16 App Router architecture using `@dodopayments/better-auth` as the Merchant of Record (MoR), linking authenticated client accounts to Dodo customers, enabling transparent studio pricing, one-time project sprint deposits, recurring retainer subscriptions, cryptographic webhook verification via Standard Webhooks, and self-serve customer billing portal sessions.
- **Deliverables:**
  - **1. Dodo Better Auth Plugin & Core Environment Configuration:**
    - Install and configure `@dodopayments/better-auth` and `dodopayments` SDK with TypeScript strict type definitions.
    - Synchronize Better Auth users with Dodo customer records on signup (`createCustomerOnSignUp: true`).
    - Setup `src/lib/dodo-env.ts` and `src/lib/dodo.ts` environment helpers defaulting safely to `test_mode` during development.
    - Configure environment variables (`DODO_PAYMENTS_API_KEY`, `DODO_PAYMENTS_WEBHOOK_KEY`, `DODO_PAYMENTS_ENVIRONMENT`, `DODO_PAYMENTS_RETURN_URL`).
  - **2. Next.js App Router API Route Handlers:**
    - Checkout Session Endpoint (`/api/checkout`): Create authenticated checkout sessions with signed-in user metadata, dynamic product cart, and return URLs.
    - Webhook Verification Route (`/api/webhook/dodo`): Cryptographic HMAC-SHA256 signature verification over raw request body (`webhook-id`, `webhook-timestamp`, `webhook-signature`), handling `payment.succeeded`, `subscription.active`, `subscription.renewed`, and `subscription.cancelled` with idempotency.
    - Customer Portal Route (`/api/customer-portal`): Authenticated endpoint generating time-bound portal sessions for clients to view invoices and manage payment methods.
  - **3. Studio Retainer & Pricing Showcase UI ("Light Mode Plus" Aesthetic):**
    - High-conversion pricing & package tier selector (`/pricing` or embedded on `/services`) styled with glassmorphism, gradient badges, and interactive feature matrices (Sprint Deposits, Full-Stack Retainers, Advisory Sprints).
    - Client-side checkout triggers with overlay or redirect flows and clear feedback.
    - Post-checkout confirmation routes (`/checkout/success` and `/checkout/cancel`) with clear client onboarding steps and human attribution to Devansh & Heena.
  - **4. Compliance & Merchant of Record Alignment:**
    - Cross-link MoR invoicing and taxation transparency in Devfinity legal documentation (`/refund`, `/terms`, `/privacy`).
    - Adhere strictly to Devfinity AGENTS.md standards: canonical domain `https://devfinity.net`, zero AI mentions in client-facing copy, attributed to Devansh & Heena.

