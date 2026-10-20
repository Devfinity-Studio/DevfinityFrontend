import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!sql) {
      return NextResponse.json(
        { status: "error", message: "DATABASE_URL is not configured." },
        { status: 503 }
      );
    }

    const result = await sql`SELECT NOW() as current_time, version() as pg_version;`;
    
    return NextResponse.json({
      status: "healthy",
      service: "Neon Postgres",
      timestamp: result[0]?.current_time,
      version: result[0]?.pg_version,
      branch: process.env.NEON_BRANCH || "production",
      studio: "Devfinity",
    });
  } catch (error) {
    console.error("Neon Postgres health check failed:", error);
    return NextResponse.json(
      { status: "unhealthy", error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
