/**
 * Brand catalogue — the finalised brand-name foodstuffs we deal in.
 * Import · Export · Distribution — no own-brand products.
 */

export type CatalogueGroupId =
  | 'confectionery'
  | 'coffee'
  | 'food'
  | 'snacks'
  | 'natural';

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
  house: 'nestle' | 'mars' | 'mondelez' | 'pepsico' | 'bragg';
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
    name: 'Coffee, Beverages & Drink Mixes',
    description:
      'Nescafé instant coffee, 3-in-1 sachets, RTD coffee, Milo, Coffee-Mate, and PepsiCo beverages — for retail and food service.',
    tags: ['coffee', 'beverages', 'food-service'],
  },
  {
    id: 'food',
    index: '03',
    name: 'Food & Cooking Products',
    description:
      'Maggi instant noodles and culinary range; Quaker Oats 500g tins for home kitchens and retail.',
    tags: ['culinary', 'staples', 'household'],
  },
  {
    id: 'snacks',
    index: '04',
    name: 'Snacks & Chewing Gum',
    description:
      'Pringles potato chips and Mars Wrigley’s sugar-free gum portfolio — Five Gum, Orbit and Extra.',
    tags: ['snacks', 'chewing-gum', 'sugar-free'],
  },
  {
    id: 'natural',
    index: '05',
    name: 'Natural Food Products',
    description:
      'Bragg raw, organic apple cider vinegar with "The Mother" — wellness from the shelf to the table.',
    tags: ['wellness', 'organic', 'vinegar'],
  },
];

