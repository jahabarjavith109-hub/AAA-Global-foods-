/**
 * Site search — powers the header command palette (⌘K).
 *
 * A single flat index is built once from the same typed data files the pages
 * render from (navigation, brands, products, services), then scored with
 * plain substring/word matching. No network, no keyword hard-coding: every
 * page, section, brand, product line and service on the site is searchable.
 */

import { NAV_LINKS } from '@/data/navigation';
import { BRANDS, CATALOGUE_GROUPS } from '@/data/brands';
import { PRODUCTS } from '@/data/products';
import { SERVICES } from '@/data/markets';

export type SearchKind = 'page' | 'section' | 'brand' | 'product' | 'service';

export interface SearchEntry {
  id: string;
  kind: SearchKind;
  title: string;
  subtitle: string;
  href: string;
  keywords: string[];
}

export const KIND_LABEL: Record<SearchKind, string> = {
  page: 'Page',
  section: 'Section',
  brand: 'Brand',
  product: 'Product',
  service: 'Service',
};

/* ── Index build ─────────────────────────────────────────────────────── */

function buildIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  // Pages + their in-page sections (About story/trade/certs, catalogue
  // categories, service blocks…)
  for (const link of NAV_LINKS) {
    entries.push({
      id: `page:${link.href}`,
      kind: 'page',
      title: link.label,
      subtitle: link.href === '/' ? 'Landing page' : link.href,
      href: link.href,
      keywords: [],
    });
    for (const child of link.children ?? []) {
      entries.push({
        id: `section:${child.href}`,
        kind: 'section',
        title: child.label,
        subtitle: link.label,
        href: child.href,
        keywords: [],
      });
    }
  }

  // Catalogue groups (they also have anchors on /our-brands).
  // NOTE: ids must not collide with the nav-child section entries above
  // (both point at /our-brands#<group>), or React duplicate keys will
  // retain stale rows in the palette.
  for (const group of CATALOGUE_GROUPS) {
    entries.push({
      id: `group:${group.id}`,
      kind: 'section',
      title: group.name,
      subtitle: 'Our Brands · Category',
      href: `/our-brands#${group.id}`,
      keywords: group.tags,
    });
  }

  // Brands → land on their category block on /our-brands
  for (const brand of BRANDS) {
    entries.push({
      id: `brand:${brand.id}`,
      kind: 'brand',
      title: brand.name,
      subtitle: `${brand.owner} · ${brand.category}`,
      href: `/our-brands#${brand.group}`,
      keywords: [brand.tagline, brand.description, brand.house, brand.category],
    });
  }

  // Product lines → their family block on /our-brands
  for (const product of PRODUCTS) {
    if (!product.isActive) continue;
    entries.push({
      id: `product:${product.slug}`,
      kind: 'product',
      title: product.name,
      subtitle: product.category,
      href: `/our-brands#${product.familyId}`,
      keywords: [
        product.shortDescription,
        product.description,
        product.brandId,
        product.packSizes.join(' '),
      ],
    });
  }

  // Services → anchor on /our-services
  for (const service of SERVICES) {
    entries.push({
      id: `service:${service.id}`,
      kind: 'service',
      title: service.name,
      subtitle: service.shortDescription,
      href: `/our-services#${service.id}`,
      keywords: [service.description, service.features.join(' ')],
    });
  }

  return entries;
}

let cachedIndex: SearchEntry[] | null = null;

export function getSearchIndex(): SearchEntry[] {
  if (!cachedIndex) cachedIndex = buildIndex();
  return cachedIndex;
}

/* ── Query ───────────────────────────────────────────────────────────── */

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .normalize('NFKD')
    .split(/[\s,./-]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

/** Score one entry against every query token (AND semantics). 0 = no match. */
function scoreEntry(entry: SearchEntry, tokens: string[], full: string): number {
  const title = entry.title.toLowerCase();
  const sub = entry.subtitle.toLowerCase();
  const keys = entry.keywords.join(' ').toLowerCase();
  const href = entry.href.toLowerCase();

  let total = 0;
  for (const token of tokens) {
    let s = 0;
    if (title === token) s = 100;
    else if (title.startsWith(token)) s = 80;
    else if (title.includes(` ${token}`)) s = 60; // word-boundary hit
    else if (title.includes(token)) s = 40;
    else if (sub.includes(token)) s = 20;
    else if (keys.includes(token)) s = 10;
    else if (href.includes(token)) s = 8;
    else return 0; // every token must match somewhere
    total += s;
  }

  // Whole-phrase title match is the strongest signal.
  if (full && title.includes(full)) total += 30;
  return total;
}

/**
 * Rank the index for a query. Empty query returns the default
 * "quick links" set (main pages) so the palette is never blank.
 */
export function searchSite(query: string, limit = 12): SearchEntry[] {
  const index = getSearchIndex();
  const full = query.trim().toLowerCase();
  const tokens = tokenize(query);

  if (tokens.length === 0) {
    return index.filter((e) => e.kind === 'page').slice(0, limit);
  }

  const kindRank: Record<SearchKind, number> = {
    page: 5,
    brand: 4,
    service: 3,
    product: 2,
    section: 1,
  };

  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of index) {
    const score = scoreEntry(entry, tokens, full);
    if (score > 0) scored.push({ entry, score });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    // Tie-break: shorter titles first, then stable kind priority.
    if (a.entry.title.length !== b.entry.title.length)
      return a.entry.title.length - b.entry.title.length;
    return kindRank[b.entry.kind] - kindRank[a.entry.kind];
  });

  return scored.slice(0, limit).map((s) => s.entry);
}

/** Highlight the matched tokens inside a title for display. */
export function highlightParts(
  title: string,
  query: string
): { text: string; hit: boolean }[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [{ text: title, hit: false }];

  const pattern = new RegExp(
    `(${tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'gi'
  );

  const parts: { text: string; hit: boolean }[] = [];
  let last = 0;
  for (const match of title.matchAll(pattern)) {
    const idx = match.index ?? 0;
    if (idx > last) parts.push({ text: title.slice(last, idx), hit: false });
    parts.push({ text: match[0], hit: true });
    last = idx + match[0].length;
  }
  if (last < title.length) parts.push({ text: title.slice(last), hit: false });
  return parts;
}
