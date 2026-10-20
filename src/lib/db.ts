import { neon, Pool } from '@neondatabase/serverless';

/**
 * Neon Serverless SQL Client (HTTP-based)
 * Ideal for one-shot serverless queries, Edge functions, and quick fetches.
 */
export const sql = process.env.DATABASE_URL 
  ? neon(process.env.DATABASE_URL) 
  : null;

/**
 * Global pool instance for connection reuse across Next.js server invocations
 */
let pool: Pool | null = null;

/**
 * Get or create a Neon Serverless Database Pool
 * Used for transactions, stateful operations, and ORM/auth adapters.
 */
export function getDbPool(): Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not configured in environment variables.');
    }
    pool = new Pool({ connectionString });
  }
  return pool;
}
