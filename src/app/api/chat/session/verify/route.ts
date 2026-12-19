/**
 * POST /api/chat/session/verify — Step 2: check the OTP, mint a signed
 * httpOnly session cookie, and IMMEDIATELY email the visitor's details to
 * the founder (name, mobile, email, country) via Google App Password SMTP.
 */
import { NextRequest, NextResponse } from 'next/server';
import { CHAT_CONFIG } from '@/lib/chat/config';
import {
  clientIp,
  otpMatches,
  sessionCookieOptions,
  signToken,
  verifyToken,
} from '@/lib/chat/security';
import {
  RATE_RULES,
  burnOtp,
  getOtp,
  rateKeys,
  rateLimit,
  updateOtp,
  type PendingOtp,
} from '@/lib/chat/store';
import { verifySchema } from '@/lib/chat/validation';
import { sendFounderAlert } from '@/lib/chat/notify';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Cookie payload mirrors PendingOtp + the owning email (cross-lambda). */
type OtpCookieRecord = PendingOtp & {
  email: string;
  exp?: number;
  [key: string]: unknown;
};

/**
 * Resolve the pending OTP: prefer the signed httpOnly cookie (works across
 * Vercel lambdas), fall back to the in-memory Map (single-process dev).
 */
function resolveRecord(req: NextRequest, email: string): OtpCookieRecord | null {
  const fromCookie = verifyToken<OtpCookieRecord>(
    req.cookies.get(CHAT_CONFIG.cookies.otpPending)?.value ?? null
  );
  if (fromCookie && fromCookie.email === email) return fromCookie;
  const fromMemory = getOtp(email);
  if (fromMemory) return { ...fromMemory, email };
  return null;
}

/** Persist attempt-count changes back into the cookie (serverless path). */
function setOtpCookie(res: NextResponse, record: OtpCookieRecord): void {
  const { exp: _exp, ...rest } = record;
  const maxAge = Math.max(1, Math.round((record.expiresAt - Date.now()) / 1000));
  res.cookies.set(CHAT_CONFIG.cookies.otpPending, signToken(rest), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge,
  });
}

function clearOtpCookie(res: NextResponse): void {
  res.cookies.set(CHAT_CONFIG.cookies.otpPending, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}

export async function POST(req: NextRequest) {
  try {
    return await handleVerify(req);
  } catch (err) {
    console.error('[chat] verify POST failed:', err);
    const msg = err instanceof Error ? err.message : 'Unexpected server error.';
    const secretMissing = /CHAT_SECRET/i.test(msg);
    return NextResponse.json(
      {
        error: secretMissing
          ? 'Server setup incomplete: the CHAT_SECRET environment variable is missing in Vercel. Add it under Settings → Environment Variables, then redeploy.'
          : 'Verification is temporarily unavailable. Please try again in a few minutes.',
        code: secretMissing ? 'SECRET_MISSING' : 'SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}

async function handleVerify(req: NextRequest) {
  const ip = clientIp(req);

  const rl = rateLimit(rateKeys.otpVerify(ip), RATE_RULES.otpVerify);
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'Too many attempts. Please wait a few minutes and try again.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = verifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid code.' },
      { status: 400 }
    );
  }
  const { email, otp } = parsed.data;

  const record = resolveRecord(req, email);
  if (!record) {
    const res = NextResponse.json(
      { error: 'This code is no longer valid. Request a new one.' },
      { status: 400 }
    );
    clearOtpCookie(res);
    return res;
  }
  if (record.expiresAt < Date.now()) {
    burnOtp(email);
    const res = NextResponse.json(
      { error: 'This code has expired. Request a new one.' },
      { status: 400 }
    );
    clearOtpCookie(res);
    return res;
  }
  if (record.attempts >= CHAT_CONFIG.otpMaxAttempts) {
    burnOtp(email);
    const res = NextResponse.json(
      { error: 'Too many incorrect attempts. Request a new code.' },
      { status: 400 }
    );
    clearOtpCookie(res);
    return res;
  }

  if (!otpMatches(otp, record.hash)) {
    const attempts = record.attempts + 1;
    if (attempts >= CHAT_CONFIG.otpMaxAttempts) {
      burnOtp(email);
      const res = NextResponse.json(
        { error: 'Too many incorrect attempts. Request a new code.' },
        { status: 400 }
      );
      clearOtpCookie(res);
      return res;
    }
    updateOtp(email, { attempts });
    const left = CHAT_CONFIG.otpMaxAttempts - attempts;
    const res = NextResponse.json(
      { error: `Incorrect code. ${left} attempt${left === 1 ? '' : 's'} remaining.` },
      { status: 401 }
    );
    // Keep the cross-lambda record in sync with the incremented attempt count.
    setOtpCookie(res, { ...record, attempts });
    return res;
  }

  // ✅ Verified — burn the OTP (single use) and mint the session.
  const visitor = record.details;
  burnOtp(email);

  const now = Date.now();
  const token = signToken({
    sub: email,
    name: visitor.name,
    email: visitor.email,
    phone: visitor.phone,
    country: visitor.country,
    v: 1,
    iat: now,
    exp: now + CHAT_CONFIG.sessionTtlMs,
  });

  // Founder alert: collected details → email. Fire-and-forget with internal
  // retry (notifyFounder never throws), so verification is never blocked.
  void sendFounderAlert(visitor);

  const res = NextResponse.json({
    ok: true,
    visitor: { name: visitor.name, country: visitor.country },
  });
  res.cookies.set(CHAT_CONFIG.cookies.session, token, sessionCookieOptions(Math.round(CHAT_CONFIG.sessionTtlMs / 1000)));
  clearOtpCookie(res);
  return res;
}
