/**
 * POST /api/chat/messages — the chat itself.
 *
 * Hard gates, in order:
 *   1. Valid signed session cookie (email OTP verified) → else 401.
 *   2. Per-session rate limit → else 429.
 *   3. Zod validation of the message history.
 *   4. Server-owned system prompt (visitor context + site knowledge).
 *   5. Groq stream piped to the browser as Server-Sent Events.
 *
 * There is no keyword matching anywhere: the model answers whatever the
 * visitor asks, grounded only in the site knowledge base.
 */
import { NextRequest, NextResponse } from 'next/server';
import { CHAT_CONFIG } from '@/lib/chat/config';
import { verifyToken } from '@/lib/chat/security';
import { RATE_RULES, rateKeys, rateLimit } from '@/lib/chat/store';
import { chatSchema } from '@/lib/chat/validation';
import { buildSystemPrompt, type VisitorContext } from '@/lib/chat/knowledge';
import { ChatUpstreamError, isGroqConfigured, streamChat, type ChatTurn } from '@/lib/chat/groq';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface SessionPayload extends Record<string, unknown> {
  sub: string;
  name: string;
  email: string;
  phone: string;
  country: string;
}

function sse(event: string, data: unknown): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

export async function POST(req: NextRequest) {
  // ── Gate 1: verified session ────────────────────────────────────────
  const token = req.cookies.get(CHAT_CONFIG.cookies.session)?.value;
  const session = verifyToken<SessionPayload>(token);
  if (!session) {
    return NextResponse.json(
      { error: 'Please verify your email before chatting.', code: 'UNVERIFIED' },
      { status: 401 }
    );
  }

  if (!isGroqConfigured()) {
    return NextResponse.json(
      {
        error: 'The assistant is not configured yet. Please email info@aaagf.sg and we will help you right away.',
        code: 'AI_NOT_CONFIGURED',
      },
      { status: 503 }
    );
  }

  // ── Gate 2: per-session rate limit ──────────────────────────────────
  const rl = rateLimit(rateKeys.chat(session.sub), RATE_RULES.chat);
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'You are sending messages too quickly. Please pause a moment.', code: 'RATE_LIMITED' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  // ── Gate 3: validation ──────────────────────────────────────────────
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid messages.' },
      { status: 400 }
    );
  }

  // ── Gate 4: server-owned prompt ─────────────────────────────────────
  const visitor: VisitorContext = {
    name: session.name,
    email: session.email,
    phone: session.phone,
    country: session.country,
  };
  const turns: ChatTurn[] = [
    { role: 'system', content: buildSystemPrompt(visitor) },
    ...parsed.data.messages.map((m) => ({ role: m.role, content: m.content })),
  ];

  // ── Gate 5: stream from Groq ────────────────────────────────────────
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const delta of streamChat(turns)) {
          controller.enqueue(encoder.encode(sse('delta', { text: delta })));
        }
        controller.enqueue(encoder.encode(sse('done', {})));
      } catch (err) {
        const message =
          err instanceof ChatUpstreamError
            ? err.message
            : 'Something went wrong while thinking. Please try again.';
        console.error('[chat] stream error:', err);
        controller.enqueue(encoder.encode(sse('error', { message })));
      } finally {
        controller.close();
      }
    },
    cancel() {
      /* client disconnected — generator aborts via loop exit */
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
