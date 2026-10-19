# Codebase Structure

**Architecture Mapping Date:** 2026-10-19  
**Repository:** `AstronautGuy/DevfinityFrontend`  
**Root Path:** `e:\work\DevfinityFrontend`  
**Active Production Branch:** `prod`  
**Canonical Domain:** `https://devfinity.net`  
**Founders & Key Authors:** Devansh & Heena

---

## 1. Directory Tree Overview

```
DevfinityFrontend/
├── .github/
│   └── dependabot.yml                  # Automated dependency vulnerability updates
├── .planning/                          # GSD planning, codebase intelligence & roadmap system
│   ├── codebase/                       # 7 structured codebase intelligence documents
│   │   ├── ARCHITECTURE.md             # System layers, component diagrams & design patterns
│   │   ├── CONCERNS.md                 # Technical debt, risk assessments & mitigations
│   │   ├── CONVENTIONS.md              # Code styling, naming, GSAP & WCAG conventions
│   │   ├── INTEGRATIONS.md             # External APIs, GTM, analytics, and schema integrations
│   │   ├── STACK.md                    # Core language, framework, styling & tool stack
│   │   ├── STRUCTURE.md                # Directory hierarchy, route inventory & component map
│   │   └── TESTING.md                  # Testing posture, coverage status & QA roadmap
│   ├── phases/                         # Milestone specifications & phase execution plans
│   ├── PROJECT.md                      # Project definition, core values & architectural memory
│   ├── REQUIREMENTS.md                 # Business & technical requirements traceability
│   ├── ROADMAP.md                      # Milestone roadmaps across Phases 1-8
│   └── STATE.md                        # Active project state & evolution context
├── public/                             # Publicly served static brand assets
│   ├── devfinity.png                   # Official high-resolution brand logo
│   └── favicons/                       # Multi-resolution favicon suite & site.webmanifest
├── src/
│   ├── app/                            # Next.js 16 App Router routes, layouts & Edge handlers
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts            # POST endpoint forwarding inquiries to Web3Forms
│   │   ├── connect/
│   │   │   └── page.tsx                # Guided 4-step consultation wizard route
│   │   ├── contact/
│   │   │   └── page.tsx                # Dedicated quick inquiry route with confetti form
│   │   ├── cookies/
│   │   │   └── page.tsx                # Cookie Policy with shared LegalLayout
│   │   ├── insights/
│   │   │   ├── [slug]/
│   │   │   │   ├── opengraph-image.tsx # Edge dynamic 1200x630 OG image generator for articles
│   │   │   │   └── page.tsx            # Editorial technical deep-dive article reader
│   │   │   └── page.tsx                # Editorial Insights & Thought Leadership Hub
│   │   ├── labs/
│   │   │   └── page.tsx                # Devfinity Labs open-source & IoT hardware bridge route
│   │   ├── legal/
│   │   │   └── page.tsx                # Master Legal Portal & Compliance index
│   │   ├── privacy/
│   │   │   └── page.tsx                # Privacy Policy with mandatory consent specifications
│   │   ├── projects/
│   │   │   └── [id]/
│   │   │       └── page.tsx            # Dynamic route for in-depth client case studies
│   │   ├── refund/
│   │   │   └── page.tsx                # Refund & Milestone Payment Policy
│   │   ├── services/
│   │   │   └── page.tsx                # Full-Stack & ERP capability showcase route
│   │   ├── terms/
│   │   │   └── page.tsx                # Terms of Service & Enterprise SLA route
│   │   ├── work/
│   │   │   └── page.tsx                # Portfolio work showcase & client deployment index
│   │   ├── globals.css                 # Tailwind 4 theme, Light Mode Plus tokens & OKLCH variables
│   │   ├── layout.tsx                  # Root layout, GTM, Consent Mode v2, Ahrefs, schemas
│   │   ├── opengraph-image.tsx         # Edge dynamic 1200x630 OG image generator for root
│   │   ├── page.tsx                    # Landing page RSC entry point
│   │   ├── robots.ts                   # Search crawler access directives & sitemap declaration
│   │   └── sitemap.ts                  # Programmatic sitemap index across all 18 routes
│   ├── components/                     # Reusable UI modules & Client Page Orchestrators
│   │   ├── ui/                         # shadcn/ui headless Radix-based primitives
│   │   │   ├── button.tsx              # Button with variant styling via CVA
│   │   │   ├── card.tsx                # Card component container and subcomponents
│   │   │   ├── form.tsx                # React Hook Form bridge components
│   │   │   ├── input.tsx               # Styled form input element
│   │   │   ├── label.tsx               # Accessible form label primitive
│   │   │   └── textarea.tsx            # Multi-line text input primitive
│   │   ├── AboutSection.tsx            # Studio mission and craftsmanship philosophy
│   │   ├── AccordionFAQ.tsx            # Accessible FAQ accordion with Schema.org FAQPage microdata
│   │   ├── AmbientMesh.tsx             # Ambient background mesh gradient
│   │   ├── BentoGridSection.tsx        # Glassmorphic bento grid showcase
│   │   ├── Bespoke3DStudioCanvas.tsx   # Three.js interactive 3D WebGL core & satellite canvas
│   │   ├── CommunityLeadershipSection.tsx # GDG DevFest & IIT Bombay leadership showcase
│   │   ├── ComparisonSlider.tsx        # Interactive split comparison slider
│   │   ├── ConnectClient.tsx           # Connect page interactive orchestrator
│   │   ├── ConnectFormWizard.tsx       # 4-step sliding track consultation intake wizard
│   │   ├── ContactSection.tsx          # Contact section container
│   │   ├── CookieConsentBanner.tsx     # Consent Mode v2 banner with custom preference drawer
│   │   ├── CoreCapabilitiesSection.tsx # Architectural capabilities feature cards
│   │   ├── CustomCursor.tsx            # Smooth custom cursor with hover state scaling
│   │   ├── FeaturedProjectsSection.tsx # Production case studies with authentic client previews
│   │   ├── Footer.tsx                  # Global studio footer with founder attribution & socials
│   │   ├── GSAPProvider.tsx            # Global GSAP & ScrollTrigger provider
│   │   ├── Header.tsx                  # Sticky glassmorphic navigation header with mobile drawer
│   │   ├── HeroFloating3D.tsx          # Three.js floating polyhedron hero visualization
│   │   ├── HeroSection.tsx             # Primary landing hero presentation
│   │   ├── HomeClient.tsx              # Homepage interactive master orchestrator
│   │   ├── InsightsClient.tsx          # Insights hub search, filtering & article card viewer
│   │   ├── LabsClient.tsx              # Labs interactive hardware/IoT & open-source showcase
│   │   ├── LegalLayout.tsx             # Shared sticky-sidebar layout for all 5 compliance pages
│   │   ├── MagneticButton.tsx          # Cursor-attracting button micro-interaction
│   │   ├── MagneticLink.tsx            # Magnetic navigation link wrapper
│   │   ├── ParticleMeshCanvas.tsx      # Particle field background canvas
│   │   ├── ProcessPipeline.tsx         # 4-stage engineering lifecycle light trail
│   │   ├── ServicesClient.tsx          # Services route interactive controller
│   │   ├── StatCounters.tsx            # Interactive count-up metric counters
│   │   ├── StudioContactForm.tsx       # Main inquiry form with confetti, toast & UTM capture
│   │   ├── TiltCard.tsx                # 3D interactive tilt container with perspective
│   │   ├── TrustBanner.tsx             # Social proof & enterprise credibility badges
│   │   └── WorkClient.tsx              # Work portfolio interactive orchestrator
│   ├── data/                           # Structured static application data
│   │   ├── insightsData.ts             # Editorial articles, authors, tags & code snippets
│   │   └── openGraphDefaults.ts        # Shared OG image dimensions and typography configs
│   ├── hooks/                          # Custom React hooks
│   │   └── useUtmCapture.ts            # Client-side UTM query parameter capture & session caching
│   ├── lib/                            # Helper utilities
│   │   └── utils.ts                    # Class merging utility (clsx + tailwind-merge)
│   ├── proxy.ts                        # Next.js 16 Proxy Network Boundary
│   └── types/                          # Global ambient TypeScript definitions
│       └── global.d.ts                 # Window dataLayer interface augmentations
├── .env.local                          # Local environment variables (WEB3FORMS_KEY, VERCEL_*)
├── .gitignore                          # Git exclusions (.env, node_modules, .next)
├── AGENTS.md                           # Strict project rules: canonical domain, authors, git push
├── components.json                     # shadcn/ui configuration
├── eslint.config.mjs                   # ESLint 9 Flat Config
├── next.config.ts                      # Security headers, redirects & Next.js settings
├── package.json                        # Project dependencies and Turbopack scripts
├── pnpm-lock.yaml                      # Lockfile for pnpm package manager
├── pnpm-workspace.yaml                 # Workspace definition file
├── postcss.config.mjs                  # PostCSS binding for @tailwindcss/postcss
├── README.md                           # Repository documentation
└── tsconfig.json                       # TypeScript compiler options & `@/*` path mapping
```

---

## 2. Key Entry Points & Routes

| Route | File Path | Type | Role | Canonical URL |
| :--- | :--- | :--- | :--- | :--- |
| `/` | [`src/app/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/page.tsx) | Server (RSC) | Master landing page; renders [`HomeClient`](file:///e:/work/DevfinityFrontend/src/components/HomeClient.tsx) | `https://devfinity.net` |
| `/services` | [`src/app/services/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/services/page.tsx) | Server (RSC) | Capability deep dives; renders [`ServicesClient`](file:///e:/work/DevfinityFrontend/src/components/ServicesClient.tsx) | `https://devfinity.net/services` |
| `/work` | [`src/app/work/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/work/page.tsx) | Server (RSC) | Case study deployments; renders [`WorkClient`](file:///e:/work/DevfinityFrontend/src/components/WorkClient.tsx) | `https://devfinity.net/work` |
| `/insights` | [`src/app/insights/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/insights/page.tsx) | Server (RSC) | Editorial hub; renders [`InsightsClient`](file:///e:/work/DevfinityFrontend/src/components/InsightsClient.tsx) | `https://devfinity.net/insights` |
| `/insights/[slug]` | [`src/app/insights/[slug]/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/insights/[slug]/page.tsx) | Server (RSC) | Technical article reader with JSON-LD `TechArticle` schema | `https://devfinity.net/insights/{slug}` |
| `/labs` | [`src/app/labs/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/labs/page.tsx) | Server (RSC) | Devfinity Labs open-source & IoT; renders [`LabsClient`](file:///e:/work/DevfinityFrontend/src/components/LabsClient.tsx) | `https://devfinity.net/labs` |
| `/contact` | [`src/app/contact/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/contact/page.tsx) | Server (RSC) | Dedicated contact route with [`StudioContactForm`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx) | `https://devfinity.net/contact` |
| `/connect` | [`src/app/connect/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/connect/page.tsx) | Server (RSC) | Guided consultation route; renders [`ConnectClient`](file:///e:/work/DevfinityFrontend/src/components/ConnectClient.tsx) | `https://devfinity.net/connect` |
| `/projects/[id]` | [`src/app/projects/[id]/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/projects/[id]/page.tsx) | Server (RSC) | Dynamic project case viewer | `https://devfinity.net/projects/{id}` |
| `/privacy` | [`src/app/privacy/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/privacy/page.tsx) | Server (RSC) | Privacy Policy in [`LegalLayout`](file:///e:/work/DevfinityFrontend/src/components/LegalLayout.tsx) | `https://devfinity.net/privacy` |
| `/terms` | [`src/app/terms/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/terms/page.tsx) | Server (RSC) | Terms of Service in [`LegalLayout`](file:///e:/work/DevfinityFrontend/src/components/LegalLayout.tsx) | `https://devfinity.net/terms` |
| `/refund` | [`src/app/refund/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/refund/page.tsx) | Server (RSC) | Refund & Cancellation in [`LegalLayout`](file:///e:/work/DevfinityFrontend/src/components/LegalLayout.tsx) | `https://devfinity.net/refund` |
| `/cookies` | [`src/app/cookies/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/cookies/page.tsx) | Server (RSC) | Cookie Policy in [`LegalLayout`](file:///e:/work/DevfinityFrontend/src/components/LegalLayout.tsx) | `https://devfinity.net/cookies` |
| `/legal` | [`src/app/legal/page.tsx`](file:///e:/work/DevfinityFrontend/src/app/legal/page.tsx) | Server (RSC) | Legal & Compliance Portal Index in [`LegalLayout`](file:///e:/work/DevfinityFrontend/src/components/LegalLayout.tsx) | `https://devfinity.net/legal` |
| `/api/contact` | [`src/app/api/contact/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/contact/route.ts) | API Route | POST intake endpoint with Web3Forms & local simulation | N/A |
| `/sitemap.xml` | [`src/app/sitemap.ts`](file:///e:/work/DevfinityFrontend/src/app/sitemap.ts) | Dynamic Route | Generates search sitemap index across all 18 routes | `https://devfinity.net/sitemap.xml` |
| `/robots.txt` | [`src/app/robots.ts`](file:///e:/work/DevfinityFrontend/src/app/robots.ts) | Dynamic Route | Search crawler directives and sitemap URL | `https://devfinity.net/robots.txt` |
| `/opengraph-image` | [`src/app/opengraph-image.tsx`](file:///e:/work/DevfinityFrontend/src/app/opengraph-image.tsx) | Edge Image | Programmatic 1200x630 OG social card for root | `https://devfinity.net/opengraph-image` |

---

## 3. Component Categorization & Roles

### 1. Client Page Orchestrators
- [`HomeClient.tsx`](file:///e:/work/DevfinityFrontend/src/components/HomeClient.tsx): Orchestrates landing page components, hero 3D viewport, bento grid, and trust banner.
- [`ServicesClient.tsx`](file:///e:/work/DevfinityFrontend/src/components/ServicesClient.tsx): Delivers interactive service capability matrices, comparison split slider, and FAQ accordions.
- [`WorkClient.tsx`](file:///e:/work/DevfinityFrontend/src/components/WorkClient.tsx): Displays production deployments with authentic client screenshots and metrics.
- [`InsightsClient.tsx`](file:///e:/work/DevfinityFrontend/src/components/InsightsClient.tsx): Implements category filtering and article exploration for technical write-ups.
- [`LabsClient.tsx`](file:///e:/work/DevfinityFrontend/src/components/LabsClient.tsx): Hardware bridge & open-source laboratory showcase with terminal simulations.
- [`ConnectClient.tsx`](file:///e:/work/DevfinityFrontend/src/components/ConnectClient.tsx): Guided intake flow with background coordinate grid.

### 2. 3D WebGL & Creative Visuals
- [`Bespoke3DStudioCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/Bespoke3DStudioCanvas.tsx): Three.js interactive polyhedron core, outer wireframe cage, and satellite nodes.
- [`HeroFloating3D.tsx`](file:///e:/work/DevfinityFrontend/src/components/HeroFloating3D.tsx): Floating polyhedron hero visualization with gentle rotation.
- [`ParticleMeshCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/ParticleMeshCanvas.tsx): Canvas particle field responding to cursor proximity.
- [`AmbientMesh.tsx`](file:///e:/work/DevfinityFrontend/src/components/AmbientMesh.tsx): Ambient background chromatic mesh glow.
- [`CustomCursor.tsx`](file:///e:/work/DevfinityFrontend/src/components/CustomCursor.tsx): Hardware-accelerated custom mouse follower with state scaling.

### 3. Conversion, Forms & Compliance
- [`StudioContactForm.tsx`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx): Primary conversion form with client validation, mandatory privacy consent, confetti celebration, toast notification, UTM attribution, and dataLayer `lead_form_submitted` dispatch.
- [`ConnectFormWizard.tsx`](file:///e:/work/DevfinityFrontend/src/components/ConnectFormWizard.tsx): 4-step consultation intake wizard with sliding track animations.
- [`CookieConsentBanner.tsx`](file:///e:/work/DevfinityFrontend/src/components/CookieConsentBanner.tsx): Google Consent Mode v2 compliant consent banner with granular preferences drawer.
- [`LegalLayout.tsx`](file:///e:/work/DevfinityFrontend/src/components/LegalLayout.tsx): Shared sticky navigation sidebar and content frame for `/privacy`, `/terms`, `/refund`, `/cookies`, and `/legal`.

### 4. Interactive Showcase & Social Proof
- [`BentoGridSection.tsx`](file:///e:/work/DevfinityFrontend/src/components/BentoGridSection.tsx): Glassmorphic feature grid highlighting engineering disciplines.
- [`ProcessPipeline.tsx`](file:///e:/work/DevfinityFrontend/src/components/ProcessPipeline.tsx): 4-step engineering workflow with animated light trails.
- [`StatCounters.tsx`](file:///e:/work/DevfinityFrontend/src/components/StatCounters.tsx): Viewport-triggered animated metric counters (uptime, throughput, latency).
- [`TrustBanner.tsx`](file:///e:/work/DevfinityFrontend/src/components/TrustBanner.tsx): Enterprise credibility badge grid highlighting zero-trust security and sub-50ms SLA.
- [`CommunityLeadershipSection.tsx`](file:///e:/work/DevfinityFrontend/src/components/CommunityLeadershipSection.tsx): Showcases leadership at GDG DevFest and IIT Bombay Techfest.
- [`AccordionFAQ.tsx`](file:///e:/work/DevfinityFrontend/src/components/AccordionFAQ.tsx): Accessible collapsible FAQ items with Schema.org `FAQPage` microdata.
