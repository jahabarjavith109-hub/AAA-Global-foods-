/**
 * useVerifiedSession — returns true once the server confirms a verified
 * chat session (signed OTP cookie). Result is cached at module level so
 * every WhatsApp touchpoint shares one request per page load.
 *
 * On first mount it also checks sessionStorage for a previously verified
 * flag so that a user who verified in an earlier page load does not have
 * the gate apply again during the same browser session.
 */
'use client';

import { useEffect, useState } from 'react';

/** null = not checked yet, true/false = server answer. */
let cached: boolean | null = null;
let inflight: Promise<boolean> | null = null;

/** Per‑session persistence so the gate doesn’t re‑apply after the first
 * verification in this browser session. */
const PERSIST_KEY = 'aaagf_verified_session';

function fetchVerified(): Promise<boolean> {
  if (cached !== null) return Promise.resolve(cached);
  if (!inflight) {
    inflight = fetch('/api/chat/session/status', { cache: 'no-store' })
      .then((res) => {
        // Handle 401 (unverified) gracefully — don't throw, just return false
        if (res.status === 401) return res.json().then(() => false);
        return res.ok ? res.json() : Promise.reject(res);
      })
      .then((data) => {
        if (typeof data === 'boolean') cached = data;
        return data;
      })
      .catch(() => {
        cached = false;
        return false;
      });
  }
  return inflight;
}

export function useVerifiedSession(): boolean {
  // 1️⃣ Check persisted session flag first (same‑session lift)
  const persisted = sessionStorage.getItem(PERSIST_KEY) === '1';

  // 2️⃣ Initialise state: if we have a persisted “verified” flag use it,
  // otherwise fall back to the server answer (which may be async).
  const [verified, setVerified] = useState<boolean>(persisted || false);

  useEffect(() => {
    // If the user already persisted “verified”, we’re done – no fetch needed.
    if (persisted) return;

    let cancelled = false;
    fetchVerified().then((value) => {
      if (!cancelled) {
        setVerified(value);
        // Persist the result so subsequent page loads in this session are
        // gated correctly without another network round‑trip.
        try { sessionStorage.setItem(PERSIST_KEY, value ? '1' : ''); } catch {}
      }
    });
    return () => {
      cancelled = true;
    };
  }, [persisted]);

  return verified;
}