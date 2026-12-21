import { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'About Us — AAA Global Foods',
  description:
    'AAA Global Foods Pte. Ltd. — Singapore-based importer, exporter and distributor of brand-name foodstuffs. Est. 2003. Nestlé, Mars, Mondelez, Lindt, Ferrero and Bragg — import, export, wholesale distribution.',
  alternates: { canonical: 'https://aaagf.sg/about' },
};

export default function AboutPage() {
  return <AboutPageClient />;
}