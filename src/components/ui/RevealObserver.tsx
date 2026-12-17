'use client';

import { useEffect } from 'react';

/**
 * Reveals `.reveal` elements as they enter the viewport.
 *
 * Notes:
 * - threshold is 0 (not 0.1) so very tall reveal wrappers still trigger.
 * - a MutationObserver picks up `.reveal` elements added after mount
 *   (filtered grids, showrooms, etc.).
 */
export function RevealObserver() {
  useEffect(() => {
    document.documentElement.classList.add('js-enabled');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        observer.observe(el);
      });
    };

    observeAll();

    // Fail-safe: if the observer never fires (headless capture, odd embeds),
    // reveal everything after a short delay so content is never stuck hidden.
    const failSafe = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) =>
        el.classList.add('visible')
      );
    }, 1500);

    // Catch reveal elements added later (client-rendered grids, showrooms…).
    const mutation = new MutationObserver(() => observeAll());
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
      clearTimeout(failSafe);
      document.documentElement.classList.remove('js-enabled');
    };
  }, []);

  return null;
}
