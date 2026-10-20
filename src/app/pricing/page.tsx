import type { Metadata } from "next";
import Link from "next/link";
import { PricingTable } from "@/components/PricingTable";
import { Sparkles, MessageSquare, ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering Pricing, Sprints & Retainers | Devfinity Studio",
  description:
    "Transparent studio engineering pricing, MVP sprint build deposits, and dedicated architecture retainers authored directly by Devansh & Heena.",
  alternates: {
    canonical: "https://devfinity.net/pricing",
  },
  openGraph: {
    title: "Engineering Pricing & Retainers — Devfinity Studio",
    description:
      "Fixed-price MVP sprint deposits, full-stack architecture retainers, and technical audits delivered by Devansh & Heena.",
    url: "https://devfinity.net/pricing",
    siteName: "Devfinity",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Pricing & Retainers — Devfinity Studio",
    description:
      "Fixed-price MVP sprint deposits, full-stack architecture retainers, and technical audits delivered by Devansh & Heena.",
  },
};

const FAQ_ITEMS = [
  {
    question: "How does the MVP Sprint Build Deposit work?",
    answer:
      "The $3,500 sprint deposit reserves a dedicated 2 to 4-week development sprint on our calendar and is 100% credited towards the total agreed project scope. Once paid, we immediately provision your private Slack/Discord channel and initiate the technical architecture blueprint.",
  },
  {
    question: "Who will actually write and architect our software?",
    answer:
      "Devfinity operates on a strict human craftsmanship model. All architectures, database models, frontend interfaces, and deployments are authored directly by studio founders Devansh & Heena. We never outsource work or delegate to inexperienced junior contractors.",
  },
  {
    question: "Why does 'Dodo Payments' appear on my checkout and receipt?",
    answer:
      "Devfinity partners with Dodo Payments as our global Merchant of Record (MoR). Dodo Payments securely processes international credit cards, Apple Pay, Google Pay, and bank transfers while handling local sales taxes (VAT, GST, sales tax) and delivering PCI-DSS compliant invoices.",
  },
  {
    question: "How does the Dedicated Studio Retainer operate?",
    answer:
      "Our retainer provides ongoing senior engineering and architecture for growing companies. You receive one active priority track at a time, daily async communications, rapid 24-48h turnarounds on feature increments, and bi-weekly strategic roadmapping calls. You can pause or cancel anytime with 14 days' notice.",
  },
  {
    question: "Can we request a custom scope or enterprise agreement?",
    answer:
      "Yes. For multi-team systems, aerospace telemetry, IoT hardware integrations, or regulated medical software, we offer custom fixed-fee or milestone-based contracts. Connect directly with Devansh & Heena to schedule an architectural scope review.",
  },
];

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Devfinity Studio Engineering Packages",
    description:
      "Transparent engineering pricing, MVP sprint build deposits, and dedicated studio retainers architected directly by Devansh & Heena.",
    brand: {
      "@type": "Brand",
      name: "Devfinity",
    },
    offers: [
      {
        "@type": "Offer",
        name: "Architecture & Stack Audit",
        price: "950",
        priceCurrency: "USD",
        url: "https://devfinity.net/pricing",
      },
      {
        "@type": "Offer",
        name: "MVP Sprint Build Deposit",
        price: "3500",
        priceCurrency: "USD",
        url: "https://devfinity.net/pricing",
      },
      {
        "@type": "Offer",
        name: "Dedicated Studio Retainer",
        price: "4800",
        priceCurrency: "USD",
        url: "https://devfinity.net/pricing",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-blue-500 selection:text-white pt-12 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-4 md:px-8">
        {/* Page Hero Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Studio Investment &amp; Retainers</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-stone-950 mb-6 leading-tight">
            Transparent Pricing.{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Zero Guesswork.
            </span>
          </h1>

          <p className="text-base md:text-lg text-stone-600 leading-relaxed">
            High-velocity software engineering, production-grade Next.js
            architectures, and ongoing retainers authored directly by founders{" "}
            <span className="font-semibold text-stone-900">Devansh &amp; Heena</span>.
            Select an engineering package below to initiate work.
          </p>
        </div>

        {/* Pricing Cards Section */}
        <section aria-label="Studio Packages and Retainers">
          <PricingTable />
        </section>

        {/* Studio FAQ Section */}
        <section className="mt-28 max-w-3xl mx-auto" aria-label="Frequently Asked Questions">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-stone-950 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs md:text-sm text-stone-600 mt-2">
              Everything you need to know about billing, contracts, and delivery.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={idx}
                className="group rounded-2xl bg-white border border-stone-200/80 p-6 shadow-xs transition-all duration-200 open:shadow-md open:border-stone-300"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-sm md:text-base text-stone-900">
                  <span>{item.question}</span>
                  <ChevronDown className="w-4 h-4 text-stone-600 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          {/* Custom Scope Card */}
          <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-stone-900 to-stone-950 text-white text-center shadow-xl">
            <h3 className="text-xl font-bold mb-2">Need a custom scope or architecture review?</h3>
            <p className="text-xs text-stone-300 max-w-xl mx-auto mb-6 leading-relaxed">
              We design specialized systems for enterprise compliance, IoT telematics, and high-scale platforms. Schedule a direct conversation with Devansh &amp; Heena.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-white text-stone-900 hover:bg-stone-100 transition-all shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-blue-600" />
              <span>Discuss Custom Engineering Scope</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
