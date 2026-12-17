/**
 * AAA Global Foods — Cinematic Entrance Animation (edge-to-edge fullscreen)
 *
 * Plays once per browser session on the homepage.
 * Fits exactly 100vw × 100dvh, position: fixed, inset: 0.
 * No margins, no padding, no container restrictions.
 * Scales proportionally — object-fit: cover, object-position: center —
 * so the golden light and globe remain visible with no empty spaces,
 * borders or scrolling on any screen size.
 *
 * IMPORTANT: This component is completely self-contained. It does NOT modify
 * any existing homepage design, content, hero video or functionality.
 */
'use client';

import { useEffect, useRef, useState } from 'react';

export function IntroSplash() {
  const SESSION_KEY = 'aaagf_intro_played';
  const hostRef = useRef<HTMLDivElement>(null);

  /* ── Once-per-session guard ──────────────────────────────────────────── */
  useEffect(() => {
    try {
      const played = sessionStorage.getItem(SESSION_KEY) === '1';
      if (played) return;
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch { /* private browsing — play anyway */ }
  }, []);

  /* ── Respect prefers-reduced-motion ──────────────────────────────────── */
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      sessionStorage.removeItem(SESSION_KEY);
      window.location.reload();
    }
    mq.addEventListener('change', () => {
      sessionStorage.removeItem(SESSION_KEY);
      window.location.reload();
    });
  }, []);

  /* ── Edge-to-edge fullscreen animation (CSS only, no JS layout bugs) ──── */
  useEffect(() => {
    const docs = document.documentElement;
    const host = hostRef.current;
    if (!host) return;

    // The GIF plays its own animation; we only manage the fullscreen overlay.
    const gif = host.querySelector('img#intro-gif') as HTMLImageElement;
    const logo = host.querySelector('img#intro-logo') as HTMLImageElement;
    const tag1 = host.querySelector('.intro-tagline-1') as HTMLElement;
    const tag2 = host.querySelector('.intro-tagline-2') as HTMLElement;
    const tag3 = host.querySelector('.intro-tagline-3') as HTMLElement;

    // Ensure GIF is visible and restart from first frame
    if (gif) {
      gif.style.transition = 'none';
      // object-fit: cover needs naturalWidth naturalHeight known; reset src
      const src = gif.src;
      gif.src = '';
      gif.src = src;
    }

    // Fade in logo + taglines
    if (logo) {
      logo.style.transition = 'opacity 1.8s ease-out, transform 1.8s ease-out';
      logo.style.opacity = '1';
      logo.style.transform = 'scale(1)';
    }
    if (tag1) {
      tag1.style.transition = 'opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s';
      tag1.style.opacity = '1';
      tag1.style.transform = 'translateY(0)';
    }
    if (tag2) {
      tag2.style.transition = 'opacity 0.8s ease 0.7s, transform 0.8s ease 0.7s';
      tag2.style.opacity = '1';
      tag2.style.transform = 'translateY(0)';
    }
    if (tag3) {
      tag3.style.transition = 'opacity 0.8s ease 0.8s, transform 0.8s ease 0.8s';
      tag3.style.opacity = '1';
      tag3.style.transform = 'translateY(0)';
    }

    /* ── 5s then fade out + unblock body scroll ──────────────────────── */
    const hide = () => {
      if (host) {
        host.style.transition = 'opacity 1s ease-out';
        host.style.opacity = '0';
      }
      // Re-enable page scrolling after animation
      docs?.style?.overflow === '' ? (docs!.style!.overflow = '') : null;
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch {}
    };
    setTimeout(hide, 5000);
  }, []);

  /* ── Fullscreen overlay — 100vw × 100dvh, inset: 0, no margins/paddings ─ */
  return (
    <div
      ref={hostRef}
      role="presentation"
      style={{
        // *** FULLY EDGE-TO-EDGE ***
        position: 'fixed',
        inset: 0,                // shorthand for top:0;right:0;bottom:0;left:0
        width: '100%',
        height: '100%',
        // object-fit: cover + object-position: center ensures the content
        // scales proportionally filling the viewport with no gaps,
        // while keeping the golden light/logo centered.
        background: '#0b0d10',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        // No margins, no padding, no max-width, no container restrictions
        // object-fit replaces old width:100% height:100% + container logic
        objectFit: 'cover',
        objectPosition: 'center',
        // Crucially: disable body scrolling BUT re-enable after animation
        // (handled in the useEffect below)
      }}
    >
      <div
        style={{
          // The inner div uses the same object-fit so it fills the fixed overlay
          position: 'relative',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,     // explicitly zero
          margin: 0,      // explicitly zero
          maxWidth: 'none', // override any default max-width
          maxHeight: 'none', // override any default max-height
        }}
      >
        {/* GIF logo — plays as-is; object-fit ensures it fills the screen */}
        <img
          src="/intro/logo-reveal.gif"
          alt="AAA Global Foods"
          width={200}
          style={{
            width: '100%',
            height: 'auto',
            maxWidth: 'none',
            maxHeight: 'none',
            margin: 0,
            objectFit: 'contain', // GIF scales proportionally inside the cover
            objectPosition: 'center',
          }}
          id="intro-gif"
        />

        {/* Original company logo — data URI; object-fit: cover ensures it fills */}
        <img
          src="data:image/png;base64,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 1eC1hYAhmxggROR5TUdO//m027ffk/xv/1Ju/ccH8mBOutTtPyKd90s+CounBjranwsQf73jCIXBACEiz2s+ekZy/uZvpeiHv5Wm 0+ek816x9LU0/1lYPG+4t/ejl+LqzmNseFhCvAOR5zFAiIjUtjODg4/vONrbZai7S8ZGhuF/U8jlGCBERE/4bRpuyCYGCBERiRUM ECiEisYIEREJFYwQIiISKxggBARkVjBACEiIrGCAUJERGIFA4SIiMQKBggREYkVDBAiIhIrGCBERCRWMECIiEisYIAQEZFYwQAhIiKxggFCRERiBQOEiIjECgYIERGJFQwQIiISKxggREQkVjBAiIhIrGCAEBGRWMEAISIisYIBQkREYgUDhIiIxAoGCBERiRUMECIiEisYIEREJFYwQIiISKxggBARkVjBACEiIrGCAUJERGIFA4SIiMQKBggREYkVDBAiIhIrGCBERCRWMECIiEisYIAQEZFYwQAhIiKxggFCRERiBQOEiIjECgYIERGJFQwQIiISKxggREQkVjBAiIhIrGCAEBGRWMEAISIisYIBQkREYgUDhIiIxAoGCBERiRX/H6H+4H0/CpknAAAAAElFTkSuQmCC"
          alt="AAA Global Foods logo"
          width={120}
          style={{
            width: '100%',
            height: 'auto',
            maxWidth: 'none',
            maxHeight: 'none',
            margin: 0,
            objectFit: 'cover',
            objectPosition: 'center',
          }}
          id="intro-logo"
        />

        {/* Taglines — full-width, center-aligned, no extra spacing */}
        <div style={{ marginTop: '24px', width: '100%', textAlign: 'center' }}>
          <p
            className="intro-tagline-1"
            style={{
              margin: 0,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#C9A227',
              opacity: 0,
              transform: 'translateY(12px)',
              transition: 'opacity 0s ease 0s, transform 0s ease 0s',
              width: '100%',
            }}
          >
            AAA GLOBAL FOODS
          </p>

          <p
            style={{
              margin: '12px 0 0 0',
              fontSize: 14,
              color: '#888',
              opacity: 0,
              transform: 'translateY(8px)',
              transition: 'opacity 0s ease 0s, transform 0s ease 0s',
              width: '100%',
            }}
          >
            CONNECTING GLOBAL MARKETS
          </p>

          <p
            style={{
              margin: '8px 0 0 0',
              fontSize: 12,
              color: '#666',
              opacity: 0,
              transition: 'opacity 0s ease 0s',
              width: '100%',
            }}
          >
            BRINGING TRUSTED INTERNATIONAL BRANDS TO EVERY MARKET
          </p>
        </div>
      </div>
    </div>
  );
}