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
import { clientIp, generateOtp, hashOtp } from '@/lib/chat/security';
import { RATE_RULES, getOtp, putOtp, rateKeys, rateLimit } from '@/lib/chat/store';
import { detailsSchema } from '@/lib/chat/validation';
import { buildOtpEmail } from '@/lib/email/otp';
import { createSMTPTransporter, MAIL_FROM } from '@/lib/email/smtpTransport';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** SMTP transporter — initialized once at module load. */
const smtpTransporter = createSMTPTransporter();

/**
 * Send OTP email via Google SMTP.
 * Throws if email cannot be sent; caller handles the error.
 */
async function sendOtpEmail(to: string, name: string, otp: string): Promise<void> {
  const minutes = Math.round(CHAT_CONFIG.otpTtlMs / 60_000);
  const message = buildOtpEmail({ to, otp, minutes, name });

  await smtpTransporter.sendMail({
    from: MAIL_FROM,
    to: [to],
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
  if (existing && Date.now() - existing.sentAt < CHAT_CONFIG.otpMinWaitMs) {
    const waitSec = Math.ceil(
      (CHAT_CONFIG.otpMinWaitMs - (Date.now() - existing.sentAt)) / 1000
    );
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
    const publicMessage =
      err instanceof OtpSendError && err.publicMessage
        ? err.publicMessage
        : 'We could not send the verification email right now. Please try again in a few minutes or contact info@aaagf.sg.';
    return NextResponse.json({ error: publicMessage }, { status: 502 });
  }

  return NextResponse.json({
    ok: true,
    email: details.email,
    cooldownSec: Math.round(CHAT_CONFIG.otpMinWaitMs / 1000),
  });
}