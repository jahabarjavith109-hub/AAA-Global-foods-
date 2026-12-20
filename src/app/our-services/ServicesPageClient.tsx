'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Ship, Truck, Network, MessageCircle } from 'lucide-react';
import { SERVICES } from '@/data/markets';
import { COMPANY_INFO } from '@/data/company';
import { cn } from '@/lib/utils';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';

const steps = [
  { num: '01', title: 'Discover', desc: 'Needs assessment, category analysis, market fit evaluation' },
  { num: '02', title: 'Propose', desc: 'Customised solution, commercial terms, timeline, compliance check' },
  { num: '03', title: 'Execute', desc: 'Onboarding, documentation, first shipment, quality validation' },
  { num: '04', title: 'Optimise', desc: 'Performance review, demand forecasting, continuous improvement' },
];

const WHATSAPP = `https://wa.me/${COMPANY_INFO.contacts.whatsapp.replace(/\D/g, '')}`;

export default function ServicesPageClient() {
  return (
    <div>
      {/* Hero */}
      <section className="section bg-[var(--color-paper-sunk)] border-b border-[var(--color-hairline)]">
        <div className="container">
          <div className="max-w-3xl reveal">
            <span className="eyebrow">Our Services</span>
            <div className="spectrum-rule mt-3 mb-6" style={{ maxWidth: 120 }} />
            <h1 className="font-display font-semibold text-4xl lg:text-6xl text-ink mb-6">
              Three capabilities.
              <br />
              <span className="text-[var(--color-accent)]">One accountable partner.</span>
            </h1>
            <p className="text-lg lg:text-xl text-ink-soft leading-relaxed">
              Import &amp; export management · B2B distribution across every channel ·
              Integrated supply chain. Singapore HQ, verified lanes to GCC, Southeast Asia and Bangladesh.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">What We Do</span>
            <h2 id="services-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Services
            </h2>
          </header>

          <div className="grid md:grid-cols-3 gap-6" role="list">
            {SERVICES.map((service) => (
              <article key={service.id} className="reveal card p-6 lg:p-8 h-full flex flex-col" id={service.id}>
                <div className="w-12 h-12 rounded-lg bg-[var(--color-accent-tint)] flex items-center justify-center mb-4">
                  {service.id === 'import-export' && <Ship className="w-6 h-6 text-[var(--color-accent)]" aria-hidden="true" />}
                  {service.id === 'distribution' && <Truck className="w-6 h-6 text-[var(--color-accent)]" aria-hidden="true" />}
                  {service.id === 'supply-chain' && <Network className="w-6 h-6 text-[var(--color-accent)]" aria-hidden="true" />}
                </div>
                <h3 className="font-display font-semibold text-lg lg:text-xl text-ink mb-3">
                  {service.name}
                </h3>
                <p className="text-sm text-ink-soft mb-5 flex-1">
                  {service.shortDescription}
                </p>
                <ul className="space-y-2 mb-6 text-sm text-ink-soft" role="list">
                  {service.features.slice(0, 3).map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] flex-shrink-0 mt-2" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {service.features.length > 3 && (
                    <li className="flex items-start gap-2 text-[var(--color-accent)] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] flex-shrink-0 mt-2" aria-hidden="true" />
                      <span>+{service.features.length - 3} more</span>
                    </li>
                  )}
                </ul>
                <Link
                  href={`/contact-us#${service.enquiryType}`}
                  className="btn btn--ghost mt-auto"
                >
                  Enquire about {service.name}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

/* Distribution & Wholesale */

      <section className="section" id="distribution-wholesale">
        <div className="container">
          <div className="reveal">
            <h2 className="font-display font-semibold text-4xl lg:text-5xl text-ink mb-6">
              Distribution & Wholesale
            </h2>
            <p className="text-ink-soft leading-relaxed mb-8">
              B2B distribution network across Singapore and regional markets, providing warehousing,
              last-mile delivery, and distribution across modern trade, general trade, and food service channels.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="reveal p-6 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-lg">
              <h3 className="font-display font-semibold text-2xl text-ink mb-4">Temperature-Controlled Warehousing</h3>
              <ul className="space-y-3 text-ink-soft">
                <li>Ambient storage</li>
                <li>Chilled storage</li>
                <li>Frozen storage</li>
              </ul>
            </div>
            <div className="reveal p-6 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-lg">
              <h3 className="font-display font-semibold text-2xl text-ink mb-4">Modern Trade</h3>
              <ul className="space-y-3 text-ink-soft">
                <li>Supermarkets</li>
                <li>Hypermarkets</li>
              </ul>
            </div>
            <div className="reveal p-6 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-lg">
              <h3 className="font-display font-semibold text-2xl text-ink mb-4">General Trade</h3>
              <ul className="space-y-3 text-ink-soft">
                <li>Provision shops</li>
                <li>Mini-marts</li>
                <li>Traditional retailers</li>
              </ul>
            </div>
            <div className="reveal p-6 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-lg">
              <h3 className="font-display font-semibold text-2xl text-ink mb-4">Food Service (HORECA)</h3>
              <ul className="space-y-3 text-ink-soft">
                <li>Hotels</li>
                <li>Restaurants</li>
                <li>Cafés</li>
                <li>Catering businesses</li>
                <li>Airlines</li>
              </ul>
            </div>
            <div className="reveal p-6 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-lg">
              <h3 className="font-display font-semibold text-2xl text-ink mb-4">Supply Chain Management</h3>
              <ul className="space-y-3 text-ink-soft">
                <li>Inventory management</li>
                <li>Demand forecasting</li>
                <li>Last-mile delivery</li>
              </ul>
            </div>
          </div>
          <div className="text-center mt-8 reveal">
            <Link href="/contact-us" className="btn btn--red text-lg px-8 py-3">
              Start an Enquiry
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Service Detail Sections */}
      <section className="section bg-[var(--color-paper-sunk)] border-y border-[var(--color-hairline)]" aria-labelledby="service-details-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal">
            <span className="eyebrow">Details</span>
            <h2 id="service-details-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              Service Details
            </h2>
          </header>

          <div className="space-y-12 lg:space-y-16">
            {SERVICES.map((service) => (
              <article key={service.id} className="reveal card p-6 lg:p-8">
                <header className="mb-6">
                  <span className="font-mono text-xs text-[var(--color-accent)] uppercase tracking-wider">
                    {service.enquiryType.replace('-', ' ')}
                  </span>
                  <h3 className="font-display font-semibold text-2xl lg:text-3xl text-ink mt-1">
                    {service.name}
                  </h3>
                  <p className="text-ink-soft leading-relaxed mt-3 max-w-3xl">
                    {service.description}
                  </p>
                  <ul className="grid md:grid-cols-2 gap-3 mt-6" role="list">
                    {service.features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-3 p-3 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-lg">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] flex-shrink-0 mt-2" aria-hidden="true" />
                        <span className="text-sm text-ink">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/contact-us#${service.enquiryType}`}
                    className="btn btn--primary inline-flex mt-6"
                  >
                    Start an Enquiry
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </header>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="section" aria-labelledby="process-heading">
        <div className="container">
          <header className="mb-12 lg:mb-16 reveal text-center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>How We Work</span>
            <h2 id="process-heading" className="font-display font-semibold text-4xl lg:text-5xl text-ink mt-3">
              The path to first shipment
            </h2>
            <p className="text-lg text-ink-soft mt-3 max-w-2xl mx-auto">
              From first conversation to steady-state supply — structured, transparent, accountable.
            </p>
          </header>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {steps.map((step) => (
              <article key={step.num} className="reveal card p-6 text-center">
                <div className="font-display font-semibold text-4xl text-[var(--color-accent)] mb-3">{step.num}</div>
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-ink-soft">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-[var(--color-surface-inverse)] text-[var(--color-ink-inverse)] text-center">
        <div className="container">
          <h2 className="font-display font-semibold text-4xl lg:text-5xl mb-4">
            Which service fits your need?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'oklch(80% 0.008 60)' }}>
            Import &amp; export · Distribution · Supply chain. One conversation starts it all.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact-us" className="btn btn--red text-lg px-8 py-3">
              Send an Enquiry
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <WhatsAppLink href={`${WHATSAPP}?text=Hello%20AAA%20Global%20Foods%2C%20I%20would%20like%20to%20discuss%20your%20services.`} className="btn btn--ghost text-lg px-8 py-3" style={{ borderColor: 'oklch(100% 0 0 / 0.3)', color: 'var(--color-ink-inverse)' }}>
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
