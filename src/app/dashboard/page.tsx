"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";
import { 
  ShieldCheck, 
  User, 
  Mail, 
  CreditCard, 
  FolderKanban, 
  Calendar, 
  LogOut, 
  ArrowUpRight, 
  ArrowRight,
  Sparkles, 
  Code2, 
  CheckCircle2, 
  Loader2 
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/auth/sign-in?callbackUrl=/dashboard");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-sm font-medium text-stone-600">Verifying Client Session...</p>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  const user = session.user;

  return (
    <div className="min-h-screen bg-stone-50 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Banner */}
        <div className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-xl shadow-stone-200/40 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/50 to-purple-100/30 rounded-full blur-3xl -z-10 pointer-events-none" />

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Client Workspace</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              Welcome back, {user.name}
            </h1>
            <p className="text-sm text-stone-600 flex items-center gap-2">
              <Mail className="w-4 h-4 text-stone-400" />
              <span>{user.email}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={async () => {
                await signOut();
                router.push("/");
                router.refresh();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200/80 bg-white hover:bg-stone-50 text-stone-700 text-xs font-semibold transition-all shadow-sm cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-stone-500" />
              <span>Sign Out</span>
            </button>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Tech Sync</span>
            </Link>
          </div>
        </div>

        {/* 3-Column Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Account Status */}
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">Client Profile</h3>
              <p className="text-xs text-stone-500 mt-0.5">Session identity & credentials</p>
            </div>
            <div className="pt-2 border-t border-stone-100 space-y-2 text-xs">
              <div className="flex justify-between py-1">
                <span className="text-stone-500">Account ID:</span>
                <span className="font-mono text-stone-800">{user.id.slice(0, 10)}...</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-stone-500">Email Status:</span>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Active</span>
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Sprint & Project Inquiries */}
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <FolderKanban className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">Active Deliverables</h3>
              <p className="text-xs text-stone-500 mt-0.5">Architecture blueprints & sprints</p>
            </div>
            <div className="pt-2 border-t border-stone-100 space-y-2 text-xs">
              <div className="flex justify-between py-1">
                <span className="text-stone-500">Current Phase:</span>
                <span className="font-medium text-stone-800">Sprint Ready</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-stone-500">Lead Architects:</span>
                <span className="font-medium text-stone-800">Devansh & Heena</span>
              </div>
            </div>
          </div>

          {/* Card 3: Billing & Retainer Hub */}
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">Retainer Billing</h3>
              <p className="text-xs text-stone-500 mt-0.5">Invoices &amp; Merchant of Record</p>
            </div>
            <div className="pt-2 border-t border-stone-100 space-y-2 text-xs">
              <div className="flex justify-between py-1">
                <span className="text-stone-500">Payment Engine:</span>
                <span className="font-medium text-stone-800">Dodo Payments MoR</span>
              </div>
              <div className="flex justify-between py-1 items-center">
                <span className="text-stone-500">Billing Portal:</span>
                <a
                  href="/api/customer-portal"
                  className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center gap-1"
                >
                  <span>Open Invoices</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/pricing"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold transition-all"
              >
                <span>Browse Retainers &amp; Sprints</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-stone-900">Studio Resources & Sprints</h2>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-stone-400">
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              <span>Architected & Engineered by Devansh & Heena</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/services"
              className="p-5 rounded-2xl border border-stone-200/60 hover:border-blue-300 hover:bg-blue-50/20 transition-all flex items-start justify-between group"
            >
              <div>
                <h4 className="font-bold text-stone-900 group-hover:text-blue-600 transition-colors">
                  Explore Studio Services
                </h4>
                <p className="text-xs text-stone-500 mt-1">
                  Full-stack engineering, aerospace telemetry interfaces, and cloud architectures.
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>

            <Link
              href="/insights"
              className="p-5 rounded-2xl border border-stone-200/60 hover:border-purple-300 hover:bg-purple-50/20 transition-all flex items-start justify-between group"
            >
              <div>
                <h4 className="font-bold text-stone-900 group-hover:text-purple-600 transition-colors">
                  Technical Architecture Insights
                </h4>
                <p className="text-xs text-stone-500 mt-1">
                  Deep-dive articles on T3 Stack, Next.js 16, and high-performance ORMs.
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-purple-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
