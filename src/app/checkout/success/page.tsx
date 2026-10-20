"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Calendar,
  FolderGit2,
  MessageSquare,
  ArrowRight,
  Receipt,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const planSlug = searchParams.get("plan");

  useEffect(() => {
    // Fire celebratory confetti on mount
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#2563EB", "#7C3AED", "#10B981", "#F59E0B"],
      });
    } catch {
      // Graceful fallback if canvas-confetti is unavailable
    }
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 py-16 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Success Card */}
        <div className="bg-white/90 backdrop-blur-xl border border-stone-200/90 rounded-3xl p-8 md:p-10 shadow-xl text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-sm">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Payment Verified via Dodo Payments</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-stone-950 tracking-tight mb-3">
            Welcome to Devfinity Studio
          </h1>

          <p className="text-sm md:text-base text-stone-600 leading-relaxed mb-6">
            Your transaction has been confirmed. Founders{" "}
            <span className="font-semibold text-stone-900">Devansh &amp; Heena</span>{" "}
            have received your project intake notification and are preparing your technical workspace.
          </p>

          {/* Session & Plan Tag */}
          {(planSlug || sessionId) && (
            <div className="p-3 rounded-xl bg-stone-100/80 border border-stone-200/60 font-mono text-[11px] text-stone-600 text-left mb-8 flex flex-col gap-1">
              {planSlug && (
                <div>
                  <span className="text-stone-600">Selected Package: </span>
                  <span className="font-semibold text-stone-900 uppercase">
                    {planSlug.replace(/-/g, " ")}
                  </span>
                </div>
              )}
              {sessionId && (
                <div className="truncate">
                  <span className="text-stone-600">Reference: </span>
                  <span className="text-stone-800">{sessionId}</span>
                </div>
              )}
            </div>
          )}

          {/* 3-Step Kickoff Blueprint */}
          <div className="text-left mb-8 border-t border-stone-100 pt-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-semibold mb-4">
              Your 3-Step Kickoff Blueprint
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/60">
                <div className="p-2 rounded-xl bg-white text-blue-600 shadow-xs shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-stone-900">
                    1. Dedicated Founder Communication
                  </h3>
                  <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                    We are creating your private Slack/Discord channel for async updates, architectural notes, and daily progress.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/60">
                <div className="p-2 rounded-xl bg-white text-indigo-600 shadow-xs shrink-0">
                  <FolderGit2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-stone-900">
                    2. Codebase &amp; Cloud Repository Onboarding
                  </h3>
                  <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                    You retain 100% intellectual property. We will set up your GitHub repository, staging environments, and CI/CD pipelines.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/60">
                <div className="p-2 rounded-xl bg-white text-emerald-600 shadow-xs shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-stone-900">
                    3. Technical Deep-Dive Kickoff Session
                  </h3>
                  <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                    Join a 45-minute architectural kickoff with Devansh &amp; Heena to align on technical priorities, milestones, and deliverable targets.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-stone-900 text-white hover:bg-stone-800 transition-all shadow-sm"
            >
              <span>Access Client Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="/api/customer-portal"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-stone-100 text-stone-800 hover:bg-stone-200 transition-all border border-stone-200"
            >
              <Receipt className="w-4 h-4 text-stone-600" />
              <span>View Invoice &amp; Billing</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-center gap-2 text-[11px] text-stone-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Questions? Email directly: team@devfinity.net</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-stone-50 flex items-center justify-center">
          <div className="text-xs font-mono text-stone-600 animate-pulse">
            Loading confirmation...
          </div>
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
