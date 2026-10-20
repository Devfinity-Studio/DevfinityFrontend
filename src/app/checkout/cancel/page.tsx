"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, MessageSquare, HelpCircle, ShieldAlert } from "lucide-react";

function CheckoutCancelContent() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 py-20 px-4 md:px-8 flex items-center justify-center">
      <div className="max-w-md w-full bg-white/90 backdrop-blur-xl border border-stone-200/90 rounded-3xl p-8 md:p-10 shadow-xl text-center">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center mx-auto mb-6 shadow-sm">
          <ShieldAlert className="w-7 h-7" />
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold text-stone-950 tracking-tight mb-2">
          Checkout Paused
        </h1>

        <p className="text-xs md:text-sm text-stone-600 leading-relaxed mb-8">
          No charges were processed. If you have questions regarding scope,
          milestones, or technical requirements, founders{" "}
          <span className="font-semibold text-stone-900">Devansh &amp; Heena</span>{" "}
          are available to assist.
        </p>

        <div className="space-y-3">
          <Link
            href="/pricing"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-stone-900 text-white hover:bg-stone-800 transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Pricing Packages</span>
          </Link>

          <Link
            href="/contact"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-stone-100 text-stone-800 hover:bg-stone-200 transition-all border border-stone-200"
          >
            <MessageSquare className="w-4 h-4 text-stone-600" />
            <span>Discuss Custom Scope with Founders</span>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-center gap-1.5 text-[11px] text-stone-600">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Need invoicing support? Contact team@devfinity.net</span>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutCancelPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-stone-50 flex items-center justify-center">
          <div className="text-xs font-mono text-stone-600 animate-pulse">
            Loading...
          </div>
        </div>
      }
    >
      <CheckoutCancelContent />
    </Suspense>
  );
}
