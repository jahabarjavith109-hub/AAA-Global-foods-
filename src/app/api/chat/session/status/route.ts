/**
 * GET  /api/chat/session — who am I? (used on widget mount to skip the
 *                          verification gate for returning visitors)
 * DELETE /api/chat/session — sign out (clears the session cookie).
 */
import { NextRequest, NextResponse } from 'next/server';
import { CHAT_CONFIG } from '@/lib/chat/config';
import { sessionCookieOptions, verifyToken } from '@/lib/chat/security';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface SessionPayload extends Record<string, unknown> {
  sub: string;
  name: string;
  email: string;
  phone: string;
  country: string;
}

function readSession(req: NextRequest): SessionPayload | null {
  return verifyToken<SessionPayload>(req.cookies.get(CHAT_CONFIG.cookies.session)?.value);
}

export async function GET(req: NextRequest) {
  const session = readSession(req);
  if (!session) {
    return NextResponse.json({ verified: false }, { status: 401 });
  }
  return NextResponse.json({
    verified: true,
    visitor: { name: session.name, country: session.country },
  });
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(CHAT_CONFIG.cookies.session, '', sessionCookieOptions(0));
  return res;
}
