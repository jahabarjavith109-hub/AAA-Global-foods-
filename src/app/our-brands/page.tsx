import type { Metadata } from 'next';
import BrandsPageClient from './BrandsPageClient';
import { BRANDS } from '@/data/brands';

export const metadata: Metadata = {
  title: 'Our Brands — Brand Name Foodstuffs We Deal In',
  description:
    'We deal in brand-name foodstuffs — Nestlé, Mars, Mondelez, PepsiCo, Bragg. Chocolates, coffee, culinary, snacks, gum and natural food products. Import, export and wholesale distribution.',
  keywords: [
    'brand distributor',
    'FMCG distributor',
    'import export',
    'Nestlé distributor',
    'Mars distributor',
    'Pringles distributor',
    'Nescafé distributor',
    'Bragg distributor',
  ],
  openGraph: {
    title: 'Our Brands — AAA Global Foods',
    description:
      'Nestlé, Mars, Mondelez, PepsiCo, Bragg — the brand-name foodstuffs we deal in. Import · Export · Distribution.',
    images: ['/og-image.png'],
    url: 'https://aaagf.sg/our-brands',
  },
  alternates: { canonical: 'https://aaagf.sg/our-brands' },
};

export default function BrandsPage() {
  return <BrandsPageClient />;
}
