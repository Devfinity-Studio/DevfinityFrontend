import { betterAuth } from "better-auth";
import { Pool } from "pg";
import DodoPayments from "dodopayments";
import { checkout, dodopayments, portal, webhooks } from "@dodopayments/better-auth";
import { getBetterAuthDodoProducts } from "@/config/pricing";
import { getDodoEnvironment } from "./dodo-env";

const connectionString = process.env.DATABASE_URL;

const dodoPayments = new DodoPayments({
  bearerToken: process.env.DODO_PAYMENTS_API_KEY || "test_dodo_api_key_placeholder",
  environment: getDodoEnvironment(),
});

export const auth = betterAuth({
  database: connectionString
    ? new Pool({
        connectionString,
        ssl: { rejectUnauthorized: false },
      })
    : undefined,
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  secret: process.env.BETTER_AUTH_SECRET || "devfinity-better-auth-secret-key-32-chars-minimum",
  baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "https://devfinity.net",
  trustedOrigins: [
    "https://devfinity.net",
    "http://localhost:3000",
    "http://localhost:3005",
    ...(process.env.NEXT_PUBLIC_APP_URL ? [process.env.NEXT_PUBLIC_APP_URL] : []),
  ],
  plugins: [
    dodopayments({
      client: dodoPayments,
      createCustomerOnSignUp: true,
      getCustomerParams: (user) => ({
        metadata: {
          better_auth_user_id: user.id,
          source: "devfinity_portal",
        },
      }),
      use: [
        checkout({
          products: getBetterAuthDodoProducts(),
          successUrl: `${process.env.NEXT_PUBLIC_APP_URL || "https://devfinity.net"}/checkout/success`,
          authenticatedUsersOnly: true,
        }),
        portal(),
        webhooks({
          webhookKey: process.env.DODO_PAYMENTS_WEBHOOK_KEY || "whsec_test_placeholder",
          onPayload: async (payload: { type: string; data?: unknown }) => {
            console.log("[Devfinity Dodo Webhook] Received verified event:", payload.type);
          },
        }),
      ],
    }),
  ],
});
