import type { Market, TradeLane, Service } from '@/types/content';

/**
 * Trade footprint — verified lanes from public customs-trade records.
 * We are an importer, exporter and distributor of brand-name foodstuffs.
 */

export const MARKETS: Market[] = [
  {
    id: 'singapore',
    name: 'Singapore',
    region: 'asia',
    countries: ['Singapore'],
    description:
      'Headquarters and primary distribution hub. Ubi Techpark serves as the regional command centre for import, warehousing, and redistribution across Asia and the Middle East.',
    keyProducts: ['All 20 distributed lines'],
    isActive: true,
  },
  {
    id: 'brazil',
    name: 'Brazil',
    region: 'americas',
    countries: ['Brazil'],
    description:
      'Primary source origin for instant coffee (NESCAFÉ Matinal, Tradição). Verified trade lane: Brazil → Singapore, 20+ shipments recorded 2022–2025, ~$1.77M trade value. Suppliers: Bertolucci & Cia Ltda, Dorte Distribuidora.',
    tradeVolume: '$1.77M (2022–2025)',
    keyProducts: ['NESCAFÉ Matinal', 'NESCAFÉ Tradição', 'Green coffee beans'],
    isActive: true,
  },
  {
    id: 'bangladesh',
    name: 'Bangladesh',
    region: 'asia',
    countries: ['Bangladesh'],
    description:
      'Export market for food preparations and confectionery. Verified trade lane: Singapore → Bangladesh, 4 export shipments in 2022, ~$142K trade value. Buyers: Brothers International, M/s Miracle Trading.',
    tradeVolume: '$142K (2022)',
    keyProducts: ['Food preparations (HS 210690)', 'Potato preparations (HS 200520)', 'Sugar confectionery (HS 170490)'],
    isActive: true,
  },
  {
    id: 'jordan',
    name: 'Jordan',
    region: 'middle-east',
    countries: ['Jordan'],
    description:
      'Export market for value-added food products. Active trade relationship with Middle East distributors.',
    keyProducts: ['Food products', 'Value-added foods', 'Confectionery'],
    isActive: true,
  },
  {
    id: 'middle-east',
    name: 'GCC & Middle East',
    region: 'middle-east',
    countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman', 'Bahrain'],
    description:
      'Growing distribution network across the GCC through Jebel Ali and regional partners. Halal-certified lines preferred for market access.',
    keyProducts: ['Nestlé', 'Mars', 'Mondelez', 'PepsiCo', 'Bragg'],
    isActive: true,
  },
  {
    id: 'southeast-asia',
    name: 'Southeast Asia',
    region: 'asia',
    countries: ['Malaysia', 'Indonesia', 'Philippines', 'Thailand', 'Vietnam'],
    description:
      'Regional distribution expansion. Proximity to the Singapore hub enables efficient logistics and co-loading.',
    keyProducts: ['Nestlé', 'Mars', 'Pringles', 'Maggi'],
    isActive: true,
  },
];

