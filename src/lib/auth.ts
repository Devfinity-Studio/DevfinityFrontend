import { betterAuth } from "better-auth";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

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
});
