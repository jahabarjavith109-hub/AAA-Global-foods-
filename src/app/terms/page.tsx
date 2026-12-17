import type { Metadata } from 'next';

import { LegalDocument } from '@/components/legal/LegalDocument';
import { LEGAL_DOCUMENTS } from '@/data/legal';

const document = LEGAL_DOCUMENTS.terms;

export const metadata: Metadata = {
  title: document.title,
  description: document.description,
  alternates: { canonical: 'https://aaagf.sg/terms' },
};

export default function TermsPage() {
  return <LegalDocument document={document} />;
}
