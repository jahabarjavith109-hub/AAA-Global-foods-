/**
 * Brand catalogue — the finalised brand-name foodstuffs we deal in.
 * Import · Export · Distribution — no own-brand products.
 */

/** Catalogue group identifiers. */
export type CatalogueGroupId =
  | 'confectionery'
  | 'coffee'
  | 'energy-drinks'
  | 'food'
  | 'natural'
  | 'snacks';

export interface CatalogueGroup {
  id: CatalogueGroupId;
  index: string;
  name: string;
  tagline?: string;
  description: string;
  tags: string[];
}

export interface CatalogueBrand {
  id: string;             // e.g. 'kitkat'
  name: string;           // e.g. 'KitKat'
  owner: string;          // e.g. 'Nestlé'
  house: string;
  logo: string;           // e.g. '/brands/nestle-kit-kat-logo-1.svg'
  group: CatalogueGroupId;
  category: string;       // display string
  tagline: string;
  description: string;
  lines: string[];        // product slugs (products.ts)
  isFeatured: boolean;
  scale?: number;         // Visual scale factor for equal logo sizing (default 1)
}

/** Catalogue groups — kept in original order. */
export const CATALOGUE_GROUPS: CatalogueGroup[] = [
  {
    id: 'confectionery',
    index: '01',
    name: 'Chocolates & Confectionery',
    description:
      'Premium chocolate bars and confectionery — retail, impulse, and duty-free formats.',
    tags: ['chocolate', 'gifting', 'impulse'],
  },
  {
    id: 'coffee',
    index: '02',
    name: 'Coffee',
    description:
      'Premium coffee and beverage brands for retail and food service.',
    tags: ['coffee', 'beverages', 'food-service'],
  },
  {
    id: 'energy-drinks',
    index: '03',
    name: 'Energy Drinks',
    description:
      'Leading energy drink brands distributed across retail and food service channels.',
    tags: ['energy', 'caffeinated', 'retail'],
  },
  {
    id: 'food',
    index: '04',
    name: 'Food & Cooking Products',
    description:
      'Culinary products and cooking essentials for homes and food service.',
    tags: ['culinary', 'staples', 'household'],
  },
  {
    id: 'natural',
    index: '05',
    name: 'Natural Food Products',
    description:
      'Wellness and organic food products from recognized brands.',
    tags: ['wellness', 'organic', 'vinegar'],
  },
  {
    id: 'snacks',
    index: '06',
    name: 'Snacks & Chewing Gum',
    description:
      'Snack and chewing gum brands distributed across retail channels.',
    tags: ['snacks', 'chewing gum', 'retail'],
  },
];

/**
 * Finalised brands — only the six principal houses the site represents.
 * Logo scale factors are set so that when displayed in an identical fixed-size
 * container (using object-fit: contain), every logo appears the same visual size.
 * Bragg is the reference: its container is 40×40px with scale=1; every other
 * brand's scale has been adjusted proportionally so the rendered visual size
 * matches Bragg's.
 */
