import { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'About Us — Brand Name Foodstuffs Importer & Distributor',
  description:
    'AAA Global Foods Pte. Ltd. — Singapore-based importer, exporter and distributor of brand-name foodstuffs. Est. 2003. Nestlé, Mars, Mondelez, PepsiCo and Bragg — import, export, wholesale distribution.',
  alternates: { canonical: 'https://aaagf.sg/about-us' },
};

export default function AboutPage() {
  return <AboutPageClient />;
}