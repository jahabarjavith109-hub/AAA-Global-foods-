import { Metadata } from 'next';
import ServicesPageClient from './ServicesPageClient';

export const metadata: Metadata = {
  title: 'Our Services — Import, Export, Distribution & Supply Chain',
  description:
    'AAA Global Foods — Import & Export, Distribution & Wholesale, Supply Chain Solutions. Singapore headquarters; verified lanes to Brazil, Bangladesh, Jordan, and the GCC.',
  alternates: { canonical: 'https://aaagf.sg/our-services' },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
