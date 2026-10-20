import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { dodoClient } from "@/lib/dodo";
import { getPlanById, getPlanBySlug } from "@/config/pricing";
import { getDodoReturnUrl } from "@/lib/dodo-env";

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json(
        {
          error: "Authentication required",
          loginRequired: true,
          redirectUrl: "/auth/sign-in?callbackUrl=/pricing",
        },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { slug, planId } = body;

    const plan = slug ? getPlanBySlug(slug) : planId ? getPlanById(planId) : null;
    if (!plan) {
      return NextResponse.json(
        { error: "Invalid pricing plan specified" },
        { status: 400 }
      );
    }

    const returnUrl = getDodoReturnUrl();
    const checkoutSession = await dodoClient.checkoutSessions.create({
      product_cart: [
        {
          product_id: plan.productId,
          quantity: 1,
        },
      ],
      customer: {
        email: session.user.email,
        name: session.user.name,
      },
      return_url: `${returnUrl}?session_id={CHECKOUT_SESSION_ID}&plan=${encodeURIComponent(plan.slug)}`,
      metadata: {
        userId: session.user.id,
        userEmail: session.user.email,
        planId: plan.id,
        planSlug: plan.slug,
        studioAttribution: "Devansh & Heena",
      },
    });

    const checkoutUrl = checkoutSession.checkout_url;
    if (!checkoutUrl) {
      return NextResponse.json(
        { error: "Failed to generate checkout URL from payment gateway" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      url: checkoutUrl,
      sessionId: checkoutSession.session_id,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error initiating checkout session";
    console.error("[Checkout API Error]:", error);
    return NextResponse.json(
      {
        error: message,
      },
      { status: 500 }
    );
  }
}
