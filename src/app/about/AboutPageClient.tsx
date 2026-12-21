'use client';

import React from 'react';
import { useState } from 'react';
import { ArrowRight, Ship, Globe, PackageCheck, Shield, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { COMPANY_INFO, CERTIFICATIONS } from '@/data/company';
import { MARKETS, TRADE_LANES } from '@/data/markets';
import { BRANDS, CATALOGUE_GROUPS } from '@/data/brands';
import { cn } from '@/lib/utils';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';

export default function AboutPageClient() {
  const WHATSAPP = `https://wa.me/${COMPANY_INFO.contacts.whatsapp.replace(/\D/g, '')}`;
  const [filter, setFilter] = useState<'all' | keyof typeof CATALOGUE_GROUPS | 'energy-drinks'>('all');
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [selectedBrandName, setSelectedBrandName] = useState<string>('');
  const [selectedBrandDesc, setSelectedBrandDesc] = useState<string>('');
  const [selectedBrandProducts, setSelectedBrandProducts] = useState<string[]>([]);

  /* ── Hero ── */
  const heroHeading = 'Import & Export Worldwide.';

  /* ── Our story ── */
  const storySmallLabel = 'Since 2003 — till Date';
  const storyHeading = 'Dealing in FMCG food trade';
  const storyP1 = 'Founded in 2003 as AAA Exports Pte. Ltd., the company built its reputation as a reliable importer and exporter of brand-name foodstuffs — moving coffee and confectionery across the Gulf, and food preparations into South Asia.';
  const storyP2 = 'Today we operate as AAA Global Foods Pte. Ltd. from our Singapore headquarters, with storage hubs in Europe and Jebel Ali — importing, exporting and distributing FMCG food brands across South / North America, Asia, Middle East, Europe and Africa.';
  const storyP3 = 'We deal in brand names from Nestlé, Mars, Mondelez, Lindt, Ferrero and Bragg — serving wholesalers, Open Trade, HORECA and export markets with genuine products, reliable supply chains and the regulatory compliance to match.';

  /* ── Trade integrity items (from home page capabilities) ── */
  const tradeIntegrityItems = [
    {
      n: '01',
      t: 'Trade integrity',
      d: 'Transparent terms, genuine stock, quoted specs honoured.',
    },
    {
      n: '02',
      t: 'Reliable supply',
      d: 'Verified lanes from North / South America, Europe, Asia, Middle East and Africa',
    },
    {
      n: '03',
      t: 'Compliant & certified',
      d: 'SFA-compliant documentation, manufacturer certificates, Halal-certified lines where required.',
    },
  ];

  /* ── Brands section — only the six principal owners ── */
  const featuredBrands = BRANDS.filter((b) => b.isFeatured);

  return (
    <div>
      {/* Hero */}
      <section className="section bg-[var(--color-paper-sunk)] border-b border-[var(--color-hairline)]">
        <div className="container">
          <div className="max-w-3xl reveal">
            <span className="eyebrow">About Us</span>
            <div className="spectrum-rule mt-3 mb-6" style={{ maxWidth: 120 }} />
            <h1 className="font-display font-semibold text-4xl lg:text-6xl text-ink mb-6">
              {heroHeading}
            </h1>
            <p className="text-lg lg:text-xl text-ink-soft leading-relaxed">
              {COMPANY_INFO.description}
            </p>
          </div>
        </div>
      </section>

      {/* Our story ── */}
      <section className="section" id="story" aria-labelledby="story-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Our Story</span>
            <h2 id="story-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              {storyHeading}
            </h2>
          </header>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <article className="reveal space-y-6">
              <h3 className="font-display font-semibold text-2xl lg:text-3xl text-ink">
                Two decades in food trade
              </h3>
              <p className="text-ink-soft leading-relaxed">
                {storyP1}
              </p>
              <p className="text-ink-soft leading-relaxed">
                {storyP2}
              </p>
              <p className="text-ink-soft leading-relaxed">
                {storyP3}
              </p>
            </article>

            <aside className="reveal reveal-delay-1 space-y-4">
              {[
                { icon: Ship, t: 'Import & Export', d: 'Brazil → Singapore, Singapore → Africa' },
                { icon: Globe, t: 'Regional Distribution', d: 'Singapore hub serving SEA and the Middle East' },
                { icon: Shield, t: 'Compliant & ACRA-Registered', d: 'UEN 200309786E, Live Company' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.t} className="flex items-start gap-4 p-4 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-xl">
                    <Icon
                      className="w-6 h-6 text-[var(--color-accent)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display font-semibold text-ink">{item.t}</h4>
                      <p className="text-sm text-ink-soft">{item.d}</p>
                    </div>
                  </div>
                );
              })}
            </aside>
          </div>
        </div>
      </section>

      {/* Trade integrity items ── */}
      <section className="section section--ivory" aria-labelledby="why-heading">
        <div className="container">
          <header className="section-head reveal">
            <span className="eyebrow">Capabilities</span>
            <h2 id="why-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Trade you can rely on.
            </h2>
          </header>
          <div className="grid md:grid-cols-3 gap-6">
            {tradeIntegrityItems.map((p) => (
              <article key={p.n} className="card reveal" style={{ padding: 'var(--space-6)' }}>
                <div
                  className="font-display font-semibold"
                  style={{
                    width: 40, height: 40, display: 'grid', placeItems: 'center',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--color-gold-tint)',
                    color: 'var(--color-gold-deep)',
                    marginBottom: 'var(--space-4)',
                  }}
                >
                  {p.n}
                </div>
                <h3 className="font-display font-semibold text-lg text-ink">{p.t}</h3>
                <p className="text-sm text-ink-soft mt-1">{p.d}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3 reveal">
            <Link href="/our-brands" className="btn btn--primary">
              <Globe className="w-4 h-4" aria-hidden="true" />
              See the portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Brands section ── */}
      <section className="section section--white" style={{ paddingTop: '0px', paddingBottom: '32px' }}>
        <div className="wrap">
          <div className="max-w-3xl reveal" style={{ maxWidth: '100%' }}>
            <p className="text-lg text-ink-soft leading-relaxed">
              Singapore-based importer, exporter and distributor of brand-name foodstuffs. Representing
              internationally recognised brands including Nestlé, Mars, Mondelez, Lindt, Ferrero and Bragg
              across chocolate, coffee, culinary, snacks and natural food categories.
            </p>
          </div>
        </div>
      </section>

      {/* Brand logo marquee ── */}
      <section className="marquee" aria-labelledby="marquee-heading">
        <div className="wrap">
          <p className="marquee__label eyebrow" id="marquee-heading" style={{ justifyContent: 'center' }}>
            Brands we deal in
          </p>
          <div className="marquee__track" aria-hidden="true">
            {[...featuredBrands, ...featuredBrands].map((m, i) => (
              <div key={i} className="marquee__item" style={{ ['--brand' as any]: 'var(--color-accent)' }}>
                <img
                          src={m.logo}
                          alt={m.name}
                          className="h-6 w-auto object-contain"
                          loading="lazy"
                          style={{ transform: `scale(${m.scale || 1})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogue — the 5 groups (white background, original logos) ── */}
      <section className="section section--white" id="catalogue" aria-labelledby="catalogue-heading">
        <div className="wrap">
          <header className="section-head reveal">
            <span className="eyebrow">Catalogue</span>
            <h2 id="catalogue-heading">Five categories. One partner.</h2>
            <p>Every line we deal in, grouped by category. Click a brand card to see the exact products we move.</p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {CATALOGUE_GROUPS.filter((g) => g.id !== 'energy-drinks').map((group) => (
              <div key={group.id} className="reveal">
                <h3 className="font-display font-semibold text-sm lg:text-base text-[var(--color-accent)] uppercase tracking-wider mb-4">
                  {group.name}
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {BRANDS.filter((b) => b.group === group.id && b.isFeatured).map((brand) => (
                    <div key={brand.id} className="border border-[var(--color-hairline)] rounded-lg p-3 flex flex-col items-center">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="w-10 h-10 object-contain mb-2"
                        style={{ objectFit: 'contain' }}
                      />
                      <span className="text-xs text-[var(--color-ink-soft)] mt-1">{brand.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership enquiry ── */}
      <section className="section" id="partnerships" aria-labelledby="partnerships-heading">
        <div className="wrap">
          <header className="section-head reveal text-center" style={{ marginInline: 'auto' }}>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Trade Enquiries</span>
            <h2 id="partnerships-heading">Need bulk supply or export?</h2>
            <p>Direct import/export desk at AAA Global Foods — quotes for wholesale, retail listing and export orders.</p>
          </header>
          <div className="grid md:grid-cols-3 gap-6">
            { [
              { title: 'Wholesale Supply', desc: 'Modern trade, general trade, HORECA and e-commerce replenishment.', href: '/contact-us?type=wholesale' },
              { title: 'Import & Export', desc: 'Full-cycle export documentation, customs clearance, freight and compliance.', href: '/contact-us' },
              { title: 'Become a Supplier', desc: 'List your principal in our network — category-exclusive territories available.', href: '/contact-us?type=supplier' },
            ].map((p) => (
              <article key={p.title} className="reveal card p-6 text-center">
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{p.title}</h3>
                <p className="text-sm text-ink-soft mb-4">{p.desc}</p>
                <Link href={p.href} className="btn btn--ghost inline-flex">
                  Enquire
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA ── */}
      <section className="section bg-[var(--color-surface-inverse)] text-[var(--color-ink-inverse)] text-center">
        <div className="container">
          <h2 className="font-display font-semibold text-4xl lg:text-5xl mb-4">Ready to work with us?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'oklch(80% 0.008 60)' }}>
            Import · Export · Distribution · Wholesale. One conversation starts it all.
          </p>
        </div>
      </section>
    </div>
  );
}