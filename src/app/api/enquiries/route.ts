/**
 * POST /api/enquiries — validated contact-form endpoint:
 * - Zod schema validation
 * - Honeypot + rate limiting
 * - Bot/AI/spam assessment
 * - PostgreSQL lead storage (Supabase disabled)
 * - Google App Password SMTP integration
 * - 503 fallback when no provider is configured
 */
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';

import {
  isEmailConfigured,
  sendEnquiryAutoReply,
  sendEnquiryNotification,
} from '@/lib/email';
import { insertContactSubmission, isPostgresConfigured } from '@/lib/postgres/client';
import { assessSubmission } from '@/lib/security/botDetection';
import { verifyFormToken } from '@/lib/security/token';
import { createSMTPTransporter, MAIL_FROM } from '@/lib/email/smtpTransport';

export const runtime = 'nodejs';

const ENQUIRY_TYPES = [
  'import-export',
  'distribution',
  'private-label',
  'supply-chain',
  'retail',
  'general',
] as const;

const enquirySchema = z.object({
  enquiryType: z.enum(ENQUIRY_TYPES).default('general'),
  companyName: z.string().trim().min(1, 'Company name is required').max(150),
  contactName: z.string().trim().min(1, 'Contact name is required').max(150),
  email: z.string().trim().email('A valid email is required').max(254),
  phone: z.string().trim().min(1, 'Mobile number is required').max(40),
  country: z.string().trim().min(1, 'Country is required').max(80),
  message: z.string().trim().min(10, 'Please add a little more detail').max(4000),
  products: z.string().trim().max(1000).optional().default(''),
  productsOfInterest: z.array(z.string().trim().min(1).max(120)).max(50).optional(),
  preferredContact: z.enum(['email', 'whatsapp', 'phone']).default('whatsapp'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Consent is required' }),
  }),
  productSlug: z.string().trim().max(120).optional(),
  brandSlug: z.string().trim().max(120).optional(),
  _honey: z.string().max(200).optional().default(''),

  // Bot / automation signals
  formToken: z.string().max(512).optional(),
  keystrokes: z.number().int().min(0).max(500_000).optional().default(0),
  timeOnFormMs: z.number().int().min(0).max(86_400_000).optional(),
});

type RateBucket = { count: number; resetAt: number };

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

const globalStore = globalThis as typeof globalThis & {
  __aaaEnquiryRateBuckets?: Map<string, RateBucket>;
};

const buckets =
  globalStore.__aaaEnquiryRateBuckets ??
  (globalStore.__aaaEnquiryRateBuckets = new Map<string, RateBucket>());

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]!.trim();
  return request.headers.get('x-real-ip')?.trim() || 'local';
}

