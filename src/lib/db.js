import { neon } from '@neondatabase/serverless';

// Reuses the SQL tag function across invocations. Requires DATABASE_URL env var
// (Neon connection string — works out of the box with the Vercel + Neon integration).
export function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      'DATABASE_URL is not set. Add your Neon Postgres connection string in Vercel/​.env.local.'
    );
  }
  return neon(process.env.DATABASE_URL);
}
