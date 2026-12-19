/**
 * AI Chat — configuration & limits.
 * All security-relevant tunables live here so they can be audited in one place.
 */

export const CHAT_CONFIG = {
  /** OTP length (digits). */
  otpLength: 6,
  /** How long an OTP stays valid. */
  otpTtlMs: 5 * 60 * 1000,
  /** Wrong attempts allowed per OTP before it is burned. */
  otpMaxAttempts: 5,
  /** Minimum gap between OTP sends to the same email. */
  otpMinWaitMs: 60 * 1000,
  /** Verified session lifetime. */
  sessionTtlMs: 12 * 60 * 60 * 1000,
  /** Max messages accepted per chat request (history window). */
  maxMessagesPerRequest: 20,
  /** Max characters per message. */
  maxMessageChars: 2000,
  /** Chat requests allowed per session… */
  chatRateLimit: { max: 30, windowMs: 60 * 1000 },
  /** …OTP requests and verify attempts allowed per IP. */
  otpRequestRateLimit: { max: 4, windowMs: 10 * 60 * 1000 },
  verifyRateLimit: { max: 12, windowMs: 10 * 60 * 1000 },
  /** Cookie names (httpOnly). */
  cookies: {
    session: 'aaa_chat_session',
    /**
     * Pending OTP record. On serverless (Vercel) /api/chat/session and
     * /api/chat/session/verify run in SEPARATE lambdas, so the in-memory
     * OTP Map is not shared between them. This signed cookie carries the
     * record across instances; the Map stays as a local/dev fallback.
     */
    otpPending: 'aaa_chat_otp',
  },
} as const;

export type ChatRateRule = { max: number; windowMs: number };
