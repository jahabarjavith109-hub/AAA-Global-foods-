'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { X, ChevronDown, Phone, Mail, MessageCircle, MapPin, Globe, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS } from '@/data/navigation';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';

export function MobileSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Listen for custom event to open sheet
  useEffect(() => {
    const handleOpenSheet = () => setIsOpen(true);
    window.addEventListener('open-mobile-sheet', handleOpenSheet);
    return () => window.removeEventListener('open-mobile-sheet', handleOpenSheet);
  }, []);

  // Trap focus
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }

      if (e.key === 'Tab') {
        const focusableElements = sheetRef.current?.querySelectorAll<
          HTMLElement
        >(
          'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );

        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    // Focus first focusable element
    setTimeout(() => {
      const firstFocusable = sheetRef.current?.querySelector<HTMLElement>(
        'a[href], button, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 100);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClose = () => setIsOpen(false);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="sheet-backdrop open"
        onClick={handleClose}
        aria-hidden="true"
      />
      <aside
        ref={sheetRef}
        id="mobile-sheet"
        className="sheet open"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Sheet header */}
        <div className="flex items-center justify-between p-4 border-b border-line">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={handleClose}
            aria-label="AAA Global Foods — Home"
          >
            <img
              src="/logo/aaagf-logo-original.svg"
              alt=""
              width="32"
              height="40"
              className="w-8 h-10 object-contain"
              aria-hidden="true"
            />
            <span className="font-display font-semibold text-ink text-lg leading-tight tracking-tight">
              AAA Global Foods
            </span>
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center p-2 text-ink rounded-md hover:bg-surface transition-colors"
            onClick={() => {
              handleClose();
              window.dispatchEvent(new Event('open-search'));
            }}
            aria-label="Search"
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center p-2 text-ink rounded-md hover:bg-surface transition-colors"
            onClick={handleClose}
            aria-label="Close menu"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Utility info */}
        <div className="px-4 py-4 space-y-3 border-b border-line bg-dark/5">
          <div className="flex items-center gap-2 text-xs text-graphite-light font-mono">
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Singapore HQ · 10 Ubi Crescent, #06-51 Lobby C · 408564</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-graphite-light font-mono">
            <span>UEN 200309786E</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <a
              href="tel:+6589103786"
              className="flex items-center gap-2 text-ink hover:text-crimson transition-colors"
            >
              <Phone className="w-4.5 h-4.5" aria-hidden="true" />
              <span>+65 8910 3786</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <a
              href="mailto:info@aaagf.sg"
              className="flex items-center gap-2 text-ink hover:text-crimson transition-colors"
            >
              <Mail className="w-4.5 h-4.5" aria-hidden="true" />
              <span>info@aaagf.sg</span>
            </a>
          </div>
          <WhatsAppLink
            href="https://wa.me/6589103786?text=Hello%20AAA%20Global%20Foods%2C%20I%20would%20like%20to%20enquire%20about%20your%20products%20and%20services."
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-medium text-white bg-crimson hover:bg-crimson-hover rounded-md transition-colors"
            onClick={handleClose}
          >
            <MessageCircle className="w-4.5 h-4.5" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </WhatsAppLink>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto" aria-label="Main navigation">
          <ul className="space-y-1" role="list">
            {NAV_LINKS.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isOpen = dropdownOpen === item.href;

              return (
                <li key={item.href}>
                  {hasChildren ? (
                    <button
                      type="button"
                      className={cn(
                        'w-full flex items-center justify-between px-3 py-3 text-base font-medium text-ink-soft',
                        'hover:text-crimson transition-colors',
                        'rounded-md',
                        'text-left',
                        isOpen && 'text-crimson bg-surface'
                      )}
                      onClick={() => setDropdownOpen(isOpen ? null : item.href)}
                      aria-expanded={isOpen}
                      aria-controls={`dropdown-${item.href}`}
                    >
                      <span className="font-mono">{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'w-4.5 h-4.5 flex-shrink-0 transition-transform',
                          isOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'block px-3 py-3 text-base font-medium text-ink-soft',
                        'hover:text-crimson hover:bg-surface transition-colors',
                        'rounded-md'
                      )}
                      onClick={handleClose}
                    >
                      {item.label}
                    </Link>
                  )}

                  {hasChildren && (
                    <div
                      id={`dropdown-${item.href}`}
                      className={cn(
                        'overflow-hidden transition-all duration-200 ease-out',
                        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      )}
                      aria-hidden={!isOpen}
                    >
                      <ul className="pl-4 space-y-1 pt-1 pb-2" role="list">
                        {item.children!.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block px-3 py-2.5 text-sm text-ink-soft hover:text-crimson hover:bg-surface/50 transition-colors rounded-md"
                              onClick={handleClose}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Sheet footer */}
        <div className="px-4 py-4 border-t border-line bg-dark/5">
          <p className="text-xs text-graphite-light text-center">
            AAA Global Foods Pte. Ltd. · UEN 200309786E
          </p>
        </div>
      </aside>
    </>
  );
}