export const TRADE_LANES: TradeLane[] = [
  {
    id: 'brazil-singapore-coffee',
    from: 'Brazil (Santos, Rio Grande, Navegantes, Itapoá)',
    to: 'Singapore',
    products: ['Instant coffee (NESCAFÉ Matinal, Tradição)', 'Green coffee beans'],
    frequency: 'Monthly shipments',
    volume: '~27,000 kg per shipment (2023)',
    description:
      'Primary inbound lane for Nestlé instant coffee. Multiple Brazilian ports to Singapore. Bertolucci & Cia Ltda and Dorte Distribuidora are key suppliers. HS 210111.',
  },
  {
    id: 'singapore-bangladesh-foodprep',
    from: 'Singapore',
    to: 'Bangladesh (Chattogram)',
    products: [
      'Food preparations NEC (HS 210690)',
      'Potato preparations (HS 200520)',
      'Sugar confectionery (HS 170490)',
    ],
    frequency: 'Quarterly',
    volume: '~$142K total (2022)',
    description:
      'Export of distributed brand products and food preparations to Bangladesh buyers Brothers International and M/s Miracle Trading.',
  },
  {
    id: 'singapore-jordan-foods',
    from: 'Singapore',
    to: 'Jordan (Aqaba)',
    products: ['Food products', 'Confectionery', 'Coffee & beverages'],
    frequency: 'Periodic',
    description:
      'Middle East export lane for branded food products. Expanding corridor for confectionery and beverages.',
  },
  {
    id: 'singapore-gcc-distribution',
    from: 'Singapore',
    to: 'UAE (Jebel Ali) → GCC redistribution',
    products: ['Nestlé', 'Mars', 'Mondelez', 'PepsiCo', 'Bragg'],
    frequency: 'Monthly consolidated',
    description:
      'Jebel Ali as gateway for GCC redistribution. Full brand portfolio. Halal-certified lines preferred for market access.',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'import-export',
    name: 'Import & Export',
    slug: 'import-export',
    description:
      'End-to-end import and export management for food and beverage products. We handle sourcing, documentation, customs clearance, freight forwarding, and regulatory compliance across Singapore, Brazil, Bangladesh, Jordan, and the GCC.',
    shortDescription:
      'Full-cycle import/export — sourcing, docs, customs, freight, compliance.',
    icon: 'ship',
    features: [
      'Multi-origin sourcing (Nestlé, Mars, Mondelez, PepsiCo, Bragg)',
      'Customs brokerage (Singapore, Brazil, Bangladesh, Jordan, GCC)',
      'Freight management (ocean, air, land — FCL/LCL)',
      'Regulatory compliance (SFA, FSSAI, FDA, Halal, GCC standards)',
      'Trade finance coordination (LCs, documentary collections)',
      'Risk management (currency, quality, logistics)',
    ],
    targetAudience: [
      'Brands seeking Singapore / SEA distribution',
      'Food manufacturers needing market entry',
      'Distributors requiring reliable supply',
    ],
    enquiryType: 'import-export',
  },
  {
    id: 'distribution',
    name: 'Distribution & Wholesale',
    slug: 'distribution',
    description:
      'B2B distribution network across Singapore and regional markets. Warehousing at Ubi Techpark, last-mile delivery, modern trade (supermarkets, hypermarkets), general trade (traditional retailers), food service (HORECA), and e-commerce fulfilment.',
    shortDescription:
      'B2B distribution — warehousing, modern/general trade, HORECA, e-com.',
    icon: 'truck',
    features: [
      'Temperature-controlled warehousing (ambient, chilled, frozen)',
      'Modern trade: FairPrice, Cold Storage, Giant, Sheng Siong',
      'General trade: provision shops, mini-marts, wet markets',
      'Food service: hotels, restaurants, cafés, catering, airlines',
      'E-commerce fulfilment: Lazada, Shopee, RedMart',
      'Inventory management & demand forecasting',
    ],
    targetAudience: [
      'Brands seeking Singapore / SEA distribution',
      'Food service operators needing reliable supply',
      'Retailers requiring wholesale supply',
    ],
    enquiryType: 'distribution',
  },
  {
    id: 'supply-chain',
    name: 'Supply Chain Solutions',
    slug: 'supply-chain',
    description:
      'Integrated supply chain management — demand planning, inventory optimisation, vendor management, quality assurance, and logistics orchestration. Your Singapore-based supply chain control tower for multi-origin, multi-market food operations.',
    shortDescription:
      'Supply chain control tower — planning, inventory, vendors, logistics.',
    icon: 'network',
    features: [
      'Demand forecasting & S&OP facilitation',
      'Multi-origin vendor qualification & management',
      'Quality assurance (incoming, in-process, outgoing)',
      'Logistics optimisation (route, mode, consolidation)',
      'Track & trace visibility (origin to shelf)',
      'Contingency planning & supply resilience',
    ],
    targetAudience: [
      'Multi-market food brands',
      'Companies consolidating SEA supply chains',
      'Businesses needing supply resilience',
    ],
    enquiryType: 'supply-chain',
  },
];

export function getMarketById(id: string): Market | undefined {
  return MARKETS.find((m) => m.id === id);
}

export function getActiveMarkets(): Market[] {
  return MARKETS.filter((m) => m.isActive);
}

export function getTradeLanes(): TradeLane[] {
  return TRADE_LANES;
}

export function getServiceById(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function getActiveServices(): Service[] {
  return SERVICES;
}