function checkRateLimit(ip: string): { ok: true } | { ok: false; retryAfter: number } {
  const now = Date.now();
  const current = buckets.get(ip);

  if (!current || current.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { ok: true };
  }

  if (current.count >= RATE_MAX) {
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { ok: true };
}

function splitProducts(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(',')
    .map((product) => product.trim())
    .filter(Boolean)
    .slice(0, 50);
}

const BLOCKED_MESSAGE =
  'We could not accept this submission. Please review your details and try again, or contact us directly on WhatsApp or email.';

export async function POST(request: NextRequest) {
  const ip = clientIp(request);
  const userAgent = request.headers.get('user-agent');
  const rate = checkRateLimit(ip);

  if (!rate.ok) {
    return NextResponse.json(
      {
        error: 'Too many enquiries from this connection. Please try again shortly.',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfter) },
      }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Please check the highlighted fields and try again.',
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  const tokenCheck = verifyFormToken(data.formToken);
  const tokenAgeMs = tokenCheck.ok ? tokenCheck.ageMs : null;

  const productsOfInterest =
    data.productsOfInterest?.filter(Boolean) ?? splitProducts(data.products);

  // ── Bot / AI / spam assessment ─────────────────────────────────────
  const assessment = await assessSubmission({
    userAgent,
    email: data.email,
    phone: data.phone,
    contactName: data.contactName,
    companyName: data.companyName,
    country: data.country,
    message: data.message,
    products: data.products,
    tokenVerified: tokenCheck.ok,
    tokenReason: tokenCheck.ok ? undefined : tokenCheck.reason,
    tokenAgeMs,
    keystrokes: data.keystrokes,
    honeypot: data._honey,
  });

  const postgresConfigured = isPostgresConfigured();
  const emailConfigured = isEmailConfigured();

  const storeSubmission = async (blocked: boolean, blockedReason: string | null) => {
    if (!postgresConfigured) return null;
    return insertContactSubmission({
      full_name: data.contactName,
      email: data.email,
      mobile_number: data.phone || '',
      country: data.country,
      message: data.message,
      enquiry_type: data.enquiryType,
      products_of_interest:
        productsOfInterest.length > 0 ? productsOfInterest : null,
      preferred_contact: data.preferredContact,
      consent: data.consent,
      ip_address: ip !== 'local' ? ip : null,
      user_agent: userAgent,
      risk_score: assessment.score,
      risk_flags: assessment.flags,
      is_blocked: blocked,
      blocked_reason: blockedReason,
      form_token_age_ms: tokenAgeMs,
    });
  };

  // ── Blocked: store the attempt for review, then reject ─────────────
  if (assessment.blocked) {
    const reason = assessment.reasons.join('; ') || 'risk threshold exceeded';
    await storeSubmission(true, reason);
    console.warn(
      `[enquiry-blocked] ip=${ip} score=${assessment.score} flags=${assessment.flags.join(',')}`
    );

    return NextResponse.json(
      { error: BLOCKED_MESSAGE, code: 'blocked' },
      { status: 403 }
    );
  }

  // ── Build email data ─────────────────────────────────────────────
  const emailData = {
    enquiryType: data.enquiryType,
    companyName: data.companyName,
    contactName: data.contactName,
    email: data.email,
    phone: data.phone || null,
    country: data.country,
    message: data.message,
    productsOfInterest,
    preferredContact: data.preferredContact,
    productSlug: data.productSlug || undefined,
    brandSlug: data.brandSlug || undefined,
  };

  // ── Send notification + auto-reply via Google SMTP ────────────────
  const emailFrom = MAIL_FROM;

  const notification = await sendEnquiryNotification(emailData)
    .then((result) => {
      if (result && typeof result === 'object' && 'success' in result) return result;
      return { success: true };
    })
    .catch((err) => {
      console.error('Enquiry notification error:', err);
      return { success: false, error: err.message };
    });

  // Send auto-reply
  const autoReply = await sendEnquiryAutoReply(emailData)
    .then((result) => {
      if (result && typeof result === 'object' && 'success' in result) return result;
      return { success: true };
    })
    .catch((err) => {
      console.error('Enquiry auto-reply error:', err);
      return { success: false, error: err.message };
    });

  // ── Store in PostgreSQL ───────────────────────────────────────────
  const pgRowId = await storeSubmission(false, null);

  // ── Post-delivery checks ─────────────────────────────────────────
  if (postgresConfigured && pgRowId === null && !emailConfigured) {
    return NextResponse.json(
      {
        error:
          'We could not save your enquiry right now. Please try again, or contact us directly on WhatsApp or email.',
        fallbackEmail: 'info@aaagf.sg',
      },
      { status: 502 }
    );
  }

  // If notification or auto-reply failed, still report success if PG stored
  const notificationOk = notification.success || false;
  const autoReplyOk = autoReply.success || false;

  // Check if PG storage succeeded
  const pgStorageSucceeded = pgRowId !== null;

  // If PG storage failed and email isn't configured, return error
  if (!pgStorageSucceeded && !emailConfigured) {
    return NextResponse.json(
      {
        error:
          'We could not save your enquiry right now. Please try again, or contact us directly on WhatsApp or email.',
        fallbackEmail: 'info@aaagf.sg',
      },
      { status: 502 }
    );
  }

  // Determine if delivery succeeded (email or PG)
  const delivered =
    pgStorageSucceeded ||
    notificationOk ||
    autoReplyOk;

  if (!delivered) {
    return NextResponse.json(
      {
        error:
          'We could not deliver your enquiry right now. Please try again, or contact us directly on WhatsApp or email.',
      },
      { status: 502 }
    );
  }

  // Return ok based on PG storage success (data stored in DB per user requirement)
  return NextResponse.json({
    ok: pgStorageSucceeded,
    riskScore: assessment.score,
    flags: assessment.flags,
  });
}