export const BRANDS: CatalogueBrand[] = [
  // ── 01 — Chocolates & Confectionery
  {
    id: 'kitkat', name: 'KitKat', owner: 'Nestlé', house: 'nestle',
    logo: '/brands/nestle-kitkat.png', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'Have a break, have a KitKat',
    description:
      'The original chocolate-wafer bar. Distributed for retail, impulse, duty-free and food service.',
    lines: ['kitkat-original'],
    isFeatured: true,
  },
  {
    id: 'blue-riband', name: 'Blue Riband', owner: 'Nestlé', house: 'nestle',
    logo: '/brands/blue-riband.png', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'A real milk chocolate wafer',
    description:
      'Blue Riband — chocolate-flavoured wafer biscuits. Four layers of crisp wafer and creamy filling covered in chocolate flavour coating. Distributed in multipack and sharing formats.',
    lines: ['blue-riband'],
    isFeatured: false,
  },
  {
    id: 'snickers', name: 'Snickers', owner: 'Mars', house: 'mars',
    logo: '/brands/mars-snickers.png', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'You’re not you when you’re hungry',
    description:
      'Nougat, caramel and roasted peanuts coated in milk chocolate. Multi-pack and single bar formats.',
    lines: ['snickers-original'],
    isFeatured: true,
  },
  {
    id: 'bounty', name: 'Bounty', owner: 'Mars', house: 'mars',
    logo: '/brands/mars-bounty.png', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'A taste of paradise',
    description:
      'Soft coconut filling in chocolate — milk and dark. Family bags and food-service formats.',
    lines: ['bounty-milk'],
    isFeatured: true,
  },
  {
    id: 'toblerone', name: 'Toblerone', owner: 'Mondelez', house: 'mondelez',
    logo: '/brands/mondelez-toblerone.png', group: 'confectionery',
    category: 'Chocolates & Confectionery',
    tagline: 'The 2lb triangle',
    description:
      'Swiss chocolate with honey-almond nougat. Milk and dark, retail to duty-free.',
    lines: ['toblerone-milk'],
    isFeatured: true,
  },

  // ── 02 — Coffee, Beverages & Drink Mixes
  {
    id: 'nescafe', name: 'Nescafé', owner: 'Nestlé', house: 'nestle',
    logo: '/brands/nestle-nescafe-classic.png', group: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    tagline: 'Start every day the right way',
    description:
      'Classic, Original, Matinal and Tradição instant coffee; 3-in-1 sachets; and a chilled ready-to-drink range.',
    lines: ['nescafe-classic', 'nescafe-original', 'nescafe-matinal', 'nescafe-tradicao', 'nescafe-3in1', 'nescafe-rtd'],
    isFeatured: true,
  },
  {
    id: 'milo', name: 'Milo', owner: 'Nestlé', house: 'nestle',
    logo: '/brands/nestle-milo.png', group: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    tagline: 'Champion of play',
    description:
      'Chocolate malt beverage powder and ready-to-drink formats — fortified with vitamins and minerals.',
    lines: ['milo-powder', 'milo-rtd'],
    isFeatured: true,
  },
  {
    id: 'coffee-mate', name: 'Coffee-mate', owner: 'Nestlé (Carnation)', house: 'nestle',
    logo: '/brands/nestle-coffee-mate.png', group: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    tagline: 'Every cup, made better',
    description:
      'Non-dairy creamer for coffee and tea — powder and liquid, retail to food service.',
    lines: ['coffee-mate-original'],
    isFeatured: true,
  },

  // ── 03 — Food & Cooking Products
  {
    id: 'maggi', name: 'Maggi', owner: 'Nestlé', house: 'nestle',
    logo: '/brands/nestle-maggi.png', group: 'food',
    category: 'Food & Cooking Products',
    tagline: 'With a little Maggi, magic happens',
    description:
      'Instant noodles, seasoning cubes, sauces and recipe mixes for homes and food service.',
    lines: ['maggi-2min-noodles'],
    isFeatured: true,
  },
  {
    id: 'quaker', name: 'Quaker Oats', owner: 'PepsiCo', house: 'pepsico',
    logo: '/brands/pepsico-quaker.png', group: 'food',
    category: 'Food & Cooking Products',
    tagline: 'Goodness the Quaker way',
    description:
      'Whole grain oats for porridge, baking and cooking, in 500g retail tins.',
    lines: ['quaker-oats-500g'],
    isFeatured: false,
  },

  // ── Additional PepsiCo brands
  {
    id: 'lays', name: 'Lays', owner: 'PepsiCo', house: 'pepsico',
    logo: '/brands/lays.svg', group: 'snacks',
    category: 'Potato chips',
    tagline: 'Made for sharing',
    description:
      'Lay\'s potato chips — the world\'s leading brand of potato chips, distributed in retail and food service packs.',
    lines: ['lays-classic'],
    isFeatured: false,
  },
  {
    id: 'doritos', name: 'Doritos', owner: 'PepsiCo', house: 'pepsico',
    logo: '/brands/doritos.png', group: 'snacks',
    category: 'Corn chips',
    tagline: 'For the bold',
    description:
      'Doritos tortilla chips — boldly flavored, crunchy chips in a wide range of formats for retail and food service.',
    lines: ['doritos-coolranch', 'doritos-flamethrower'],
    isFeatured: false,
  },
  {
    id: 'gatorade', name: 'Gatorade', owner: 'PepsiCo', house: 'pepsico',
    logo: '/brands/gatorade.svg', group: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    tagline: 'Hydrate, perform, recover',
    description:
      'Gatorade — the original sports drink, formulated for athletes and distributed in retail and bulk formats.',
    lines: ['gatorade-orange', 'gatorade-fruit-punch'],
    isFeatured: false,
  },
  {
    id: 'tropicana', name: 'Tropicana', owner: 'PepsiCo', house: 'pepsico',
    logo: '/brands/tropicana.svg', group: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    tagline: 'The pure premium orange juice',
    description:
      'Tropicana orange juice — premium not-from-concentrate orange juice, distributed in retail and food service containers.',
    lines: ['tropicana-pulp-free', 'tropicana-with-pulp'],
    isFeatured: false,
  },
  {
    id: 'pepsi', name: 'Pepsi', owner: 'PepsiCo', house: 'pepsico',
    logo: '/brands/pepsi.svg', group: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    tagline: 'For the things that move you',
    description:
      'Pepsi — the cola classic, distributed in retail, fountain and export markets.',
    lines: ['pepsi-cola'],
    isFeatured: false,
  },
  {
    id: '7up', name: '7UP', owner: 'PepsiCo', house: 'pepsico',
    logo: '/brands/7up.svg', group: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    tagline: 'The Uncola',
    description:
      '7UP — the original lemon-lime soft drink, distributed in retail and export markets.',
    lines: ['7up-lemon-lime'],
    isFeatured: false,
  },
  {
    id: 'mountain-dew', name: 'Mountain Dew', owner: 'PepsiCo', house: 'pepsico',
    logo: '/brands/mountain-dew.svg', group: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    tagline: 'Do the Dew',
    description:
      'Mountain Dew — the citrus-flavored carbonated soft drink, distributed in retail and export markets.',
    lines: ['mountain-dew-origin'],
    isFeatured: false,
  },

  // ── 04 — Snacks & Chewing Gum
  {
    id: 'pringles', name: 'Pringles', owner: 'Mars', house: 'mars',
    logo: '/brands/mars-pringles.png', group: 'snacks',
    category: 'Snacks & Chewing Gum',
    tagline: 'Once you pop, you can’t stop',
    description:
      'Stackable potato crisps in cans. Every chip consistent, every tube recyclable.',
    lines: ['pringles-original'],
    isFeatured: true,
  },
  {
    id: '5-gum', name: '5 Gum', owner: 'Mars', house: 'mars',
    logo: '/brands/mars-5gum.png', group: 'snacks',
    category: 'Snacks & Chewing Gum',
    tagline: 'Bold, long-lasting flavour',
    description:
      'Sugar-free gum in slim sleeves — peppermint and the wider 5 flavour range.',
    lines: ['5-gum-peppermint'],
    isFeatured: false,
  },
  {
    id: 'orbit', name: 'Orbit', owner: 'Mars', house: 'mars',
    logo: '/brands/mars-orbit.png', group: 'snacks',
    category: 'Snacks & Chewing Gum',
    tagline: 'Fresh breath, always',
    description:
      'Sugar-free gum for fresh breath — bottles and sleeves, in multiple flavours.',
    lines: ['orbit-spearmint'],
    isFeatured: true,
  },
  {
    id: 'extra', name: 'Extra', owner: 'Mars', house: 'mars',
    logo: '/brands/mars-extra.png', group: 'snacks',
    category: 'Snacks & Chewing Gum',
    tagline: 'Longer lasting flavour',
    description:
      'Sugar-free gum with long-lasting flavour — dental-professional recommended.',
    lines: ['extra-peppermint'],
    isFeatured: true,
  },

  // ── 05 — Natural Food Products
  {
    id: 'bragg', name: 'Bragg Apple Cider Vinegar', owner: 'Bragg Live Food Products', house: 'bragg',
    logo: '/brands/bragg.svg', group: 'natural',
    category: 'Natural Food Products',
    tagline: 'Since 1912',
    description:
      'Raw, unfiltered, certified organic apple cider vinegar with The Mother.',
    lines: ['bragg-acv'],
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