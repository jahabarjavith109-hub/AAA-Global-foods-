'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WhatsAppLink, openAiChat } from '@/components/ui/WhatsAppLink';
import { useVerifiedSession } from '@/lib/chat/useVerifiedSession';

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const verified = useVerifiedSession();

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let lastScrollY = 0;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  const whatsappUrl =
    'https://wa.me/6589103786?text=Hello%20AAA%20Global%20Foods%2C%20I%20would%20like%20to%20enquire%20about%20your%20products%20and%20services.';

  return (
    <div className="fixed bottom-6 right-6 z-[199] lg:hidden">
      {/* Expanded chat preview */}
      {open && (
        <div
          className={cn(
            'absolute bottom-16 right-0 w-[300px] max-w-[calc(100vw-2rem)]',
            'bg-surface border border-line rounded-lg shadow-lg overflow-hidden animate-fade-in'
          )}
          role="dialog"
          aria-label="WhatsApp chat preview"
        >
          <div className="flex items-center justify-between p-3 bg-dark text-paper">
            <span className="font-medium text-sm">Chat on WhatsApp</span>
            <button
              type="button"
              className="p-1 text-graphite-light hover:text-paper transition-colors rounded"
              onClick={() => setOpen(false)}
              aria-label="Close chat preview"
            >
              <X className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
          </div>
          <div className="p-4 space-y-3">
            <p className="text-sm text-ink">
              Start a conversation with our team. We typically respond within a few hours during business hours.
            </p>
            <WhatsAppLink
              href={whatsappUrl}
              className="block w-full text-center px-4 py-2.5 text-sm font-medium text-white bg-crimson hover:bg-crimson-hover rounded-md transition-colors"
            >
              Open in WhatsApp
            </WhatsAppLink>
            <p className="text-xs text-graphite-light text-center">
              Mon–Fri 9am–6pm, Sat 9am–1pm (SGT)
            </p>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        type="button"
        className={cn(
          'relative inline-flex items-center justify-center w-14 h-14 rounded-full',
          'bg-crimson text-white shadow-lg',
          'hover:bg-crimson-hover hover:shadow-xl',
          'transition-all duration-300 ease-out',
          'focus-visible:outline-focus focus-visible:outline-2',
          open && 'rotate-45 bg-crimson-hover'
        )}
        onClick={() => {
          // Unverified visitors cannot access WhatsApp — open the AI chat gate instead.
          if (!verified) {
            openAiChat();
            return;
          }
          setOpen(!open);
        }}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-controls="whatsapp-preview"
      >
        <MessageCircle
          className={cn(
            'w-7 h-7 transition-transform duration-300',
            open && 'rotate-[-45deg]'
          )}
          aria-hidden="true"
        />
        {/* Pulse indicator */}
        <span
          className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-crimson-light rounded-full animate-ping opacity-75"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}