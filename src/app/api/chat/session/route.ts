/**
 * POST /api/chat/session — Step 1: validate visitor details and send an
 * email OTP. Rate-limited per IP; enforces a resend cooldown per email.
 *
 * Response is deliberately identical whether or not the email exists —
 * there are no accounts here, but enumeration resistance is kept anyway.
 * All email sending uses Google App Password SMTP (no Resend).
 */
import { NextRequest, NextResponse } from 'next/server';
import { CHAT_CONFIG } from '@/lib/chat/config';
import { clientIp, generateOtp, hashOtp, signToken, verifyToken } from '@/lib/chat/security';
import { RATE_RULES, getOtp, putOtp, rateKeys, rateLimit } from '@/lib/chat/store';
import { detailsSchema } from '@/lib/chat/validation';
import { buildOtpEmail } from '@/lib/email/otp';
import { createSMTPTransporter, MAIL_FROM, REPLY_TO, isSmtpConfigured, getSmtpStatus } from '@/lib/email/smtpTransport';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** SMTP transporter — initialized once at module load. */
const smtpTransporter = createSMTPTransporter();

/**
 * Send OTP email via Google SMTP.
 * Throws if email cannot be sent; caller handles the error.
 */
async function sendOtpEmail(to: string, name: string, otp: string): Promise<void> {
  // Check if SMTP is configured before attempting to send
  if (!isSmtpConfigured()) {
    const status = getSmtpStatus();
    console.error('[chat] SMTP not configured:', status);
    throw new Error('SMTP_NOT_CONFIGURED');
  }

  const minutes = Math.round(CHAT_CONFIG.otpTtlMs / 60_000);
  const message = buildOtpEmail({ to, otp, minutes, name });

  await smtpTransporter.sendMail({
    from: MAIL_FROM,
    to: [to],
    // Gmail rewrites the real From address, so replies need an explicit
    // Reply-To to land in the company mailbox.
    replyTo: REPLY_TO,
    subject: message.subject,
    html: message.html,
    text: message.text,
    // Google SMTP doesn't support CID attachments (embedded logo via content_id).
    // The OTP email will deliver without the inline AAA logo (logo can be added later
    // as a regular attachment or hosted image URL if desired).
    attachments: message.attachments,
  });
}

/** Error class for safe user-facing messages. */
class OtpSendError extends Error {
  readonly publicMessage?: string;
  constructor(message: string, publicMessage?: string) {
    super(message);
    this.name = 'OtpSendError';
    this.publicMessage = publicMessage;
  }
}

function isDomainNotVerified(message: string | undefined): boolean {
  return Boolean(message && /domain is not verified/i.test(message));
}

export async function POST(req: NextRequest) {
  try {
    return await handlePost(req);
  } catch (err) {
    // Never leak a blank 500: report the real cause so the widget can show it.
    console.error('[chat] session POST failed:', err);
    const msg = err instanceof Error ? err.message : 'Unexpected server error.';
    const secretMissing = /CHAT_SECRET/i.test(msg);
    return NextResponse.json(
      {
        error: secretMissing
          ? 'Server setup incomplete: the CHAT_SECRET environment variable is missing in Vercel. Add it under Settings → Environment Variables, then redeploy.'
          : 'Something went wrong on our side. Please try again in a few minutes or contact info@aaagf.sg.',
        code: secretMissing ? 'SECRET_MISSING' : 'SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}

async function handlePost(req: NextRequest) {
  const ip = clientIp(req);

  const rl = rateLimit(rateKeys.otpRequest(ip), RATE_RULES.otpRequest);
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = detailsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid details.' },
      { status: 400 }
    );
  }
  const details = parsed.data;

  // Per-email resend cooldown.
  const existing = getOtp(details.email);
  // Serverless fallback: the in-memory Map may be empty on a cold/different
  // lambda, so also honour the signed pending-OTP cookie.
  const pending = verifyToken<{ email?: string; sentAt?: number }>(
    req.cookies.get(CHAT_CONFIG.cookies.otpPending)?.value ?? null
  );
  const lastSentAt =
    (existing && details.email === existing.details.email ? existing.sentAt : undefined) ??
    (pending?.email === details.email ? pending.sentAt : undefined);
  if (lastSentAt && Date.now() - lastSentAt < CHAT_CONFIG.otpMinWaitMs) {
    const waitSec = Math.ceil((CHAT_CONFIG.otpMinWaitMs - (Date.now() - lastSentAt)) / 1000);
    return NextResponse.json(
      { error: `A code was already sent. Wait ${waitSec}s before requesting another.` },
      { status: 429, headers: { 'Retry-After': String(waitSec) } }
    );
  }

  const otp = generateOtp(CHAT_CONFIG.otpLength);
  const now = Date.now();
  putOtp(details.email, {
    hash: hashOtp(otp),
    ip,
    details,
    sentAt: now,
    expiresAt: now + CHAT_CONFIG.otpTtlMs,
    attempts: 0,
  });

  try {
    await sendOtpEmail(details.email, details.name, otp);
  } catch (err) {
    console.error('[chat] OTP email failed:', err);
    
    // Handle missing SMTP configuration
    if (err instanceof Error && err.message === 'SMTP_NOT_CONFIGURED') {
      return NextResponse.json(
        { 
          error: 'Email verification is temporarily unavailable. Please contact info@aaagf.sg directly or try again later.',
          code: 'SMTP_NOT_CONFIGURED'
        }, 
        { status: 503 }
      );
    }
    
    // Handle other email sending errors
    const publicMessage =
      err instanceof OtpSendError && err.publicMessage
        ? err.publicMessage
        : 'We could not send the verification email right now. Please try again in a few minutes or contact info@aaagf.sg.';
    return NextResponse.json({ error: publicMessage }, { status: 502 });
  }

  const cooldownSec = Math.round(CHAT_CONFIG.otpMinWaitMs / 1000);
  const res = NextResponse.json({
    ok: true,
    email: details.email,
    cooldownSec,
  });

  // Serverless-safe: carry the pending OTP in a signed httpOnly cookie so
  // the /verify lambda (a different instance) can validate it. The in-memory
  // Map above is kept as a fallback for single-process `next start`/`next dev`.
  res.cookies.set(
    CHAT_CONFIG.cookies.otpPending,
    signToken({
      email: details.email,
      hash: hashOtp(otp),
      ip,
      details,
      sentAt: now,
      expiresAt: now + CHAT_CONFIG.otpTtlMs,
      attempts: 0,
    }),
    {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: Math.round(CHAT_CONFIG.otpTtlMs / 1000),
    }
  );
  return res;
}