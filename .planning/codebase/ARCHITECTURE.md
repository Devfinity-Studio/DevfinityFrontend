# Architecture

**Architecture Mapping Date:** 2026-10-19  
**Repository:** `AstronautGuy/DevfinityFrontend`  
**Root Path:** `e:\work\DevfinityFrontend`  
**Active Production Branch:** `prod`  
**Canonical Production Domain:** `https://devfinity.net`  
**Founders & Key Authors:** Devansh & Heena

---

## 1. System Overview

DevfinityFrontend is built on **Next.js 16 App Router** and **React 19**, styled with **Tailwind CSS v4** ("Light Mode Plus" glassmorphic studio aesthetic), accelerated by **Three.js WebGL** 3D canvases, and orchestrated by **GSAP (GreenSock)**. The platform functions as both an ultra-modern creative agency showcase and an enterprise software intake portal.

The application adheres to a decoupled architecture separating **Server-Rendered Route Boundaries (RSC)** from **Rich Interactive Client Orchestrators**, guaranteeing full search-engine crawlability (via Next.js dynamic metadata and Schema.org JSON-LD graphs) while delivering hardware-accelerated interactive web performance.

---

## 2. Key Architectural Layers

```mermaid
graph TD
    subgraph ProxyAndConfig["Network Boundary & Security"]
        Proxy["src/proxy.ts (Next.js 16 Proxy)"]
        NextConfig["next.config.ts (Headers & Redirects)"]
    end

    subgraph RouteLayer["App Router Layer (React Server Components)"]
        Layout["src/app/layout.tsx"]
        HomeRoute["src/app/page.tsx"]
        ServicesRoute["src/app/services/page.tsx"]
        WorkRoute["src/app/work/page.tsx"]
        InsightsRoute["src/app/insights/page.tsx"]
        InsightDetailRoute["src/app/insights/[slug]/page.tsx"]
        LabsRoute["src/app/labs/page.tsx"]
        ConnectRoute["src/app/connect/page.tsx"]
        ContactRoute["src/app/contact/page.tsx"]
        LegalRoutes["src/app/(privacy, terms, refund, cookies, legal)/page.tsx"]
        ProjectRoute["src/app/projects/[id]/page.tsx"]
        Sitemap["src/app/sitemap.ts"]
        Robots["src/app/robots.ts"]
        RootOG["src/app/opengraph-image.tsx (Edge OG)"]
        ArticleOG["src/app/insights/[slug]/opengraph-image.tsx (Edge OG)"]
        ContactAPI["src/app/api/contact/route.ts"]
    end

    subgraph ClientOrchestrators["Interactive Client Orchestrators ('use client')"]
        HomeClient["src/components/HomeClient.tsx"]
        ServicesClient["src/components/ServicesClient.tsx"]
        WorkClient["src/components/WorkClient.tsx"]
        InsightsClient["src/components/InsightsClient.tsx"]
        LabsClient["src/components/LabsClient.tsx"]
        ConnectClient["src/components/ConnectClient.tsx"]
    end

    subgraph VisualAnd3D["WebGL 3D & Creative Motion Layer"]
        Bespoke3D["src/components/Bespoke3DStudioCanvas.tsx (Three.js)"]
        Hero3D["src/components/HeroFloating3D.tsx (Three.js)"]
        ParticleCanvas["src/components/ParticleMeshCanvas.tsx"]
        AmbientMesh["src/components/AmbientMesh.tsx"]
        CustomCursor["src/components/CustomCursor.tsx"]
        GSAPProvider["src/components/GSAPProvider.tsx"]
    end

    subgraph FeatureSections["Domain & Conversion Modules"]
        Header["src/components/Header.tsx"]
        Footer["src/components/Footer.tsx"]
        BentoGrid["src/components/BentoGridSection.tsx"]
        StatCounters["src/components/StatCounters.tsx"]
        ProcessPipeline["src/components/ProcessPipeline.tsx"]
        FeaturedProjects["src/components/FeaturedProjectsSection.tsx"]
        StudioContact["src/components/StudioContactForm.tsx"]
        ConnectWizard["src/components/ConnectFormWizard.tsx"]
        TrustBanner["src/components/TrustBanner.tsx"]
        CommunityLeadership["src/components/CommunityLeadershipSection.tsx"]
        ComparisonSlider["src/components/ComparisonSlider.tsx"]
        AccordionFAQ["src/components/AccordionFAQ.tsx"]
        CookieBanner["src/components/CookieConsentBanner.tsx"]
        LegalLayout["src/components/LegalLayout.tsx"]
    end

    subgraph DataAndState["Data Sources & Hooks"]
        InsightsData["src/data/insightsData.ts"]
        OGDefaults["src/data/openGraphDefaults.ts"]
        UTMHook["src/hooks/useUtmCapture.ts"]
    end

    subgraph Primitives["UI Primitives & Foundation"]
        UIPrims["src/components/ui/ (button, card, form, input, label, textarea)"]
        Utils["src/lib/utils.ts (cn)"]
        GlobalCSS["src/app/globals.css (Tailwind 4, Light Mode Plus, Tokens)"]
    end

    Proxy --> RouteLayer
    NextConfig --> RouteLayer
    Layout --> GSAPProvider
    GSAPProvider --> Header
    GSAPProvider --> Footer
    GSAPProvider --> CookieBanner
    GSAPProvider --> AmbientMesh
    GSAPProvider --> CustomCursor

    HomeRoute --> HomeClient
    ServicesRoute --> ServicesClient
    WorkRoute --> WorkClient
    InsightsRoute --> InsightsClient
    InsightDetailRoute --> InsightsData
    LabsRoute --> LabsClient
    ConnectRoute --> ConnectClient
    LegalRoutes --> LegalLayout

    HomeClient --> Hero3D
    HomeClient --> BentoGrid
    HomeClient --> Bespoke3D
    HomeClient --> StatCounters
    HomeClient --> ProcessPipeline
    HomeClient --> TrustBanner
    HomeClient --> FeaturedProjects
    HomeClient --> CommunityLeadership
    HomeClient --> AccordionFAQ
    HomeClient --> StudioContact

    StudioContact --> UTMHook
    StudioContact --> ContactAPI
    ConnectWizard --> ContactAPI
    InsightsClient --> InsightsData

    FeatureSections --> UIPrims
    UIPrims --> Utils
    Utils --> GlobalCSS
```

