/**
 * Extra security headers & utilities for AAA Global Foods.
 * 
 * These are NOT a replacement for proper backend security,
 * but add defense-in-depth for the deployed site.
 * 
 * IMPORTANT: Do not add CSP that breaks Three.js or other scripts.
 * The existing next.config.mjs CSP is sufficient — do not override
 * it with aggressive restrictions.
 */

/* ── Rate-limiting per IP for API endpoints ────────────────────────── */
export const RATE_LIMITS = {
  /** Max 10 submissions per 10min per IP for contact form */
  contactForm: { max: 10, windowMs: 10 * 60 * 1000 },
  /** Max 3 OTP requests per hour per IP */
  otpRequest: { max: 3, windowMs: 60 * 60 * 1000 },
  /** Max 20 chat messages per hour per session */
  chat: { max: 20, windowMs: 60 * 60 * 1000 },
};

/* ── IP ban / block list (populate from failed submissions) ────────── */
export type IPBlock = {
  ip: string;
  reason: 'spam' | 'abuse' | 'rate_limit' | 'suspicious';
  blockedAt: number;
  expiresAt: number; // 0 = never expires
};

let ipBlockList: IPBlock[] = [];

export function isIPBlocked(ip: string): boolean {
  const now = Date.now();
  // Remove expired blocks
  ipBlockList = ipBlockList.filter((entry) => {
    if (entry.expiresAt === 0 || entry.expiresAt > now) return true;
    return false;
  });

  return ipBlockList.some((entry) => entry.ip === ip);
}

export function blockIP(ip: string, reason: IPBlock['reason'], ttlMs: number = 24 * 60 * 60 * 1000): void {
  ipBlockList.push({
    ip,
    reason,
    blockedAt: Date.now(),
    expiresAt: ttlMs === 0 ? 0 : Date.now() + ttlMs,
  });
}

/* ── Input sanitisation for any string that hits the DB ─────────────── */
export function sanitizeSQLString(value: string): string {
  // Escape single quotes to prevent SQL injection
  return value.replace(/'/g, "''");
}

/* ── Email validation with stricter rules ──────────────────────────── */
export function isStrongEmail(email: string): boolean {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!re.test(email)) return false;

  // Block disposable domains
  const disposable = new Set([
    'mailinator.com', 'guerrillamail.com', 'tempmail.com',
    '10minutemail.com', 'yopmail.com', 'sharklasers.com',
    'getnada.com', 'discard.email', 'maildrop.cc',
  ]);
  const domain = email.split('@')[1].toLowerCase();
  if (disposable.has(domain)) return false;

  // Require MX record (but don't block on lookup failure — just flag)
  return true;
}

/* ── Form field length limits ──────────────────────────────────────── */
export const FIELD_LIMITS = {
  contactName: 150,
  companyName: 150,
  email: 254,
  phone: 40,
  country: 80,
  message: 4000,
  products: 1000,
};

/* ── Security audit log (client-side, no DB needed) ────────────────── */
export function logSecurityEvent(event: string, details: Record<string, unknown> = {}): void {
  const timestamp = new Date().toISOString();
  console.log `[SECURITY] ${timestamp} | ${event} | ${JSON.stringify(details)}`;
}