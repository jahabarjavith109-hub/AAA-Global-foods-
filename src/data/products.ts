import type { Product } from '@/types/content';

/**
 * Product catalogue — the finalised brand-name foodstuffs we deal in.
 * 21 lines across 5 categories. No own-brand products.
 * Specs marked "Available on request" where not publicly documented.
 */

const AOR = 'Available on request';
const shared = {
  packSizes: [AOR],
  shelfLife: AOR,
  storageConditions: 'Cool, dry place away from direct sunlight',
  certifications: ['Manufacturer-certified'],
  origin: AOR,
  manufacturer: AOR,
  metaDescription: undefined,
  metaTitle: undefined,
  isActive: true,
  isFeatured: false,
};

export const PRODUCTS: Product[] = [
  // ── 1. Chocolates & Confectionery ─────────────────────────────
  {
    ...shared,
    id: 'kitkat-original',
    name: 'KitKat — Chocolate Wafer Bars',
    slug: 'kitkat-original',
    brandId: 'kitkat',
    familyId: 'confectionery',
    category: 'Chocolates & Confectionery',
    description:
      'KitKat chocolate wafer bars — crisp wafer layers coated in milk chocolate. One of the world’s most recognised confectionery lines, distributed in Singapore and export markets.',
    shortDescription: 'Chocolate wafer bars. Multi-format, retail and food service.',
    packSizes: ['2-finger · 4-finger · share bags'],
    certifications: ['Manufacturer-certified', 'Gluten-free variants available'],
    images: ['/products/kitkat-original.jpg'],
    primaryImage: '/products/kitkat-original.jpg',
    isFeatured: true,
    sortOrder: 1,
    metaTitle: 'KitKat Chocolate Wafer Bars — Singapore Distributor',
    metaDescription: 'Authorised distributor of KitKat chocolate wafer bars. Import, export and wholesale supply across Singapore and regional markets.',
  },
  {
    ...shared,
    id: 'blue-riband',
    name: 'Blue Riband — Wafer Biscuits',
    slug: 'blue-riband',
    brandId: 'blue-riband',
    familyId: 'confectionery',
    category: 'Chocolates & Confectionery',
    description:
      'Blue Riband — chocolate-flavoured wafer biscuits. Four layers of crisp wafer and creamy filling covered in chocolate flavour coating. Distributed in multipack and sharing formats.',
    shortDescription: 'Chocolate-flavoured wafer biscuits.',
    packSizes: ['6 × 18g multipacks', '12 × 18g multipacks'],
    images: ['/products/blue-riband.jpg'],
    primaryImage: '/products/blue-riband.jpg',
    isFeatured: false,
    sortOrder: 5,
  },
  {
    ...shared,
    id: 'snickers-original',
    name: 'Snickers — Chocolate Bars',
    slug: 'snickers-original',
    brandId: 'snickers',
    familyId: 'confectionery',
    category: 'Chocolates & Confectionery',
    description:
      'Snickers chocolate bars — nougat and caramel topped with roasted peanuts, coated in milk chocolate. A global impulse and multi-pack best-seller.',
    shortDescription: 'Chocolate bars with nougat, caramel and peanuts.',
    packSizes: ['Singles · share bags · food service packs'],
    images: ['/products/snickers-original.jpg'],
    primaryImage: '/products/snickers-original.jpg',
    isFeatured: true,
    sortOrder: 2,
  },
  {
    ...shared,
    id: 'bounty-milk',
    name: 'Bounty — Coconut Chocolate Bars',
    slug: 'bounty-milk',
    brandId: 'bounty',
    familyId: 'confectionery',
    category: 'Chocolates & Confectionery',
    description:
      'Bounty chocolate bars — soft coconut filling cloaked in chocolate. Distributed in milk and dark chocolate formats.',
    shortDescription: 'Coconut chocolate bars, milk and dark.',
    packSizes: ['Singles · minis · share bags'],
    images: ['/products/bounty-milk.jpg'],
    primaryImage: '/products/bounty-milk.jpg',
    isFeatured: true,
    sortOrder: 3,
  },
  {
    ...shared,
    id: 'toblerone-milk',
    name: 'Toblerone — Swiss Chocolate Bars',
    slug: 'toblerone-milk',
    brandId: 'toblerone',
    familyId: 'confectionery',
    category: 'Chocolates & Confectionery',
    description:
      'Toblerone — the iconic triangular Swiss chocolate with honey and almond nougat. Available in milk and dark chocolate. Retail and duty-free formats.',
    shortDescription: 'Swiss chocolate bars with honey-almond nougat.',
    packSizes: ['50g · 100g · 200g · 400g'],
    certifications: ['Manufacturer-certified', 'Fair trade cocoa'],
    images: ['/products/toblerone-milk.jpg'],
    primaryImage: '/products/toblerone-milk.jpg',
    isFeatured: true,
    sortOrder: 4,
  },

  // ── 2. Coffee, Beverages & Drink Mixes ─────────────────────────
  {
    ...shared,
    id: 'nescafe-classic',
    name: 'Nescafé Classic — Instant Coffee',
    slug: 'nescafe-classic',
    brandId: 'nescafe',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Nescafé Classic — pure instant coffee made from 100% roasted coffee beans. Rich aroma, full-bodied flavour. Retail jars, sachets and food-service packs.',
    shortDescription: 'Classic instant coffee. Jars, sachets, food service.',
    packSizes: ['50g · 100g · 200g jars · 1kg food service'],
    images: ['/products/nescafe-classic.jpg'],
    primaryImage: '/products/nescafe-classic.jpg',
    isFeatured: true,
    sortOrder: 10,
  },
  {
    ...shared,
    id: 'nescafe-original',
    name: 'Nescafé Original — Instant Coffee',
    slug: 'nescafe-original',
    brandId: 'nescafe',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Nescafé Original — smooth, balanced instant coffee with a medium roast profile for everyday drinking.',
    shortDescription: 'Smooth, everyday instant coffee.',
    packSizes: ['50g · 100g · 200g jars'],
    images: ['/products/nescafe-original.jpg'],
    primaryImage: '/products/nescafe-original.jpg',
    sortOrder: 11,
  },
  {
    ...shared,
    id: 'nescafe-matinal',
    name: 'Nescafé Matinal — Instant Coffee',
    slug: 'nescafe-matinal',
    brandId: 'nescafe',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Nescafé Matinal — Brazilian-style instant coffee with a distinctive roasted profile, a classic breakfast coffee.',
    shortDescription: 'Brazilian-style breakfast instant coffee.',
    packSizes: ['200g jars · retail packs'],
    images: ['/products/nescafe-matinal.jpg'],
    primaryImage: '/products/nescafe-matinal.jpg',
    sortOrder: 12,
  },
  {
    ...shared,
    id: 'nescafe-tradicao',
    name: 'Nescafé Tradição — Instant Coffee',
    slug: 'nescafe-tradicao',
    brandId: 'nescafe',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Nescafé Tradição — strong, full-flavoured dark roast instant coffee for those who prefer an intense cup.',
    shortDescription: 'Strong dark-roast instant coffee.',
    packSizes: ['200g jars · retail packs'],
    images: ['/products/nescafe-tradicao.jpg'],
    primaryImage: '/products/nescafe-tradicao.jpg',
    sortOrder: 13,
  },
  {
    ...shared,
    id: 'nescafe-3in1',
    name: 'Nescafé 3-in-1 — Instant Coffee Mix',
    slug: 'nescafe-3in1',
    brandId: 'nescafe',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Nescafé 3-in-1 — convenient single-serve mixes of coffee, creamer and sugar. Multiple variants, retail and impulse formats.',
    shortDescription: 'Single-serve coffee, creamer and sugar mixes.',
    packSizes: ['10 · 20 · 30 sachets · jumbo packs'],
    images: ['/products/nescafe-3in1.jpg'],
    primaryImage: '/products/nescafe-3in1.jpg',
    isFeatured: true,
    sortOrder: 14,
  },
  {
    ...shared,
    id: 'nescafe-rtd',
    name: 'Nescafé Ready-to-Drink Coffee',
    slug: 'nescafe-rtd',
    brandId: 'nescafe',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Nescafé Ready-to-Drink — chilled or ambient coffee beverages in cans and bottles. Café-style coffee on the go for retail and vending.',
    shortDescription: 'RTD coffee in cans and bottles.',
    packSizes: ['240ml cans · 250–300ml bottles'],
    images: ['/products/nescafe-rtd.jpg'],
    primaryImage: '/products/nescafe-rtd.jpg',
    sortOrder: 15,
  },
  {
    ...shared,
    id: 'milo-powder',
    name: 'Milo — Malt Beverage',
    slug: 'milo-powder',
    brandId: 'milo',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Milo — chocolate malt beverage fortified with vitamins and minerals. A household staple across Southeast Asia and Oceania.',
    shortDescription: 'Chocolate malt beverage powder.',
    packSizes: ['14g sachets · 200g · 400g · 1kg tins'],
    images: ['/products/milo-powder.jpg'],
    primaryImage: '/products/milo-powder.jpg',
    isFeatured: true,
    sortOrder: 16,
  },
  {
    ...shared,
    id: 'milo-rtd',
    name: 'Milo — Ready-to-Drink',
    slug: 'milo-rtd',
    brandId: 'milo',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Milo Ready-to-Drink — the same great Milo taste in convenient single-serve cans and cartons, chilled and ambient formats.',
    shortDescription: 'Ready-to-drink Milo in cans and cartons.',
    packSizes: ['180ml cans · 300ml bottles · 1L cartons'],
    images: ['/products/milo-rtd.jpg'],
    primaryImage: '/products/milo-rtd.jpg',
    sortOrder: 17,
  },
  {
    ...shared,
    id: 'coffee-mate-original',
    name: 'Coffee-Mate — Coffee Creamer',
    slug: 'coffee-mate-original',
    brandId: 'coffee-mate',
    familyId: 'coffee',
    category: 'Coffee, Beverages & Drink Mixes',
    description:
      'Coffee-Mate — non-dairy coffee creamer for coffee and tea. Powder and liquid formats for retail, cafés, hotels and offices.',
    shortDescription: 'Non-dairy creamer for coffee and tea.',
    packSizes: ['200g · 400g · 1.25kg powder · liquid 1L'],
    images: ['/products/coffee-mate-original.jpg'],
    primaryImage: '/products/coffee-mate-original.jpg',
    sortOrder: 18,
  },

  // ── 3. Food & Cooking Products ─────────────────────────────────
  {
    ...shared,
    id: 'maggi-2min-noodles',
    name: 'Maggi — Instant Noodles & Food Products',
    slug: 'maggi-2min-noodles',
    brandId: 'maggi',
    familyId: 'food',
    category: 'Food & Cooking Products',
    description:
      'Maggi — instant noodles, seasoning cubes, recipe mixes and sauces. A culinary staple in homes and food service across the region.',
    shortDescription: 'Instant noodles, seasonings and recipe mixes.',
    packSizes: ['Standard pack · jumbo · food service'],
    images: ['/products/maggi-2min-noodles.jpg'],
    primaryImage: '/products/maggi-2min-noodles.jpg',
    isFeatured: true,
    sortOrder: 20,
  },
  {
    ...shared,
    id: 'quaker-oats-500g',
    name: 'Quaker — Oats 500g Tins',
    slug: 'quaker-oats-500g',
    brandId: 'quaker',
    familyId: 'food',
    category: 'Food & Cooking Products',
    description:
      'Quaker Oats — whole grain oats for porridge, baking and cooking. Distributed in 500g tins for retail and household consumption.',
    shortDescription: 'Whole grain oats, 500g tins.',
    packSizes: ['500g tins'],
    images: ['/products/quaker-oats-500g.jpg'],
    primaryImage: '/products/quaker-oats-500g.jpg',
    sortOrder: 21,
  },

  // ── 4. Snacks & Chewing Gum ────────────────────────────────────
  {
    ...shared,
    id: 'pringles-original',
    name: 'Pringles — Potato Chips',
    slug: 'pringles-original',
    brandId: 'pringles',
    familyId: 'snacks',
    category: 'Snacks & Chewing Gum',
    description:
      'Pringles — stackable potato crisps in the iconic tubular can. Consistent flavour in every chip, across the flavour range.',
    shortDescription: 'Stackable potato chips in tubs.',
    packSizes: ['40g · 107g · 165g cans'],
    images: ['/products/pringles-original.jpg'],
    primaryImage: '/products/pringles-original.jpg',
    isFeatured: true,
    sortOrder: 30,
  },
  {
    ...shared,
    id: '5-gum-peppermint',
    name: '5 Gum — Chewing Gum',
    slug: '5-gum-peppermint',
    brandId: '5-gum',
    familyId: 'snacks',
    category: 'Snacks & Chewing Gum',
    description:
      '5 Gum — sugar-free chewing gum with intense, long-lasting flavour. Peppermint and other variants in slim 33-count sleeves.',
    shortDescription: 'Sugar-free gum with intense flavour.',
    packSizes: ['33-count sleeves'],
    certifications: ['Sugar-free'],
    images: ['/products/5-gum-peppermint.jpg'],
    primaryImage: '/products/5-gum-peppermint.jpg',
    sortOrder: 31,
  },
  {
    ...shared,
    id: 'orbit-spearmint',
    name: 'Orbit — Chewing Gum',
    slug: 'orbit-spearmint',
    brandId: 'orbit',
    familyId: 'snacks',
    category: 'Snacks & Chewing Gum',
    description:
      'Orbit — sugar-free gum promoting fresh breath. Spearmint and multi-flavour range in bottles and sleeves.',
    shortDescription: 'Sugar-free gum, fresh breath range.',
    packSizes: ['14-count sleeves · 46-count bottles'],
    certifications: ['Sugar-free', 'ADA-accepted (where applicable)'],
    images: ['/products/orbit-spearmint.jpg'],
    primaryImage: '/products/orbit-spearmint.jpg',
    isFeatured: true,
    sortOrder: 32,
  },
  {
    ...shared,
    id: 'extra-peppermint',
    name: 'Extra — Chewing Gum',
    slug: 'extra-peppermint',
    brandId: 'extra',
    familyId: 'snacks',
    category: 'Snacks & Chewing Gum',
    description:
      'Extra Chewing Gum — long-lasting flavour, sugar-free. Widely recommended for oral care. Peppermint and other variants.',
    shortDescription: 'Long-lasting sugar-free gum.',
    packSizes: ['14-count sleeves · 46-count bottles'],
    certifications: ['Sugar-free'],
    images: ['/products/extra-peppermint.jpg'],
    primaryImage: '/products/extra-peppermint.jpg',
    isFeatured: true,
    sortOrder: 33,
  },

  // ── 5. Natural Food Products ────────────────────────────────────
  {
    ...shared,
    id: 'bragg-acv',
    name: 'Bragg — Apple Cider Vinegar',
    slug: 'bragg-acv',
    brandId: 'bragg',
    familyId: 'natural',
    category: 'Natural Food Products',
    description:
      'Bragg Apple Cider Vinegar — raw, unfiltered, with “The Mother”. Certified organic, non-GMO, gluten-free. Wellness staple since 1912.',
    shortDescription: 'Organic raw apple cider vinegar with The Mother.',
    packSizes: ['473ml bottles'],
    certifications: ['USDA Organic', 'Non-GMO', 'Gluten-free', 'Kosher'],
    origin: 'USA',
    images: ['/products/bragg-acv.jpg'],
    primaryImage: '/products/bragg-acv.jpg',
    isFeatured: true,
    sortOrder: 40,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByBrand(brandId: string): Product[] {
  return PRODUCTS.filter((p) => p.brandId === brandId && p.isActive);
}

export function getRelatedProducts(id: string, limit = 4): Product[] {
  const current = PRODUCTS.find((p) => p.id === id);
  if (!current) return [];
  return PRODUCTS.filter(
    (p) => p.id !== id && (p.familyId === current.familyId || p.brandId === current.brandId)
  ).slice(0, limit);
}

export function getProductsByGroup(group: string): Product[] {
  return PRODUCTS.filter((p) => p.familyId === group && p.isActive);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured && p.isActive);
}
