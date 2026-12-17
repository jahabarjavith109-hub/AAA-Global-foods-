'use client';

import React from 'react';
import { ArrowRight, Ship, Globe, PackageCheck, Shield, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { COMPANY_INFO, MILESTONES, LEADERSHIP, CERTIFICATIONS } from '@/data/company';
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
                across Singapore, Southeast Asia, the Middle East and Bangladesh.
              </p>
              <p className="text-ink-soft leading-relaxed">
                We are a <strong>dealer in brand-name foodstuffs</strong> — Nestlé, Mars, Mondelez, PepsiCo and
                Bragg — serving retail, HORECA and export markets with genuine product, documented supply
                chains, and the regulatory compliance to match.
              </p>
            </article>

            <aside className="reveal reveal-delay-1 space-y-4">
              {[

                { icon: Ship, t: 'Import & Export', d: 'Brazil → Singapore, Singapore → Bangladesh, Jordan, GCC' },

                { icon: Globe, t: 'Regional Distribution', d: 'Singapore hub serving SEA and the Middle East' },

                { icon: PackageCheck, t: 'Authorised Dealership', d: 'Nestlé, Mars, Mondelez, PepsiCo, Bragg' },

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

      {/* Milestones */}
      <section className="section bg-[var(--color-paper-sunk)] border-y border-[var(--color-hairline)]" aria-labelledby="milestones-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Timeline</span>
            <h2 id="milestones-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Milestones
            </h2>
          </header>
          <dl className="space-y-4 max-w-3xl" role="list">
            {MILESTONES.map((milestone) => (

              <div key={milestone.year} className="reveal flex gap-6 items-start">

                <dt className="flex-shrink-0 w-16 font-display font-semibold text-2xl text-[var(--color-accent)] tabular-nums">

                  {milestone.year}

                </dt>

                <dd className="text-ink-soft leading-relaxed pt-1">{milestone.event}</dd>

              </div>

            ))}
          </dl>
        </div>
      </section>

      {/* Leadership */}
      <section className="section" aria-labelledby="leadership-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Leadership</span>
            <h2 id="leadership-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Leadership
            </h2>
          </header>
          <div className="grid md:grid-cols-2 gap-8">
            {LEADERSHIP.map((leader) => (

              <article key={leader.name} className="reveal card p-6">

                <div className="flex items-start gap-4">

                  <div className="w-16 h-16 rounded-lg bg-[var(--color-surface)] border border-[var(--color-hairline)] flex items-center justify-center flex-shrink-0">

                    <span className="font-display font-semibold text-2xl text-[var(--color-accent)]">

                      {leader.name.charAt(0)}

                    </span>

                  </div>

                  <div>

                    <h3 className="font-display font-semibold text-xl text-ink">{leader.name}</h3>
                    <p className="font-mono text-xs text-[var(--color-accent)] uppercase tracking-wider mb-2">{leader.role}</p>
                    <p className="text-sm text-ink-soft">{leader.bio}</p>

                  </div>

                </div>

              </article>

            ))}
          </div>
        </div>
      </section>

      {/* Our Other Businesses */}
      <section className="section" id="other-businesses" aria-labelledby="other-businesses-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal text-center" style={{ marginInline: 'auto' }}>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Our Other Businesses</span>
            <h2 id="other-businesses-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Diverse businesses. One shared vision.
            </h2>
            <p className="text-lg text-ink-soft mt-3 max-w-2xl mx-auto">
              Beyond AAA Global Foods, our business portfolio extends across consumer brands
              and global markets.
            </p>
          </header>

          <div className="flex flex-wrap justify-center gap-6" role="list">

            <article className="reveal card p-6 flex flex-col w-full max-w-sm">
              <div className="flex items-center gap-4 mb-4">
                <img src="/brands/hmn-global-brands.svg" alt="HMN Global Brands Pte. Ltd." className="h-12 w-auto object-contain max-w-[160px]" />
              </div>
              <h3 className="font-display font-semibold text-xl text-ink mb-1">HMN Global Brands Pte. Ltd.</h3>
              <p className="font-mono text-xs text-[var(--color-accent)] uppercase tracking-wider mb-3">
                Perfumes, Toiletries & Global FMCG Brands
              </p>
              <p className="text-sm text-ink-soft leading-relaxed mb-4 flex-1">
                Specialising in perfumes, toiletries, and internationally recognised consumer brands.
              </p>
              <a href="https://hmn-sg.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn--ghost inline-flex">
                Explore HMN Global Brands
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>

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
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact-us" className="btn btn--red text-lg px-8 py-3">
              Send an Enquiry
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <WhatsAppLink
              href={`https://wa.me/${COMPANY_INFO.contacts.whatsapp.replace(/\D/g, '')}?text=Hello%20AAA%20Global%20Foods%2C%20I%20would%20like%20to%20enquire%20about%20your%20products.`}
              className="btn btn--ghost text-lg px-8 py-3"
              style={{ borderColor: 'oklch(100% 0 0 / 0.3)', color: 'var(--color-ink-inverse)' }}
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" /> Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
