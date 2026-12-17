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
} from '@/lib/chat/security';
import {
  RATE_RULES,
  burnOtp,
  getOtp,
  rateKeys,
  rateLimit,
  updateOtp,
} from '@/lib/chat/store';
import { verifySchema } from '@/lib/chat/validation';
import { sendFounderAlert } from '@/lib/chat/notify';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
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

  const record = getOtp(email);
  if (!record) {
    return NextResponse.json(
      { error: 'This code is no longer valid. Request a new one.' },
      { status: 400 }
    );
  }
  if (record.expiresAt < Date.now()) {
    burnOtp(email);
    return NextResponse.json(
      { error: 'This code has expired. Request a new one.' },
      { status: 400 }
    );
  }
  if (record.attempts >= CHAT_CONFIG.otpMaxAttempts) {
    burnOtp(email);
    return NextResponse.json(
      { error: 'Too many incorrect attempts. Request a new code.' },
      { status: 400 }
    );
  }

  if (!otpMatches(otp, record.hash)) {
    const attempts = record.attempts + 1;
    if (attempts >= CHAT_CONFIG.otpMaxAttempts) {
      burnOtp(email);
      return NextResponse.json(
        { error: 'Too many incorrect attempts. Request a new code.' },
        { status: 400 }
      );
    }
    updateOtp(email, { attempts });
    const left = CHAT_CONFIG.otpMaxAttempts - attempts;
    return NextResponse.json(
      { error: `Incorrect code. ${left} attempt${left === 1 ? '' : 's'} remaining.` },
      { status: 401 }
    );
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
  return res;
}
