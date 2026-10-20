import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { Pool } from "pg";
import DodoPayments from "dodopayments";
import { checkout, dodopayments, portal, webhooks } from "@dodopayments/better-auth";
import { getBetterAuthDodoProducts } from "../config/pricing";
import { getDodoEnvironment } from "./dodo-env";

const connectionString = process.env.DATABASE_URL;

export const dodoPayments = new DodoPayments({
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
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Strict Atomic Guard:
          // Dodo Payments customer account creation MUST succeed BEFORE user is written to DB.
          // If Dodo account creation fails for any reason, throwing APIError completely aborts
          // the database insertion so zero orphaned rows exist in PostgreSQL.
          try {
            const customers = await dodoPayments.customers.list({
              email: user.email,
            });
            const existingCustomer = customers?.items?.[0];
            let customerId: string | undefined;

            if (existingCustomer) {
              await dodoPayments.customers.update(existingCustomer.customer_id, {
                name: user.name,
                metadata: {
                  better_auth_user_id: user.id,
                  source: "devfinity_portal",
                },
              });
              customerId = existingCustomer.customer_id;
            } else {
              const newCustomer = await dodoPayments.customers.create(
                {
                  email: user.email,
                  name: user.name,
                  metadata: {
                    better_auth_user_id: user.id,
                    source: "devfinity_portal",
                  },
                },
                { idempotencyKey: user.id }
              );
              customerId = newCustomer?.customer_id;
            }

            if (!customerId) {
              throw new Error("Payment gateway did not return a valid customer identifier.");
            }

            // Enrich user record with dodoCustomerId so it is committed atomically on first insert
            return {
              data: {
                ...user,
                dodoCustomerId: customerId,
              },
            };
          } catch (err: unknown) {
            const errorMsg = err instanceof Error ? err.message : String(err);
            console.error(
              `[Dodo Registration Pre-Guard Failed]: Aborting database registration for ${user.email}. Error:`,
              errorMsg
            );
            throw new APIError("BAD_REQUEST", {
              message: `Payment gateway account creation failed: ${errorMsg}. Registration cancelled to prevent database conflicts.`,
            });
          }
        },
      },
    },
  },
  plugins: [
    dodopayments({
      client: dodoPayments,
      createCustomerOnSignUp: false, // Disabled post-hook to prevent orphaned database records on failure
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
