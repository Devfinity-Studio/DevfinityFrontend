import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { dodoClient } from "@/lib/dodo";
import { sql } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      const signInUrl = new URL("/auth/sign-in?callbackUrl=/dashboard", req.url);
      return NextResponse.redirect(signInUrl);
    }

    if (!sql) {
      return NextResponse.json(
        { error: "Database connection unavailable" },
        { status: 503 }
      );
    }

    // Query dodoCustomerId from database
    const users = await sql`
      SELECT "dodoCustomerId" FROM "user" WHERE id = ${session.user.id} LIMIT 1;
    `;
    const dodoCustomerId = users[0]?.dodoCustomerId as string | undefined;

    if (!dodoCustomerId) {
      // If customer is not yet registered in Dodo, redirect back to dashboard with informative status
      const dashboardUrl = new URL(
        "/dashboard?notice=no_active_billing_subscription",
        req.url
      );
      return NextResponse.redirect(dashboardUrl);
    }

    const portalSession = await dodoClient.customers.customerPortal.create(
      dodoCustomerId,
      {
        return_url: `${process.env.NEXT_PUBLIC_APP_URL || "https://devfinity.net"}/dashboard`,
      }
    );

    const portalUrl = (portalSession as { url?: string; portal_url?: string })?.url ||
      (portalSession as { url?: string; portal_url?: string })?.portal_url;

    if (portalUrl) {
      return NextResponse.redirect(portalUrl);
    }

    return NextResponse.json(
      { error: "Could not retrieve portal URL from Dodo Payments" },
      { status: 502 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate billing portal session";
    console.error("[Customer Portal Error]:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json(
        { error: "Authentication required", loginRequired: true },
        { status: 401 }
      );
    }

    if (!sql) {
      return NextResponse.json(
        { error: "Database connection unavailable" },
        { status: 503 }
      );
    }

    const users = await sql`
      SELECT "dodoCustomerId" FROM "user" WHERE id = ${session.user.id} LIMIT 1;
    `;
    const dodoCustomerId = users[0]?.dodoCustomerId as string | undefined;

    if (!dodoCustomerId) {
      return NextResponse.json(
        {
          error: "No active billing customer found for this account",
          hasActiveCustomer: false,
        },
        { status: 404 }
      );
    }

    const portalSession = await dodoClient.customers.customerPortal.create(
      dodoCustomerId,
      {
        return_url: `${process.env.NEXT_PUBLIC_APP_URL || "https://devfinity.net"}/dashboard`,
      }
    );

    const portalUrl = (portalSession as { url?: string; portal_url?: string })?.url ||
      (portalSession as { url?: string; portal_url?: string })?.portal_url;

    return NextResponse.json({ url: portalUrl });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate customer portal session";
    console.error("[Customer Portal Error]:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
