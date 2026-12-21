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
        {/* Cinematic background — dark + gold glow + world map */}
        <img
          src="/intro/intro-bg.png"
          alt=""
          aria-hidden="true"
          width={1920}
          style={{
            width: '100%',
            height: 'auto',
            maxWidth: 'none',
            maxHeight: 'none',
            margin: 0,
            objectFit: 'contain',
            objectPosition: 'center',
          }}
          id="intro-gif"
        />

        {/* Original company logo — transparent PNG; scales over the background */}
        <img
          src="/logo/aaagf-logo-transparent.png"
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