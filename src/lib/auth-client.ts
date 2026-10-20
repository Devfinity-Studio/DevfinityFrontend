import { createAuthClient } from "better-auth/react";
import { dodopaymentsClient } from "@dodopayments/better-auth/client";

export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : (process.env.NEXT_PUBLIC_APP_URL || "https://devfinity.net"),
  plugins: [dodopaymentsClient()],
});

export const { signIn, signUp, signOut, useSession } = authClient;
