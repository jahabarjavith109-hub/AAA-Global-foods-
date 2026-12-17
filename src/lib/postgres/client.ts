import { Pool, type QueryResultRow } from 'pg';

/**
 * PostgreSQL connection pool for storing contact form submissions.
 *
 * Uses a single shared pool across hot reloads in development.
 * Configure with DATABASE_URL in .env.local, e.g.:
 *   postgresql://user:password@localhost:5432/aaagf_websites
 */

const DATABASE_URL = process.env.DATABASE_URL;

interface PgGlobal {
  __aaaPgPool?: Pool;
}

const globalStore = globalThis as typeof globalThis & PgGlobal;

export function isPostgresConfigured(): boolean {
  return Boolean(DATABASE_URL);
}

export function getPool(): Pool {
  if (!DATABASE_URL) {
    throw new Error(
      'DATABASE_URL is not set. Add it to .env.local to enable PostgreSQL storage.'
    );
  }

  if (!globalStore.__aaaPgPool) {
    globalStore.__aaaPgPool = new Pool({
      connectionString: DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });

    globalStore.__aaaPgPool.on('error', (error) => {
      console.error('Unexpected PostgreSQL pool error:', error);
    });
  }

  return globalStore.__aaaPgPool;
}

export interface ContactSubmission {
  full_name: string;
  email: string;
  mobile_number: string;
  country: string;
  message?: string | null;
  enquiry_type?: string | null;
  products_of_interest?: string[] | null;
  preferred_contact?: string | null;
  consent?: boolean;
  ip_address?: string | null;
  user_agent?: string | null;
  risk_score?: number | null;
  risk_flags?: string[] | null;
  is_blocked?: boolean | null;
  blocked_reason?: string | null;
  form_token_age_ms?: number | null;
}

/**
 * Inserts a contact form submission into the contact_submissions table.
 * Returns the inserted row id, or null on failure.
 */
export async function insertContactSubmission(
  submission: ContactSubmission
): Promise<number | null> {
  if (!isPostgresConfigured()) return null;

  try {
    const pool = getPool();
    const result = await pool.query<{ id: number }>(
      `INSERT INTO contact_submissions
         (full_name, email, mobile_number, country, message,
          enquiry_type, products_of_interest, preferred_contact,
          consent, ip_address, user_agent,
          risk_score, risk_flags, is_blocked, blocked_reason, form_token_age_ms)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::inet, $11,
               $12, $13, $14, $15, $16)
       RETURNING id`,
      [
        submission.full_name,
        submission.email,
        submission.mobile_number,
        submission.country,
        submission.message ?? null,
        submission.enquiry_type ?? null,
        submission.products_of_interest ?? null,
        submission.preferred_contact ?? null,
        submission.consent ?? false,
        submission.ip_address ?? null,
        submission.user_agent ?? null,
        submission.risk_score ?? 0,
        submission.risk_flags ?? [],
        submission.is_blocked ?? false,
        submission.blocked_reason ?? null,
        submission.form_token_age_ms ?? null,
      ]
    );

    return result.rows[0]?.id ?? null;
  } catch (error) {
    console.error('PostgreSQL insert failed:', error);
    return null;
  }
}
