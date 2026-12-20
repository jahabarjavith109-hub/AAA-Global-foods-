/**
 * Brand catalogue — the finalised brand-name foodstuffs we deal in.
 * Import · Export · Distribution — no own-brand products.
 */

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
  id: string;             // 'kitkat'
  name: string;           // 'KitKat'
  owner: string;          // 'Nestlé'
  house: string;
  logo: string;           // '/brands/nestle-kitkat.png'
  group: CatalogueGroupId;
  category: string;       // display string
  tagline: string;
  description: string;
  lines: string[];        // product slugs (products.ts)
  isFeatured: boolean;
}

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
];

export const BRANDS: CatalogueBrand[] = [
  // ── 01 — Chocolates & Confectionery
  {
    id: 'kitkat', name: 'KitKat', owner: 'Nestlé', house: 'nestle',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/kitkat/svg', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Have a break, have a KitKat',
    description:
      'The original chocolate-wafer bar. Distributed for retail, impulse, duty-free and food service.',
    lines: ['kitkat-original'],
    isFeatured: true,
  },
  {
    id: 'snickers', name: 'Snickers', owner: 'Mars', house: 'mars',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/snickers/svg', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: "You're not you when you're hungry",
    description:
      'Nougat, caramel and roasted peanuts coated in milk chocolate. Multi-pack and single bar formats.',
    lines: ['snickers-original'],
    isFeatured: true,
  },
  {
    id: 'bounty', name: 'Bounty', owner: 'Mars', house: 'mars',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/bounty/svg', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'A taste of paradise',
    description:
      'Soft coconut filling in chocolate — milk and dark. Family bags and food-service formats.',
    lines: ['bounty-milk'],
    isFeatured: true,
  },
  {
    id: 'toblerone', name: 'Toblerone', owner: 'Mondelez', house: 'mondelez',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/toblerone/svg', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'The 2lb triangle',
    description:
      'Swiss chocolate with honey-almond nougat. Milk and dark, retail to duty-free.',
    lines: ['toblerone-milk'],
    isFeatured: true,
  },
  {
    id: 'mms', name: 'M&M\'s', owner: 'Mars', house: 'mars',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/mms/svg', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Melts in your mouth, not in your hands',
    description:
      'Colorful candy-coated chocolates — the world\'s leading chocolate confectionery brand.',
    lines: ['mms-standard'],
    isFeatured: true,
  },
  {
    id: 'ferrero', name: 'Ferrero', owner: 'Ferrero', house: 'ferrero',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/ferrero/svg', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Goodness grows',
    description:
      'Premium chocolate and hazelnut treats — Ferrero Rocher, Tic Tac and Kinder.',
    lines: ['ferrero-rocher', 'tic-tac'],
    isFeatured: true,
  },
  {
    id: 'lindt', name: 'Lindt', owner: 'Lindt', house: 'lindt',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/lindt/svg', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Lindor, since 1845',
    description:
      'Swiss chocolate truffles and bars — premium chocolate with smooth melting centers.',
    lines: ['lindt-truffle'],
    isFeatured: true,
  },
  {
    id: 'nestle-confectionery', name: 'Nestlé', owner: 'Nestlé', house: 'nestle',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/nestle/svg', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Good food, good life',
    description:
      'Broad confectionery portfolio including chocolate, sweets and coffee-related products.',
    lines: ['kitkat-original'],
    isFeatured: true,
  },

  // ── 02 — Coffee
  {
    id: 'lavazza', name: 'Lavazza', owner: 'Lavazza', house: 'lavazza',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/lavazza/svg', group: 'coffee',
    category: 'Coffee',
    tagline: 'The art of coffee',
    description:
      'Premium Italian coffee beans and ground coffee for retail and food service.',
    lines: ['lavazza-ground', 'lavazza-beans'],
    isFeatured: true,
  },
  {
    id: 'maxwell-house', name: 'Maxwell House', owner: 'Kraft', house: 'kraft',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/maxwell-house/svg', group: 'coffee',
    category: 'Coffee',
    tagline: 'Good to the last drop',
    description:
      'Classic American coffee brand — ground coffee and instant coffee.',
    lines: ['maxwell-house-ground', 'maxwell-house-instant'],
    isFeatured: true,
  },
  {
    id: 'moccona', name: 'Moccona', owner: 'Moccona', house: 'moccona',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/moccona/svg', group: 'coffee',
    category: 'Coffee',
    tagline: 'The art of fine coffee',
    description:
      'Premium roasted coffee beans and ground coffee for connoisseurs.',
    lines: ['moccona-beans', 'moccona-ground'],
    isFeatured: true,
  },
  {
    id: 'oldtown', name: 'OldTown Coffee', owner: 'Fraser & Neave', house: 'oldtown',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/oldtown/svg', group: 'coffee',
    category: 'Coffee',
    tagline: 'Old Town White Coffee',
    description:
      'Local favorite coffee mix — 3-in-1 coffee, tea and creamer for Southeast Asia.',
    lines: ['oldtown-3in1'],
    isFeatured: true,
  },
  {
    id: 'jacobs', name: 'Jacobs', owner: 'Jacobs', house: 'jacobs',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/jacobs/svg', group: 'coffee',
    category: 'Coffee',
    tagline: 'Jacobs coffee pleasure',
    description:
      'German coffee brand — ground coffee, instant coffee and coffee specialties.',
    lines: ['jacobs-ground', 'jacobs-instant'],
    isFeatured: true,
  },
  {
    id: 'nescafe', name: 'NESCAFÉ', owner: 'Nestlé', house: 'nestle',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/nescafe/svg', group: 'coffee',
    category: 'Coffee',
    tagline: 'The best part of waking up',
    description:
      'Instant coffee, ground coffee and coffee specialties — the world\'s favorite coffee brand.',
    lines: ['nescafe-classic', 'nescafe-original', 'nescafe-3in1'],
    isFeatured: true,
  },

  // ── 03 — Energy Drinks
  {
    id: 'red-bull', name: 'Red Bull', owner: 'Red Bull', house: 'redbull',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/redbull/svg', group: 'energy-drinks',
    category: 'Energy Drinks',
    tagline: 'Red Bull gives you wings',
    description:
      'The original energy drink — available in regular, sugar-free and tropical variants.',
    lines: ['red-bull-standard', 'red-bull-sugarfree'],
    isFeatured: true,
  },
  {
    id: 'monster', name: 'Monster', owner: 'Monster', house: 'monster',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/monster/svg', group: 'energy-drinks',
    category: 'Energy Drinks',
    tagline: 'Unleash the beast',
    description:
      'Wide range of energy drinks, juices and hybrid beverages in large formats.',
    lines: ['monster-standard', 'monster-ultra'],
    isFeatured: true,
  },

  // ── 04 — Food & Cooking Products
  {
    id: 'maggi', name: 'Maggi', owner: 'Nestlé', house: 'nestle',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/maggi/svg', group: 'food',
    category: 'Food & Cooking Products',
    tagline: 'With a little Maggi, magic happens',
    description:
      'Instant noodles, seasoning cubes, sauces and recipe mixes for homes and food service.',
    lines: ['maggi-2min-noodles'],
    isFeatured: true,
  },
  {
    id: 'bragg', name: 'Bragg Apple Cider Vinegar', owner: 'Bragg Live Food Products', house: 'bragg',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/bragg/svg', group: 'natural',
    category: 'Natural Food Products',
    tagline: 'Since 1912',
    description:
      'Raw, unfiltered, certified organic apple cider vinegar with The Mother.',
    lines: ['bragg-acv'],
    isFeatured: true,
  },

  // ── Remaining brands from original portfolio
  {
    id: 'pringles', name: 'Pringles', owner: 'Mars', house: 'mars',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/pringles/svg', group: 'snacks',
    category: 'Snacks & Chewing Gum',
    tagline: 'Once you pop, you can\'t stop',
    description:
      'Stackable potato crisps in cans. Every chip consistent, every tube recyclable.',
    lines: ['pringles-original'],
    isFeatured: true,
  },
  {
    id: '5-gum', name: '5 Gum', owner: 'Mars', house: 'mars',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/5-gum/svg', group: 'snacks',
    category: 'Snacks & Chewing Gum',
    tagline: 'Bold, long-lasting flavour',
    description:
      'Sugar-free gum in slim sleeves — peppermint and the wider 5 flavour range.',
    lines: ['5-gum-peppermint'],
    isFeatured: false,
  },
  {
    id: 'orbit', name: 'Orbit', owner: 'Mars', house: 'mars',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/orbit/svg', group: 'snacks',
    category: 'Snacks & Chewing Gum',
    tagline: 'Fresh breath, always',
    description:
      'Sugar-free gum for fresh breath — bottles and sleeves, in multiple flavours.',
    lines: ['orbit-spearmint'],
    isFeatured: true,
  },
  {
    id: 'extra', name: 'Extra', owner: 'Mars', house: 'mars',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/extra/svg', group: 'snacks',
    category: 'Snacks & Chewing Gum',
    tagline: 'Longer lasting flavour',
    description:
      'Sugar-free gum with long-lasting flavour — dental-professional recommended.',
    lines: ['extra-peppermint'],
    isFeatured: true,
  },
];

export function getBrandById(id: string): CatalogueBrand | undefined {
  return BRANDS.find((b) => b.id === id);
}

export function getBrandsByGroup(group: CatalogueGroupId): CatalogueBrand[] {
  return BRANDS.filter((b) => b.group === group);
}

export function getFeaturedBrands(): CatalogueBrand[] {
  return BRANDS.filter((b) => b.isFeatured);
}

export function getGroupById(id: string): CatalogueGroup | undefined {
  return CATALOGUE_GROUPS.find((g) => g.id === id);
}