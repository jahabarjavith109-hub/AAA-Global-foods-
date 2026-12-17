import { createHmac, randomBytes, timingSafeEqual } from 'crypto';

/**
 * Signed form-timing tokens.
 *
 * The contact form requests a token when it mounts. The token carries the
 * issue timestamp and an HMAC signature, so a client cannot forge one and
 * cannot submit faster than a human is able to fill the form.
 *
 * Configure FORM_TOKEN_SECRET in .env.local (32+ random hex chars).
 * The fallback keeps local development working without extra setup.
 */
const SECRET =
  process.env.FORM_TOKEN_SECRET ||
  'aaagf-local-dev-form-token-secret-change-in-production';

/** Minimum time between token issue and submit — blocks instant scripts. */
export const MIN_FILL_MS = 2_500;

/** Tokens older than this are stale (user left the tab open overnight). */
export const MAX_AGE_MS = 24 * 60 * 60 * 1000;

export interface IssuedToken {
  token: string;
  issuedAt: number;
  minWaitMs: number;
}

export function issueFormToken(): IssuedToken {
  const issuedAt = Date.now();
  const nonce = randomBytes(8).toString('hex');
  const payload = Buffer.from(`${issuedAt}.${nonce}`).toString('base64url');
  const signature = createHmac('sha256', SECRET)
    .update(payload)
    .digest('base64url');

  return {
    token: `${payload}.${signature}`,
    issuedAt,
    minWaitMs: MIN_FILL_MS,
  };
}

export type TokenVerification =
  | { ok: true; ageMs: number }
  | { ok: false; reason: string };

export function verifyFormToken(token: string | null | undefined): TokenVerification {
  if (!token) return { ok: false, reason: 'missing_form_token' };

  const parts = token.split('.');
  if (parts.length !== 2) return { ok: false, reason: 'invalid_form_token' };

  const [payload, signature] = parts as [string, string];
  const expected = createHmac('sha256', SECRET)
    .update(payload)
    .digest('base64url');

  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return { ok: false, reason: 'invalid_form_token' };
  }

  const decoded = Buffer.from(payload, 'base64url').toString('utf8');
  const [timestampRaw, nonce] = decoded.split('.');
  const timestamp = Number(timestampRaw);

  if (!Number.isFinite(timestamp) || !nonce) {
    return { ok: false, reason: 'invalid_form_token' };
  }

  const ageMs = Date.now() - timestamp;
  if (ageMs < 0) return { ok: false, reason: 'form_token_from_future' };
  if (ageMs < MIN_FILL_MS) return { ok: false, reason: 'submitted_too_fast' };
  if (ageMs > MAX_AGE_MS) return { ok: false, reason: 'expired_form_token' };

  return { ok: true, ageMs };
}
