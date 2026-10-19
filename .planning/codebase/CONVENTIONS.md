# Code Conventions & Patterns

**Architecture Mapping Date:** 2026-10-19  
**Repository:** `AstronautGuy/DevfinityFrontend`  
**Root Path:** `e:\work\DevfinityFrontend`  
**Active Production Branch:** `prod`  
**Canonical Production Domain:** `https://devfinity.net`  
**Founders & Key Authors:** Devansh & Heena

---

## 1. Brand, Domain & Attribution Standards (AGENTS.md)

### Canonical Domain Enforcement
- **Rule:** ALWAYS use `https://devfinity.net` for all canonical URLs, sitemaps, robots.txt, OpenGraph/Twitter cards, schema.org JSON-LD definitions, and external link references. Never use `.dev`, `.com`, or other extensions.

### Human Craftsmanship & Attribution Policy
- **Founders & Authors:** Devansh (Principal Full-Stack Engineer) & Heena (Lead Systems Architect).
- **Attribution Policy:** Strict human craftsmanship. In all public UI, meta tags, and tech articles, attribute designs and engineering directly to Devansh & Heena. Never cite or accredit AI generation tools in customer-facing copy.

### Git & Deployment Protocol
- **Rule:** NEVER execute `git push` unless the user explicitly requests or confirms a push. All commits and local testing must remain local until instructed. Production branch is `prod`.

---

## 2. File Organization & Naming Conventions

### File Naming
- **React Components:** PascalCase with `.tsx` extension (e.g., [`src/components/StudioContactForm.tsx`](file:///e:/work/DevfinityFrontend/src/components/StudioContactForm.tsx), [`src/components/Bespoke3DStudioCanvas.tsx`](file:///e:/work/DevfinityFrontend/src/components/Bespoke3DStudioCanvas.tsx)).
- **Client Page Orchestrators:** Named with suffix `Client.tsx` (e.g., [`src/components/HomeClient.tsx`](file:///e:/work/DevfinityFrontend/src/components/HomeClient.tsx), [`src/components/InsightsClient.tsx`](file:///e:/work/DevfinityFrontend/src/components/InsightsClient.tsx)).
- **UI Primitives:** lowercase kebab-case (e.g., [`src/components/ui/button.tsx`](file:///e:/work/DevfinityFrontend/src/components/ui/button.tsx)).
- **App Router Pages & Handlers:** Standard Next.js file conventions (`page.tsx`, `layout.tsx`, `route.ts`, `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`).
- **Network Boundary:** Next.js 16 [`src/proxy.ts`](file:///e:/work/DevfinityFrontend/src/proxy.ts) exporting `proxy` function and route matcher.
- **Data & Hooks:** camelCase with TypeScript extensions (`insightsData.ts`, `useUtmCapture.ts`, `utils.ts`).

### Component Design & Export Patterns
- **Exports:** Standard named function exports for modular components (`export function Header()`), and default exports for Next.js page entries, layouts, and client page orchestrators.
- **Server Component Boundary:** Every `page.tsx` must remain a React Server Component (RSC) that exports `metadata` and renders a client component wrapper.
- **Client Directives:** Files using React hooks, GSAP timelines, WebGL contexts, or window events must declare `"use client";` as their very first line.

---

## 3. Styling & "Light Mode Plus" Design System

- **Studio Aesthetic:** Clean, architectural light-mode studio styling:
  - Base canvas: `#FAFAFA` with subtle radial dot background (`.bg-radial-dots`).
  - Translucency: Frosted glass panels (`.glass-panel`) and glass cards (`.glass-card`) with smooth border rings (`rgba(15, 23, 42, 0.08)`).
  - Typography: Google Font `Outfit` (`font-sans`) for display titles and body copy, paired with Google Font `JetBrains_Mono` (`font-mono`) for technical specifications, metric counters, and status badges.
- **Dynamic Class Merging:** Always use `cn(...)` from [`src/lib/utils.ts`](file:///e:/work/DevfinityFrontend/src/lib/utils.ts) when merging conditional styles or component props:
  ```tsx
  import { cn } from "@/lib/utils";
  
  export function Button({ className, variant, ...props }: ButtonProps) {
    return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
  }
  ```

---

## 4. Animation & WebGL Lifecycle Standards

### GSAP Lifecycle & Context Scoping
1. **Explicit Container Scoping:** Never query arbitrary global elements. Always scope `useGSAP` to a container ref:
   ```tsx
   const containerRef = useRef<HTMLDivElement>(null);
   useGSAP(() => {
     gsap.from(".hero-card", { y: 40, opacity: 0, duration: 0.8, stagger: 0.1 });
   }, { scope: containerRef });
   ```
2. **Context-Safe Event Listeners:** Wrap event handlers modifying GSAP animations in `contextSafe`:
   ```tsx
   const { contextSafe } = useGSAP({ scope: containerRef });
   const handleMouseEnter = contextSafe(() => {
     gsap.to(".badge", { scale: 1.05, duration: 0.3 });
   });
   ```

### Three.js WebGL Lifecycle & Performance Guardrails
1. **Mount Ref Sizing:** Measure parent dimensions on mount; update aspect ratio dynamically on resize.
2. **Device Pixel Ratio Clamping:** Clamp renderer pixel ratio via `Math.min(window.devicePixelRatio, 2)` to avoid GPU memory exhaustion on mobile retina displays.
3. **Disposal & Teardown:** On component unmount, cancel `requestAnimationFrame`, dispose of geometries and materials, and remove the WebGL canvas DOM element.

---

## 5. Forms, Attribution & Conversion Conventions

- **Validation Schemas:** Every form must define a Zod validation schema.
- **Ad Attribution:** Inquire flows must integrate [`src/hooks/useUtmCapture.ts`](file:///e:/work/DevfinityFrontend/src/hooks/useUtmCapture.ts) and transmit `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content`.
- **Mandatory Privacy Consent:** All inquiry forms must present an unchecked mandatory privacy consent checkbox linking directly to `/privacy`.
- **Conversion Events:** Successful form submissions must push `{ event: "lead_form_submitted" }` into `window.dataLayer` on HTTP 200 response.
- **Server API Route Safety:** [`src/app/api/contact/route.ts`](file:///e:/work/DevfinityFrontend/src/app/api/contact/route.ts) validates input with `safeParse`, accepts either `briefing` or `message`, and falls back to a simulated local response when `WEB3FORMS_KEY` is not configured.

---

## 6. Accessibility & WCAG 2.1 AA Standards

- **Keyboard Focus Rings:** Explicit, high-visibility focus indicators sitewide:
  ```css
  button:focus-visible,
  a:focus-visible,
  input:focus-visible,
  textarea:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid #0A84FF !important;
    outline-offset: 2px !important;
  }
  ```
- **Skip to Main Content:** Accessible skip link `<a href="#main-content">Skip to main content</a>` positioned at top of `src/app/layout.tsx` targeting `<main id="main-content">`.
- **Semantic Structure:** Single `<h1>` per page, hierarchical `<h2>` headings, structured `<section>` elements with `aria-label` or `aria-labelledby` where appropriate.
- **Color Contrast:** Minimum 4.5:1 contrast ratio across all text and interactive UI states.