---

## 3. Core Architectural Patterns

### 1. Server Component / Client Orchestrator Separation
- **Pattern:** Every route entrypoint (`src/app/**/page.tsx`) is an RSC that exports static or dynamic `Metadata` with canonical URLs (`https://devfinity.net/...`), robots directives, and Schema.org JSON-LD script tags.
- **Client Boundary:** The RSC renders a dedicated `*Client.tsx` orchestrator with `"use client"`. This confines client JavaScript bundles, GSAP timelines, and Three.js canvas instances strictly to the necessary interactive sub-trees without polluting server HTML streaming.

### 2. Next.js 16 Proxy Network Architecture
- **Boundary:** Implemented in [`src/proxy.ts`](file:///e:/work/DevfinityFrontend/src/proxy.ts) using the Next.js 16 `proxy` export convention, replacing legacy middleware.
- **Filtering:** Employs an inverted regex matcher to bypass Next.js internal static assets (`_next/static`, `_next/image`), favicons, and image assets while intercepting application route paths.
- **Host Normalization:** Configured in [`next.config.ts`](file:///e:/work/DevfinityFrontend/next.config.ts) to issue permanent HTTP 308 redirects from `www.devfinity.net` to canonical `https://devfinity.net`.

### 3. Hardware-Accelerated 3D WebGL Lifecycles (Three.js)
- **Component:** [`src/components/Bespoke3DStudioCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/Bespoke3DStudioCanvas.tsx) and [`src/components/HeroFloating3D.tsx`](file:///e:/work/DevfinityFrontend/src/components/HeroFloating3D.tsx).
- **Resource Management:**
  - Measures parent DOM container dimensions via `mountRef.current.clientWidth` and `clientHeight`.
  - Clamps pixel ratio via `Math.min(window.devicePixelRatio, 2)` to eliminate thermal throttling and GPU memory exhaustion on high-DPI mobile devices.
  - Registers window resize observers that dynamically update camera aspect ratios (`camera.aspect = width / height`) and projection matrices.
  - Cleans up geometries, materials, and cancels `requestAnimationFrame` loops on component unmount.

### 4. Scoped GSAP Animations & Context Safety
- **Provider:** [`src/components/GSAPProvider.tsx`](file:///e:/work/DevfinityFrontend/src/components/GSAPProvider.tsx) configures `ScrollTrigger` globally with `ignoreMobileResize: true` to prevent intrusive layout recalculations on mobile scroll bars.
- **Context Scoping:** Client components utilize `@gsap/react`'s `useGSAP` with container refs (`{ scope: containerRef }`) so animations automatically revert and clean up when components unmount.
- **Context-Safe Handlers:** Mouse-tracking interactions wrap animation mutations in `contextSafe(...)` for clean garbage collection.

### 5. Consent Mode v2 & Conversion Tracking DataLayer
- **Architecture:** Unifies compliance with marketing analytics without violating user privacy.
- **Default State:** Default denied consent is injected synchronously before GTM loads in [`src/app/layout.tsx`](file:///e:/work/DevfinityFrontend/src/app/layout.tsx).
- **Dynamic Updates:** [`src/components/CookieConsentBanner.tsx`](file:///e:/work/DevfinityFrontend/src/components/CookieConsentBanner.tsx) persists preferences to `localStorage` and executes `gtag('consent', 'update', ...)` accompanied by a custom `consent_update` event pushed to `window.dataLayer`.
- **Conversion Firing:** [`src/components/StudioContactForm.tsx`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx) pushes `{ event: "lead_form_submitted" }` directly into `window.dataLayer` upon receiving an HTTP 200 response from `/api/contact`.

### 6. Dynamic Edge Media Generation
- **Files:** [`src/app/opengraph-image.tsx`](file:///e:/work/DevfinityFrontend/src/app/opengraph-image.tsx) and [`src/app/insights/[slug]/opengraph-image.tsx`](file:///e:/work/DevfinityFrontend/src/app/insights/[slug]/opengraph-image.tsx).
- **Execution:** Runs on the Vercel Edge Runtime using `ImageResponse` from `next/og`. Generates pixel-perfect 1200x630 OpenGraph social previews with dynamic article metadata, category badges, and studio branding on demand without external graphic assets.
