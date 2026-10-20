/**
 * Dodo Payments Environment Narrowing & Resolution
 * Strictly enforces 'test_mode' | 'live_mode' with safe fallback to 'test_mode'.
 */

export type DodoEnvironment = "test_mode" | "live_mode";

export function getDodoEnvironment(): DodoEnvironment {
  const env = process.env.DODO_PAYMENTS_ENVIRONMENT?.trim().toLowerCase();
  if (env === "live_mode" || env === "live") {
    return "live_mode";
  }
  return "test_mode";
}

export function isLiveMode(): boolean {
  return getDodoEnvironment() === "live_mode";
}

export function getDodoReturnUrl(): string {
  return (
    process.env.DODO_PAYMENTS_RETURN_URL ||
    `${process.env.NEXT_PUBLIC_APP_URL || "https://devfinity.net"}/checkout/success`
  );
}
