/**
 * Devfinity Studio Pricing & Retainer Catalog Configuration
 * Single source of truth for all engineering packages, sprint deposits, and retainers.
 * Easily adjust prices, features, intervals, and Dodo product IDs here.
 */

export type BillingInterval = "one_time" | "month";

export interface PricingPlan {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  priceUSD: number;
  interval: BillingInterval;
  intervalDisplay: string;
  productId: string; // Dodo Payments Product ID
  badge?: string;
  popular?: boolean;
  features: string[];
  deliverables: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "plan_audit",
    slug: "tech-audit",
    name: "Architecture & Stack Audit",
    tagline: "Uncover architectural bottlenecks before scaling.",
    description:
      "A comprehensive, 360-degree technical evaluation of your codebase, cloud infrastructure, and security posture.",
    priceUSD: 950,
    interval: "one_time",
    intervalDisplay: "one-time investment",
    productId: process.env.DODO_PRODUCT_ID_AUDIT || "pdt_devfinity_audit_test",
    features: [
      "Full Codebase & Monorepo Health Audit",
      "PostgreSQL / Database Query & Index Profiling",
      "Security & Compliance Review (WCAG, CSP, Data)",
      "Next.js App Router Performance Optimization Report",
      "Actionable 30-Day Step-by-Step Remediation Plan",
    ],
    deliverables: [
      "Written 20+ page executive & engineering report",
      "60-minute video walkthrough with Devansh & Heena",
      "Pull requests with immediate quick-win fixes",
    ],
    ctaLabel: "Book Technical Audit",
  },
  {
    id: "plan_sprint_deposit",
    slug: "sprint-deposit",
    name: "MVP Sprint Build Deposit",
    tagline: "From zero to production-grade deployment in 2-4 weeks.",
    description:
      "Kickoff deposit for an intensive bespoke engineering sprint architected directly by Devansh & Heena.",
    priceUSD: 3500,
    interval: "one_time",
    intervalDisplay: "sprint deposit (credited towards scope)",
    productId: process.env.DODO_PRODUCT_ID_SPRINT || "pdt_devfinity_sprint_test",
    popular: true,
    badge: "Most Requested",
    features: [
      "Full-Stack Next.js 16 + React 19 + TypeScript Core",
      "Neon Serverless PostgreSQL Database Schema & Migrations",
      "Production Better Auth System & Role-Based Access",
      "Tailwind CSS 'Light Mode Plus' Bespoke Studio Design",
      "Automated CI/CD Pipeline & Vercel Production Deploy",
      "Direct Slack/Discord channel with Devansh & Heena",
    ],
    deliverables: [
      "Complete IP and repository ownership",
      "Weekly milestone demos & staging preview URLs",
      "14 days post-launch hypercare & bug warranty",
    ],
    ctaLabel: "Initiate Sprint Deposit",
  },
  {
    id: "plan_retainer",
    slug: "studio-retainer",
    name: "Dedicated Studio Retainer",
    tagline: "Elite senior engineering on ongoing retainer.",
    description:
      "Continuous feature development, mission-critical maintenance, and technical leadership without the overhead of full-time hiring.",
    priceUSD: 4800,
    interval: "month",
    intervalDisplay: "/ month",
    productId: process.env.DODO_PRODUCT_ID_RETAINER || "pdt_devfinity_retainer_test",
    badge: "Enterprise Grade",
    features: [
      "Ongoing Full-Stack Feature Engineering",
      "Dedicated Capacity: 1 Active Priority Track at a time",
      "Guaranteed 24-48h turnarounds on routine tasks",
      "Bi-Weekly Strategic Roadmapping & Architecture Calls",
      "Priority Incident Response SLA (< 4 hours)",
      "Continuous SEO, AIO/GEO, and Security Audits",
    ],
    deliverables: [
      "Self-serve customer portal for invoice & subscription management",
      "Pause or cancel anytime with 14-day notice",
      "Direct collaborative communication with founders",
    ],
    ctaLabel: "Subscribe to Retainer",
  },
];

export function getPlanById(id: string): PricingPlan | undefined {
  return PRICING_PLANS.find((plan) => plan.id === id);
}

export function getPlanBySlug(slug: string): PricingPlan | undefined {
  return PRICING_PLANS.find((plan) => plan.slug === slug);
}

export function getPlansByInterval(interval: BillingInterval): PricingPlan[] {
  return PRICING_PLANS.filter((plan) => plan.interval === interval);
}

/**
 * Returns products list formatted for Better Auth `@dodopayments/better-auth` checkout plugin.
 */
export function getBetterAuthDodoProducts() {
  return PRICING_PLANS.map((plan) => ({
    productId: plan.productId,
    slug: plan.slug,
  }));
}
