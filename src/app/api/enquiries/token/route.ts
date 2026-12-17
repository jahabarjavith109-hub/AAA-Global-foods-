import { NextResponse } from 'next/server';

import { issueFormToken } from '@/lib/security/token';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Issues a signed form-timing token to the contact form.
 * The token proves the page was loaded through JavaScript and enforces a
 * minimum human fill time on submit.
 */
export async function GET() {
  const { token, issuedAt, minWaitMs } = issueFormToken();

  return NextResponse.json(
    { token, issuedAt, minWaitMs },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        Pragma: 'no-cache',
      },
    }
  );
}
