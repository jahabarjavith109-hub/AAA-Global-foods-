'use client';

import React from 'react';
import { ArrowRight, Ship, Globe, PackageCheck, Shield, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { COMPANY_INFO, CERTIFICATIONS } from '@/data/company';
import { MARKETS, TRADE_LANES } from '@/data/markets';
import { cn } from '@/lib/utils';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';

export default function AboutPageClient() {
  const WHATSAPP = `https://wa.me/${COMPANY_INFO.contacts.whatsapp.replace(/\D/g, '')}`;

  return (
    <div>
      {/* Hero */}

      <section className="section bg-[var(--color-paper-sunk)] border-b border-[var(--color-hairline)]">
        <div className="container">
          <div className="max-w-3xl reveal">
            <span className="eyebrow">About Us</span>
            <div className="spectrum-rule mt-3 mb-6" style={{ maxWidth: 120 }} />
            <h1 className="font-display font-semibold text-4xl lg:text-6xl text-ink mb-6">
              Brand-name foodstuffs,
              <br />
              <span className="text-[var(--color-accent)]">moved worldwide.</span>
            </h1>
            <p className="text-lg lg:text-xl text-ink-soft leading-relaxed">
              {COMPANY_INFO.description}
            </p>
          </div>
        </div>
      </section>

      {/* Story */}

      <section className="section" id="story" aria-labelledby="story-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Our Story</span>
            <h2 id="story-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Since 2003 — from AAA Exports to AAA Global Foods
            </h2>
          </header>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <article className="reveal space-y-6">
              <h3 className="font-display font-semibold text-2xl lg:text-3xl text-ink">
                Two decades in food trade
              </h3>
              <p className="text-ink-soft leading-relaxed">
                Founded in 2003 as <strong>AAA Exports Pte. Ltd.</strong>, the company built its reputation
                as a reliable importer and exporter of brand-name foodstuffs — moving coffee from Brazil,
                confectionery across the Gulf, and food preparations into South Asia.
              </p>
              <p className="text-ink-soft leading-relaxed">
                Today we operate as <strong>AAA Global Foods Pte. Ltd.</strong> from our Singapore headquarters
                at Ubi Techpark — importing, exporting and distributing the world's most recognised food brands
                across Singapore, Southeast Asia, the Middle East, and Africa.
              </p>
              <p className="text-ink-soft leading-relaxed">
                We are a <strong>dealer in brand-name foodstuffs</strong> — Nestlé, Mars, Mondelez, PepsiCo, and Bragg
                — serving retail, HORECA and export markets with genuine product, documented supply
                chains, and the regulatory compliance to match.
              </p>
            </article>

            <aside className="reveal reveal-delay-1 space-y-4">
              {[

                { icon: Ship, t: 'Import & Export', d: 'Brazil → Singapore, Singapore → Bangladesh, Jordan, GCC' },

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

<section className="section" id="company-history" aria-labelledby="company-history-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Company History</span>
            <h2 id="company-history-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Two decades in food trade
            </h2>
          </header>
          <div className="reveal">
            <p className="text-ink-soft leading-relaxed mb-6">
              Founded in 2003 as <strong>AAA Exports Pte. Ltd.</strong>, the company built its reputation
              as a reliable importer and exporter of brand-name foodstuffs — moving coffee from Brazil,
              confectionery across the Gulf, and food preparations into South Asia.
            </p>
            <p className="text-ink-soft leading-relaxed mb-6">
              Today, we operate as <strong>AAA Global Foods Pte. Ltd.</strong> from our Singapore headquarters
              at Ubi Techpark, importing, exporting and distributing the world's most recognised food brands
              across Southeast Asia, the Middle East, and Africa.
            </p>
            <p className="text-ink-soft leading-relaxed">
              Our journey began with coffee trade from Brazil, expanded into confectionery distribution
              across the Gulf, and grew to include culinary products, snacks, and natural food categories.
              We have served retail, HORECA, and international export markets with genuine products,
              reliable supply chains, and the regulatory compliance required for global distribution.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-[var(--color-paper-sunk)] border-y border-[var(--color-hairline)]" id="capabilities" aria-labelledby="capabilities-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Three capabilities.</span>
            <h2 id="capabilities-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Three capabilities. One accountable partner.
            </h2>
          </header>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="reveal">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-tint)] flex items-center justify-center mb-6 text-[var(--color-accent)]">
                <ArrowRight className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-ink mb-4">Import & Export Management</h3>
              <p className="text-ink-soft leading-relaxed">
                Professional import and export management for international food brands and business partners.
                Manage cross-border trade, sourcing, documentation, and regulatory compliance.
              </p>
            </div>
            <div className="reveal">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-tint)] flex items-center justify-center mb-6 text-[var(--color-accent)]">
                <Ship className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-ink mb-4">B2B Distribution Across Every Channel</h3>
              <p className="text-ink-soft leading-relaxed">
                End-to-end B2B distribution serving wholesalers, retailers, supermarkets, food service operators,
                and regional business partners.
              </p>
            </div>
            <div className="reveal">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-tint)] flex items-center justify-center mb-6 text-[var(--color-accent)]">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-ink mb-4">Integrated Supply Chain</h3>
              <p className="text-ink-soft leading-relaxed">
                Coordinated supply-chain operations covering warehousing, temperature-controlled storage,
                inventory management, demand forecasting, and distribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trade lanes */}

      <section className="section bg-[var(--color-paper-sunk)] border-y border-[var(--color-hairline)]" id="trade" aria-labelledby="trade-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Import & Export</span>
            <h2 id="trade-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Verified trade lanes
            </h2>
            <p className="text-lg text-ink-soft mt-3 max-w-2xl">
              From public customs-trade records — the corridors we move through.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-6" role="list">
            {TRADE_LANES.map((lane) => (

              <article key={lane.id} className="reveal card p-6">

                <h3 className="font-display font-semibold text-lg text-ink">{lane.from}</h3>
                <p className="text-sm text-[var(--color-accent)] font-semibold my-1">→ {lane.to}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-soft list-disc list-inside">
                  {lane.products.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <dl className="mt-4 pt-4 border-t border-[var(--color-hairline)] grid grid-cols-2 gap-2 text-xs text-[var(--color-ink-faint)]">

                  <div>
                    <dt className="font-semibold uppercase tracking-wider">Frequency</dt>
                    <dd>{lane.frequency}</dd>
                  </div>

                  {lane.volume && (

                    <div>

                      <dt className="font-semibold uppercase tracking-wider">Volume</dt>
                      <dd>{lane.volume}</dd>

                    </div>

                  )}

                </dl>
              </article>

            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}

      <section className="section" id="certifications" aria-labelledby="certifications-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Compliance</span>
            <h2 id="certifications-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Certifications
            </h2>
            <p className="text-lg text-ink-soft mt-3 max-w-2xl">
              Registered, licensed and compliant — with manufacturer certifications across our distributed portfolio.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {CERTIFICATIONS.map((cert) => (

              <article key={cert.name} className="reveal card p-6 text-center">

                <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center bg-[var(--color-accent-tint)]">

                  {cert.logo ? (

                    <img src={cert.logo} alt="" className="w-12 h-12 object-contain" />

                  ) : (

                    <span className="font-display font-semibold text-2xl text-[var(--color-accent)]">{cert.name.charAt(0)}</span>

                  )}

                </div>

                <h3 className="font-display font-semibold text-base text-ink mb-1">{cert.name}</h3>
                <p className="text-xs text-graphite-light mb-2">{cert.issuer}</p>
                <p className="text-sm text-ink-soft">{cert.scope}</p>

              </article>

            ))}
          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="section bg-[var(--color-surface-inverse)] text-[var(--color-ink-inverse)] text-center">
        <div className="container">
          <h2 className="font-display font-semibold text-4xl lg:text-5xl mb-4">
            Want to work with us?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'oklch(80% 0.008 60)' }}>
            Import · Export · Distribution · Wholesale. One conversation starts it all.
          </p>
        </div>
      </section>

      {/* Other Businesses */}
      <section className="section" id="other-businesses">
        <div className="container">
          <div className="reveal">
            <h2 className="font-display font-semibold text-4xl lg:text-5xl text-ink mb-8 text-center">Our Other Businesses</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {/* HMN Card */}
              <a
                href="https://hmn-sg.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit HMN website"
                className="group hover:opacity-90 transition-opacity duration-200">
                <div className="border border-border rounded-lg shadow-sm hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-2)] p-4 flex flex-col items-center">
                  <img
                    src="/brands/hmn-global-brands.png"
                    alt="HMN Global Brands Pte. Ltd"
                    className="w-24 h-20 object-contain mb-2 transition-transform group-hover:scale-105"
                    style={{ filter: 'brightness(0) saturate(100%)' }}
                    loading="lazy"/>
                  <span className="text-center text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent)] underline decoration-transparent hover:decoration-[var(--color-accent)] transition-colors">
                    HMN Global Brands Pte. Ltd
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}