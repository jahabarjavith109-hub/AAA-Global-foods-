/**
 * AI Chat — server-side stores.
 *
 * OTP records and rate-limit buckets live in process memory (single-node
 * deployments: `next start` / `next dev`). For serverless or multi-node
 * production, swap these Maps for Redis/Upstash — the exported API is small
 * on purpose so the swap is a drop-in.
 *
 * The Maps are hung off `globalThis` so that every lazily-compiled route
 * module (Next dev compiles routes separately) shares ONE store instance.
 */
import { CHAT_CONFIG, type ChatRateRule } from './config';

export interface PendingOtp {
  hash: string;
  ip: string;
  details: { name: string; email: string; phone: string; country: string };
  sentAt: number;
  expiresAt: number;
  attempts: number;
}

interface ChatStoreGlobals {
  __aaaChatOtpStore?: Map<string, PendingOtp>;
  __aaaChatRateBuckets?: Map<string, number[]>;
}

const g = globalThis as ChatStoreGlobals;
const otpStore: Map<string, PendingOtp> = (g.__aaaChatOtpStore ??= new Map());
const rateBuckets: Map<string, number[]> = (g.__aaaChatRateBuckets ??= new Map());

let lastSweep = 0;
function sweep(now: number): void {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, rec] of otpStore) {
    if (rec.expiresAt < now) otpStore.delete(key);
  }
  for (const [key, hits] of rateBuckets) {
    if (hits.length === 0 || hits[hits.length - 1] < now - 15 * 60_000) rateBuckets.delete(key);
  }
}

/* ── OTP ─────────────────────────────────────────────────────────────── */

export function putOtp(email: string, record: PendingOtp): void {
  sweep(Date.now());
  otpStore.set(email, record);
}

export function getOtp(email: string): PendingOtp | undefined {
  sweep(Date.now());
  return otpStore.get(email);
}

export function updateOtp(email: string, patch: Partial<PendingOtp>): void {
  const rec = otpStore.get(email);
  if (rec) otpStore.set(email, { ...rec, ...patch });
}

export function burnOtp(email: string): void {
  otpStore.delete(email);
}

/* ── Rate limiting (sliding window) ──────────────────────────────────── */

export interface RateResult {
  ok: boolean;
  retryAfterSec: number;
}

export function rateLimit(key: string, rule: ChatRateRule): RateResult {
  const now = Date.now();
  sweep(now);
  const windowStart = now - rule.windowMs;
  const hits = (rateBuckets.get(key) ?? []).filter((t) => t > windowStart);
  if (hits.length >= rule.max) {
    const retryAfterSec = Math.max(1, Math.ceil((hits[0] + rule.windowMs - now) / 1000));
    rateBuckets.set(key, hits);
    return { ok: false, retryAfterSec };
  }
  hits.push(now);
  rateBuckets.set(key, hits);
  return { ok: true, retryAfterSec: 0 };
}

/** Rate-limit keys scoped to the chat config namespace. */
export const rateKeys = {
  otpRequest: (ip: string) => `otp-req:${ip}`,
  otpVerify: (ip: string) => `otp-verify:${ip}`,
  chat: (sid: string) => `chat:${sid}`,
};

export const RATE_RULES = {
  otpRequest: CHAT_CONFIG.otpRequestRateLimit,
  otpVerify: CHAT_CONFIG.verifyRateLimit,
  chat: CHAT_CONFIG.chatRateLimit,
};
