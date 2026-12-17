'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, FileText, Layers, Package, Truck, Store, CornerDownLeft, SearchX, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { searchSite, highlightParts, KIND_LABEL, type SearchEntry, type SearchKind } from '@/lib/search';

const KIND_ICON: Record<SearchKind, LucideIcon> = {
  page: FileText,
  section: Layers,
  brand: Store,
  product: Package,
  service: Truck,
};

/**
 * Command-palette search (⌘K / Ctrl+K). Mounted once in the root layout
 * (NOT inside the sticky header — .nav-shell's backdrop-filter would trap
 * position:fixed children). Opened by the header button via the
 * `open-search` window event, mirroring the mobile sheet pattern.
 */
export function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => searchSite(query), [query]);
  const trimmed = query.trim();

  /* ── Open / close wiring ─────────────────────────────────────────── */
  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener('open-search', handleOpen);
    return () => window.removeEventListener('open-search', handleOpen);
  }, []);

  // Global ⌘K / Ctrl+K toggle
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /* ── While open: escape, focus trap, scroll lock, focus input ─────── */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button, input, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setQuery('');
    setActive(0);
    const t = setTimeout(() => inputRef.current?.focus(), 30);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
    };
  }, [open]);

  /* ── Keep the highlighted row in view ────────────────────────────── */
  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    const row = list?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    row?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  /* ── Navigation ──────────────────────────────────────────────────── */
  const go = useCallback(
    (entry: SearchEntry) => {
      setOpen(false);
      setQuery('');
      const [path, hash] = entry.href.split('#');
      const current = window.location.pathname;
      const target = path || current;

      router.push(entry.href);

      // Hash links on the page you're already on won't re-scroll natively.
      if (hash && target === current) {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    },
    [router]
  );

  /* ── Keyboard within the palette ─────────────────────────────────── */
  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const entry = results[active];
      if (entry) go(entry);
    }
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[299] bg-[rgb(10_26_43_/_0.5)] backdrop-blur-[2px]"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Palette */}
      <div className="fixed inset-0 z-[300] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh] pointer-events-none">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Search AAA Global Foods"
          className="pointer-events-auto w-full max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-[0_28px_60px_-30px_rgb(10_26_43_/_0.55)] animate-[aa-chat-in_0.22s_cubic-bezier(0.16,1,0.3,1)]"
        >
          {/* Input row */}
          <div className="flex items-center gap-3 border-b border-line px-4">
            <Search className="w-4 h-4 shrink-0 text-graphite-light" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKeyDown}
              placeholder="Search brands, products, services…"
              className="flex-1 bg-transparent py-4 text-sm text-ink placeholder:text-graphite-light outline-none"
              role="combobox"
              aria-expanded="true"
              aria-controls="site-search-list"
              aria-autocomplete="list"
              aria-activedescendant={results[active] ? `search-opt-${active}` : undefined}
              aria-label="Search the site"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[0.6875rem] text-graphite-light hover:border-crimson hover:text-crimson transition-colors"
              aria-label="Close search"
            >
              esc
            </button>
          </div>

          {/* Results */}
          {results.length > 0 ? (
            <ul
              ref={listRef}
              id="site-search-list"
              role="listbox"
              aria-label="Search results"
              className="max-h-[52vh] overflow-y-auto py-2"
            >
              {trimmed === '' && (
                <li className="px-4 pt-1 pb-2 font-mono text-[0.6875rem] uppercase tracking-wider text-graphite-light">
                  Quick links
                </li>
              )}
              {results.map((entry, i) => {
                const Icon = KIND_ICON[entry.kind];
                const isActive = i === active;
                return (
                  <li
                    key={entry.id}
                    id={`search-opt-${i}`}
                    data-idx={i}
                    role="option"
                    aria-selected={isActive}
                    onMouseMove={() => setActive(i)}
                    onClick={() => go(entry)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 cursor-pointer border-l-2 transition-colors',
                      isActive
                        ? 'border-crimson bg-surface-hover'
                        : 'border-transparent hover:bg-surface-hover'
                    )}
                  >
                    <span
                      className={cn(
                        'flex w-8 h-8 shrink-0 items-center justify-center rounded-md border',
                        isActive ? 'border-crimson text-crimson' : 'border-line text-graphite'
                      )}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink">
                        {highlightParts(entry.title, trimmed).map((part, k) => (
                          <mark
                            key={k}
                            className={cn(
                              'bg-transparent',
                              part.hit ? 'text-crimson font-semibold' : 'text-ink'
                            )}
                          >
                            {part.text}
                          </mark>
                        ))}
                      </span>
                      <span className="block truncate text-xs text-graphite-light">
                        {entry.subtitle}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[0.625rem] uppercase tracking-wider text-graphite-light">
                      {KIND_LABEL[entry.kind]}
                    </span>
                    {isActive && (
                      <CornerDownLeft className="w-3.5 h-3.5 shrink-0 text-crimson" aria-hidden="true" />
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-10 text-center">
              <SearchX className="w-6 h-6 mx-auto text-graphite-light" aria-hidden="true" />
              <p className="mt-3 text-sm text-ink">
                No results for <span className="font-semibold">“{trimmed}”</span>
              </p>
              <p className="mt-1 text-xs text-graphite-light">
                Try a brand (KitKat, Bragg), a category (coffee), or a service.
              </p>
            </div>
          )}

          {/* Footer hints */}
          <div className="flex items-center gap-4 border-t border-line bg-paper-dark px-4 py-2 font-mono text-[0.6875rem] text-graphite-light">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
            <span>esc close</span>
            <span className="ml-auto">AAA Global Foods</span>
          </div>
        </div>
      </div>
    </>
  );
}
