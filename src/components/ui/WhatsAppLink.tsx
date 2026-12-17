'use client';

/**
 * WhatsAppLink — a wa.me anchor that is gated behind chat OTP verification.
 *
 * Verified visitors open WhatsApp normally. Unverified visitors cannot
 * access WhatsApp: the click is intercepted and the AI chat widget opens
 * instead, where they must verify by email OTP first.
 */
import React, { useCallback } from 'react';
import { useVerifiedSession } from '@/lib/chat/useVerifiedSession';

interface WhatsAppLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  /** Full wa.me URL (including ?text= query if desired). */
  href: string;
  children: React.ReactNode;
}

/** Ask the AI chat widget to open (it listens for this event). */
export function openAiChat(): void {
  window.dispatchEvent(new CustomEvent('open-ai-chat'));
}

export function WhatsAppLink({ href, children, onClick, ...rest }: WhatsAppLinkProps) {
  const verified = useVerifiedSession();

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (e.defaultPrevented) return;
      if (!verified) {
        // Not verified yet — block WhatsApp and open the AI chat gate instead.
        e.preventDefault();
        openAiChat();
        // Log for debugging (remove in production)
        // console.log('[WhatsAppLink] unverified user — AI chat opened instead of WhatsApp');
      }
    },
    [verified, onClick]
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
}
