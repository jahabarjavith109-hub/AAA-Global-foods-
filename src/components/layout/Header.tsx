'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Search, MessageCircle } from 'lucide-react';
import { NAV_LINKS } from '@/data/navigation';
import { COMPANY_INFO } from '@/data/company';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';

export function Header() {
  const [isMac, setIsMac] = useState(true);

  // Server renders ⌘K; correct it on non-Mac after mount (avoids hydration mismatch).
  useEffect(() => {
    setIsMac(/mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent));
  }, []);

  return (
    <>
      <div className="nav-shell">
        <nav className="nav" aria-label="Primary">
          <Link href="/" className="nav__logo" aria-label="AAA Global Foods home">
            <img src="/logo/aaagf-logo-original.svg" alt="AAA Global Foods" width="48" height="48" />
            <span className="nav__brand">
              <strong>AAA Global Foods</strong>
              <small>Importer · Distributor · SG</small>
            </span>
          </Link>

          <div className="nav__links" role="list">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav__actions">
            <button
              type="button"
              className="icon-btn nav__search"
              aria-label={isMac ? 'Search (⌘K)' : 'Search (Ctrl+K)'}
              onClick={() => window.dispatchEvent(new Event('open-search'))}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
            </button>
            <WhatsAppLink
              href={`https://wa.me/${COMPANY_INFO.contacts.whatsapp.replace(/\D/g, '')}?text=Hello%20AAA%20Global%20Foods`}
              className="btn btn--wa"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span className="wa-text">WhatsApp</span>
            </WhatsAppLink>
            <button
              type="button"
              className="icon-btn lg:hidden"
              aria-label="Open menu"
              onClick={() => window.dispatchEvent(new Event('open-mobile-sheet'))}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
