import DodoPayments from "dodopayments";
import { getDodoEnvironment } from "./dodo-env";

/**
 * Dodo Payments Server SDK Singleton
 * Provides authenticated client for checkout sessions, portal sessions, and webhook unwrap.
 */
const apiKey = process.env.DODO_PAYMENTS_API_KEY || "test_dodo_api_key_placeholder";

export const dodoClient = new DodoPayments({
  bearerToken: apiKey,
  environment: getDodoEnvironment(),
});

export default dodoClient;
