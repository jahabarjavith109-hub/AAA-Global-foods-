import { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact Us — Import, Export & Distribution Enquiries',
  description:
    'Contact AAA Global Foods — Singapore HQ: 10 Ubi Crescent, #06-51 Lobby C, 408564. Phone: +65 8910 3786. WhatsApp: +65 8910 3786. Email: info@aaagf.sg. Enquiries for import/export, distribution, supply chain and brand representation.',
  alternates: { canonical: 'https://aaagf.sg/contact-us' },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
