import Link from 'next/link';
import { ArrowLeft, ArrowRight, Mail, Phone } from 'lucide-react';

import { COMPANY_INFO } from '@/data/company';
import { LEGAL_DOCUMENTS, type LegalDocumentData } from '@/data/legal';

export function LegalDocument({ document }: { document: LegalDocumentData }) {
  const otherDocuments = Object.values(LEGAL_DOCUMENTS).filter(
    (item) => item.slug !== document.slug
  );

  return (
    <div>
      <section className="section bg-[var(--color-paper-sunk)] border-b border-[var(--color-hairline)]">
        <div className="container">
          <div className="max-w-3xl reveal">
            <span className="eyebrow">Legal</span>
            <div className="spectrum-rule mt-3 mb-6" style={{ maxWidth: 120 }} />
            <h1 className="font-display font-semibold text-4xl lg:text-6xl text-ink mb-4">
              {document.title}
            </h1>
            <p className="text-lg text-ink-soft leading-relaxed">{document.description}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-graphite-light">
              Last updated: {document.updated}
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-label={document.title}>
        <div className="container">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-10 lg:gap-14 items-start">
            <article className="reveal space-y-8">
              <p className="text-ink-soft leading-relaxed text-lg">{document.intro}</p>

              {document.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-display font-semibold text-xl lg:text-2xl text-ink">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="text-ink-soft leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc list-inside space-y-2 text-ink-soft leading-relaxed">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="pt-4">
                <Link href="/contact-us" className="btn btn--ghost inline-flex">
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Contact us about this policy
                </Link>
              </div>
            </article>

            <aside className="space-y-5 lg:sticky lg:top-24">
              <div className="card p-6">
                <h2 className="font-display font-semibold text-lg text-ink mb-3">
                  Questions?
                </h2>
                <p className="text-sm text-ink-soft mb-4">
                  Speak to our Singapore team about privacy, data or this policy.
                </p>
                <div className="space-y-3 text-sm">
                  <a
                    href={`mailto:${COMPANY_INFO.contacts.email}`}
                    className="flex items-center gap-2 text-ink hover:text-crimson transition-colors"
                  >
                    <Mail className="w-4 h-4 text-crimson" aria-hidden="true" />
                    {COMPANY_INFO.contacts.email}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.contacts.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 text-ink hover:text-crimson transition-colors"
                  >
                    <Phone className="w-4 h-4 text-crimson" aria-hidden="true" />
                    {COMPANY_INFO.contacts.phone}
                  </a>
                </div>
              </div>

              <div className="card p-6">
                <h2 className="font-display font-semibold text-lg text-ink mb-3">
                  Other legal pages
                </h2>
                <ul className="space-y-2 text-sm">
                  {otherDocuments.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-ink-soft hover:text-crimson transition-colors"
                      >
                        {item.title}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
