"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { PRICING_PLANS, PricingPlan, BillingInterval } from "@/config/pricing";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Lock,
  Loader2,
  AlertCircle,
  CreditCard,
  Globe2,
} from "lucide-react";

export function PricingTable() {
  const router = useRouter();
  const { data: session, isPending: isSessionLoading } = useSession();
  const [filterInterval, setFilterInterval] = useState<"all" | BillingInterval>("all");
  const [loadingPlanSlug, setLoadingPlanSlug] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const displayedPlans = filterInterval === "all"
    ? PRICING_PLANS
    : PRICING_PLANS.filter((p) => p.interval === filterInterval);

  const handleCheckout = async (plan: PricingPlan) => {
    setErrorMessage(null);

    // If unauthenticated, redirect to sign-in with return URL
    if (!session?.user) {
      router.push(`/auth/sign-in?callbackUrl=${encodeURIComponent("/pricing")}`);
      return;
    }

    try {
      setLoadingPlanSlug(plan.slug);

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: plan.slug }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.loginRequired) {
          router.push(data.redirectUrl || "/auth/sign-in?callbackUrl=/pricing");
          return;
        }
        throw new Error(data.error || "Failed to initialize checkout session");
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned from payment gateway");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setErrorMessage(msg);
      setLoadingPlanSlug(null);
    }
  };

  return (
    <div className="w-full">
      {/* Interval / Scope Filter Pills */}
      <div className="flex items-center justify-center mb-12">
        <div className="inline-flex items-center p-1.5 rounded-full bg-stone-200/60 backdrop-blur-md border border-stone-300/60 shadow-xs">
          <button
            onClick={() => setFilterInterval("all")}
            className={`px-5 py-2 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
              filterInterval === "all"
                ? "bg-white text-stone-900 shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            All Packages
          </button>
          <button
            onClick={() => setFilterInterval("one_time")}
            className={`px-5 py-2 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
              filterInterval === "one_time"
                ? "bg-white text-stone-900 shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Sprints &amp; Audits
          </button>
          <button
            onClick={() => setFilterInterval("month")}
            className={`px-5 py-2 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
              filterInterval === "month"
                ? "bg-white text-stone-900 shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Monthly Retainer
          </button>
        </div>
      </div>

      {/* Error Alert if checkout initiation encounters an issue */}
      {errorMessage && (
        <div className="max-w-2xl mx-auto mb-8 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3 shadow-xs">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-semibold block">Checkout Notice</span>
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-rose-500 hover:text-rose-700 text-xs font-mono"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {displayedPlans.map((plan) => {
          const isSelectedLoading = loadingPlanSlug === plan.slug;
          const isPopular = plan.popular;

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 ${
                isPopular
                  ? "bg-white/95 border-2 border-blue-500/60 shadow-xl shadow-blue-500/10 ring-4 ring-blue-500/10 -translate-y-1.5"
                  : "bg-white/80 border border-stone-200/90 shadow-sm hover:shadow-lg hover:border-stone-300"
              }`}
            >
              {/* Badge if Popular or Retainer */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className={`inline-flex items-center gap-1 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase shadow-xs ${
                      isPopular
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                        : "bg-stone-900 text-stone-100"
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-extrabold text-stone-900">
                    {plan.name}
                  </h3>
                  <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200/60">
                    {plan.interval === "month" ? "Recurring" : "Fixed Scope"}
                  </span>
                </div>

                <p className="text-xs text-stone-600 mb-6 leading-relaxed min-h-[36px]">
                  {plan.description}
                </p>

                {/* Price Display */}
                <div className="flex items-baseline gap-1.5 pb-6 mb-6 border-b border-stone-100">
                  <span className="text-4xl font-extrabold tracking-tight text-stone-950 font-mono">
                    ${plan.priceUSD.toLocaleString()}
                  </span>
                  <span className="text-xs font-semibold text-stone-600">
                    USD {plan.intervalDisplay}
                  </span>
                </div>

                {/* What's Included */}
                <div className="space-y-3 mb-8">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-stone-600 font-semibold">
                    Core Technical Scope
                  </div>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-stone-700 leading-normal"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tangible Deliverables */}
                <div className="space-y-2.5 mb-8 pt-4 border-t border-stone-100/80">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-stone-600 font-semibold">
                    Deliverables &amp; Warranty
                  </div>
                  <ul className="space-y-2">
                    {plan.deliverables.map((deliv, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"
                      >
                        <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="pt-4 border-t border-stone-100">
                <button
                  onClick={() => handleCheckout(plan)}
                  disabled={isSelectedLoading}
                  className={`w-full py-3.5 px-6 rounded-2xl font-semibold text-xs tracking-wide flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-sm active:scale-98 ${
                    isPopular
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/25 hover:shadow-md"
                      : "bg-stone-900 hover:bg-stone-800 text-white hover:shadow-md"
                  } disabled:opacity-75 disabled:cursor-not-allowed`}
                >
                  {isSelectedLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Opening Secure Checkout...</span>
                    </>
                  ) : (
                    <>
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-stone-600">
                  <Lock className="w-3 h-3" />
                  <span>Dodo MoR Encrypted Checkout</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Trust & Compliance Bar */}
      <div className="mt-16 max-w-4xl mx-auto rounded-2xl p-6 bg-stone-100/70 border border-stone-200/80 backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-white shadow-xs text-blue-600 shrink-0">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900">
                Merchant of Record (MoR)
              </h4>
              <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                Billing processed globally by Dodo Payments with automated tax
                invoicing and regulatory compliance across 100+ countries.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-white shadow-xs text-indigo-600 shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900">
                Adaptive Currency &amp; Methods
              </h4>
              <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                Pay in your local currency via Visa, Mastercard, AMEX, Apple Pay,
                Google Pay, and regional payment rails.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-white shadow-xs text-emerald-600 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900">
                Direct Engineering Lead
              </h4>
              <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                Every line of code and architectural decision is authored directly
                by Devansh &amp; Heena. No outsourcing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