export const BRANDS: CatalogueBrand[] = [
  // ── 01 — Chocolates & Confectionery
  {
    id: 'kitkat',
    name: 'KitKat',
    owner: 'Nestlé',
    house: 'nestle',
    logo: '/brands/nestle-kit-kat-logo-1.svg',
    group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Have a break, have a KitKat',
    description:
      'The original chocolate-wafer bar. Distributed for retail, impulse, duty-free and food service.',
    lines: ['kitkat-original'],
    isFeatured: true,
    scale: 1.00,        // reference: Bragg at scale 1.00 → 40px box
  },
  {
    id: 'snickers',
    name: 'Snickers',
    owner: 'Mars',
    house: 'mars',
    logo: '/brands/snickers-5.svg',
    group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: "You're not you when you're hungry",
    description:
      'Nougat, caramel and roasted peanuts coated in milk chocolate. Multi-pack and single bar formats.',
    lines: ['snickers-original'],
    isFeatured: true,
    scale: 1.00,        // same visual box as Bragg (40×40px)
  },
  {
    id: 'bounty',
    name: 'Bounty',
    owner: 'Mars',
    house: 'mars',
    logo: '/brands/bounty-2.svg',
    group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'A taste of paradise',
    description:
      'Soft coconut filling in chocolate — milk and dark. Family bags and food-service formats.',
    lines: ['bounty-milk'],
    isFeatured: true,
    scale: 1.00,
  },
  {
    id: 'toblerone',
    name: 'Toblerone',
    owner: 'Mondelez',
    house: 'mondelez',
    logo: '/brands/toblerone.svg',
    group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'The 2lb triangle',
    description:
      'Swiss chocolate with honey-almond nougat. Milk and dark, retail to duty-free.',
    lines: ['toblerone-milk'],
    isFeatured: true,
    scale: 1.00,
  },
  {
    id: 'mms',
    name: "M&M's",
    owner: 'Mars',
    house: 'mars',
    logo: '/brands/m-m-s-2.svg',
    group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Melts in your mouth, not in your hands',
    description:
      'Colorful candy-coated chocolates — the world\'s leading chocolate confectionery brand.',
    lines: ['mms-standard'],
    isFeatured: true,
    scale: 1.00,
  },
  {
    id: 'ferrero',
    name: 'Ferrero',
    owner: 'Ferrero',
    house: 'ferrero',
    logo: '/brands/ferrero-rocher.svg',
    group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Goodness grows',
    description:
      'Premium chocolate and hazelnut treats — Ferrero Rocher, Tic Tac and Kinder.',
    lines: ['ferrero-rocher', 'tic-tac'],
    isFeatured: true,
    scale: 1.00,
  },
  {
    id: 'lindt',
    name: 'Lindt',
    owner: 'Lindt',
    house: 'lindt',
    logo: '/brands/lindit.svg',
    group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Lindor, since 1845',
    description:
      'Swiss chocolate truffles and bars — premium chocolate with smooth melting centers.',
    lines: ['lindt-truffle'],
    isFeatured: true,
    scale: 1.00,
  },

  // ── 02 — Coffee
  {
    id: 'nescafe',
    name: 'NESCAFÉ',
    owner: 'Nestlé',
    house: 'nestle',
    logo: '/brands/nescafe.svg',
    group: 'coffee',
    category: 'Coffee',
    tagline: 'The best part of waking up',
    description:
      'Instant coffee, ground coffee and coffee specialties — the world\'s favorite coffee brand.',
    lines: ['nescafe-classic', 'nescafe-original', 'nescafe-3in1'],
    isFeatured: true,
    scale: 1.00,
  },

  // ── 03 — Energy Drinks (empty — no brands retained for the six owners)
  // (previously lavazza, maxwell-house, moccona, oldtown, jacobs — all removed)

  // ── 04 — Food & Cooking Products
  {
    id: 'maggi',
    name: 'Maggi',
    owner: 'Nestlé',
    house: 'nestle',
    logo: '/brands/maggi-logo.svg',
    group: 'food',
    category: 'Food & Cooking Products',
    tagline: 'With a little Maggi, magic happens',
    description:
      'Instant noodles, seasoning cubes, sauces and recipe mixes for homes and food service.',
    lines: ['maggi-2min-noodles'],
    isFeatured: true,
    scale: 1.00,
  },

  // ── 05 — Natural Food Products
  {
    id: 'bragg',
    name: 'Bragg Apple Cider Vinegar',
    owner: 'Bragg Live Food Products',
    house: 'bragg',
    logo: '/brands/bragg.svg',
    group: 'natural',
    category: 'Natural Food Products',
    tagline: 'Since 1912',
    description:
      'Raw, unfiltered, certified organic apple cider vinegar with The Mother.',
    lines: ['bragg-acv'],
    isFeatured: true,
    scale: 1.00,        // reference size — all other logos match this 40×40px box
  },

  // ── 06 — Snacks & Chewing Gum (empty — no brands retained for the six owners)
  // (previously pringles, 5-gum, orbit, extra, lays — all removed per task 4)
];