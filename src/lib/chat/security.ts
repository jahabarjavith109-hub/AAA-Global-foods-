/**
 * AI Chat — cryptographic helpers & request identity.
 *
 * - HMAC-SHA256 signed, tamper-proof session tokens (no JWT dependency).
 * - Timing-safe comparisons for secrets (OTP hashes).
 * - Client IP extraction for rate limiting.
 */
import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';

const DEV_FALLBACK_SECRET = 'aaa-chat-dev-only-secret-rotate-before-prod';

/**
 * Server secret used to sign cookies / hash OTPs.
 * In production a missing CHAT_SECRET is a hard failure (never fall back silently).
 */
export function getSecret(): string {
  const secret = process.env.CHAT_SECRET?.trim();
  if (secret && secret.length >= 32) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'CHAT_SECRET is missing or too short (<32 chars). Set it in .env.local — generate with: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"'
    );
  }
  return DEV_FALLBACK_SECRET;
}

function hmac(data: string): string {
  return createHmac('sha256', getSecret()).update(data).digest('base64url');
}

/** Sign a JSON payload into a tamper-proof token: `body.mac`. */
export function signToken(payload: Record<string, unknown>): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${body}.${hmac(body)}`;
}

/**
 * Verify a signed token. Returns the payload when the signature is valid and
 * `exp` (epoch ms) has not passed, otherwise null.
 */
export function verifyToken<T extends Record<string, unknown>>(token: string | undefined | null): T | null {
  if (!token) return null;
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const mac = token.slice(dot + 1);
  const expected = hmac(body);
  // Constant-time compare on equal-length buffers.
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as T & { exp?: number };
    if (typeof payload.exp !== 'number' || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

/** Generate a cryptographically random 6-digit OTP. */
export function generateOtp(length: number): string {
  const max = 10 ** length;
  const min = 10 ** (length - 1);
  return String(randomInt(min, max));
}

/** Hash an OTP with the server secret (peppered) so stored values are useless if leaked. */
export function hashOtp(otp: string): string {
  return hmac(`otp:${otp}`);
}

/** Timing-safe OTP hash comparison. */
export function otpMatches(otp: string, hash: string): boolean {
  const a = Buffer.from(hashOtp(otp));
  const b = Buffer.from(hash);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Best-effort client IP for rate limiting (first x-forwarded-for hop). */
export function clientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) {
    const first = fwd.split(',')[0]?.trim();
    if (first) return first;
  }
  return req.headers.get('x-real-ip')?.trim() || 'local';
}

/** Session cookie options shared by set/clear. */
export function sessionCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: maxAgeSeconds,
  };
}
