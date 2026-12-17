import type { NewsItem } from '@/types/content';

/**
 * News & Insights — verified items only.
 */

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'gulfood-2025',
    title: 'AAA Global Foods at Gulfood 2025 — Dubai World Trade Centre',
    slug: 'gulfood-2025',
    excerpt:
      'Founder & CEO H.M.Noor represented AAA Global Foods at Gulfood 2025, the world\'s largest annual food and beverage trade exhibition. Distributed portfolio: Nestlé, Mars, Mondelez, PepsiCo, Bragg.',
    content: `
      <p>AAA Global Foods Pte. Ltd. participated in <strong>Gulfood 2025</strong> at the Dubai World Trade Centre, represented by Founder &amp; CEO H.M.Noor.</p>

      <h3>Highlights</h3>
      <ul>
        <li>Distributed brand portfolio: <strong>Nestlé, Mars, Mondelez, PepsiCo, Bragg</strong></li>
        <li>Met with prospective distributors from <strong>GCC, MENA, Central Asia, and Europe</strong></li>
        <li>Exploring new distribution and agency partnerships for Southeast Asia and the Middle East</li>
      </ul>

      <h3>About Gulfood</h3>
      <p>Gulfood is the world\'s largest annual food and beverage trade exhibition, attracting 5,000+ exhibitors and 100,000+ visitors from 190+ countries. A premier platform for global food trade and networking.</p>

      <p><strong>Next edition:</strong> Gulfood 2026 — February 2026, Dubai World Trade Centre.</p>
    `,
    publishDate: '2025-02-15',
    category: 'trade-show',
    tags: ['Gulfood', 'Dubai', 'Trade Show', 'Export', 'Distribution'],
    isPublished: true,
  },
  {
    id: 'coffee-lane',
    title: 'Brazil → Singapore Coffee Trade — NESCAFÉ Matinal & Tradição',
    slug: 'brazil-singapore-coffee-lane',
    excerpt:
      'Verified trade lane data — Brazil (Santos, Rio Grande, Navegantes, Itapoá) to Singapore. 20+ shipments recorded 2022–2025, ~$1.77M trade value, ~27,000 kg per shipment.',
    content: `
      <p>AAA Global Foods is the Singapore-side importer for bulk <strong>NESCAFÉ instant coffee</strong> (Matinal and Tradição) from Brazilian suppliers Bertolucci &amp; Cia Ltda and Dorte Distribuidora.</p>

      <h3>Trade Data (2022–2025)</h3>
      <ul>
        <li>20+ shipments recorded between 2022 and 2025</li>
        <li>~$1.77M cumulative trade value</li>
        <li>~27,000 kg per shipment (2023)</li>
        <li>Ports: Santos, Rio Grande, Navegantes, Itapoá → Singapore</li>
      </ul>

      <h3>HS Code &amp; Compliance</h3>
      <p>Classified under HS 210111 (coffee, roasted or decaffeinated). Full SFA declarations, phytosanitary documentation, and certificates of analysis accompany every shipment.</p>
    `,
    publishDate: '2024-08-20',
    category: 'insight',
    tags: ['Coffee', 'Import', 'NESCAFÉ', 'Brazil', 'Trade Lane'],
    isPublished: true,
  },
  {
    id: 'singapore-hub-expansion',
    title: 'Singapore Hub Expansion — Ubi Techpark Facility Upgrade',
    slug: 'singapore-hub-expansion',
    excerpt:
      'Our Ubi Techpark warehouse expanded capacity by +40% to support growing import and distribution across Singapore and regional markets.',
    content: `
      <p>AAA Global Foods has completed an expansion of its Singapore headquarters facility at <strong>10 Ubi Crescent, #06-51 Lobby C, Ubi Techpark</strong>.</p>

      <h3>New Capabilities</h3>
      <ul>
        <li><strong>+40% warehousing capacity</strong> — additional pallet positions</li>
        <li><strong>Ambient and chilled</strong> storage zones</li>
        <li><strong>Cross-docking</strong> for faster turnaround</li>
        <li><strong>Quality area</strong> — incoming, in-process and outgoing inspection</li>
      </ul>

      <p>The expanded facility supports distribution of <strong>distributed brands</strong> (Nestlé, Mars, Mondelez, PepsiCo, Bragg) across Singapore and export markets.</p>
    `,
    publishDate: '2024-03-22',
    category: 'announcement',
    tags: ['Singapore', 'Warehousing', 'Expansion', 'Ubi Techpark', 'Distribution'],
    isPublished: true,
  },
  // Placeholders for client to populate
  {
    id: 'placeholder-1',
    title: 'New Distribution Partnership — [Market/Brand]',
    slug: 'new-distribution-partnership',
    excerpt:
      'Announcing a new distribution agreement for [brand] in [market]. Details to be confirmed.',
    content: '<p>Content to be provided by AAA Global Foods team.</p>',
    publishDate: '2024-01-15',
    category: 'press',
    tags: ['Distribution', 'Partnership'],
    isPublished: false,
  },
];

export function getNewsById(id: string): NewsItem | undefined {
  return NEWS_ITEMS.find((n) => n.id === id);
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return NEWS_ITEMS.find((n) => n.slug === slug);
}

export function getPublishedNews(): NewsItem[] {
  return NEWS_ITEMS.filter((n) => n.isPublished).sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );
}

export function getNewsByCategory(category: NewsItem['category']): NewsItem[] {
  return getPublishedNews().filter((n) => n.category === category);
}

export function getLatestNews(limit = 3): NewsItem[] {
  return getPublishedNews().slice(0, limit);
}
