'use client';

import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Grid, MessageCircle, X } from 'lucide-react';
import Link from 'next/link';
import { BRANDS, CATALOGUE_GROUPS, type CatalogueBrand, type CatalogueGroupId } from '@/data/brands';
import { PRODUCTS, getProductsByBrand } from '@/data/products';
import { COMPANY_INFO } from '@/data/company';
import { cn } from '@/lib/utils';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';

const ALL_LOGO_MARQUEE = BRANDS.map((b) => ({ name: b.name, logo: b.logo, scale: b.scale }));
const WHATSAPP = `https://wa.me/${COMPANY_INFO.contacts.whatsapp.replace(/\D/g, '')}`;

const COLLECTION_COLORS: Record<CatalogueGroupId, string> = {
  confectionery: 'oklch(30% 0.09 22)',
  coffee: 'oklch(34% 0.08 75)',
  'energy-drinks': 'oklch(38% 0.12 25)',
  food: 'oklch(32% 0.08 245)',
  natural: 'oklch(28% 0.07 155)',
  snacks: 'oklch(32% 0.09 340)',
};

function ProductCard({ product }: { product: (typeof PRODUCTS)[number] }) {
  const brand = BRANDS.find((b) => b.id === product.brandId);
  return (
    <article className="card overflow-hidden group">
      <div className="aspect-square bg-[var(--color-paper-sunk)] relative overflow-hidden">
        {product.primaryImage ? (
          <img
            src={product.primaryImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        <span className="absolute top-3 left-3 badge font-body">{product.category}</span>
        {brand?.logo ? (
          <span className="absolute top-3 right-3 bg-[var(--color-surface-glass)] backdrop-blur-sm rounded-md px-2 py-1.5 border border-[var(--color-hairline)] shadow-sm">
            <img src={brand.logo} alt={brand.name} title={brand.name} className="h-5 w-auto object-contain max-w-[88px]" />
          </span>
        ) : null}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          {brand ? (
            <span className="badge badge-accent font-body">{brand.name}</span>
          ) : (
            <span className="badge font-body">{product.brandId}</span>
          )}
        </div>
        <h3 className="font-display font-semibold text-base lg:text-lg text-ink mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-ink-soft mb-3 line-clamp-2">{product.shortDescription}</p>
        <Link
          href={`/contact-us?product=${product.slug}`}
          className="text-[var(--color-accent)] font-medium text-sm inline-flex items-center gap-1 hover:underline"
        >
          Enquire about this line
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function BrandsPageClient() {
  const [filter, setFilter] = useState<'all' | CatalogueGroupId>('all');
  const [detail, setDetail] = useState<CatalogueBrand | null>(null);
  const showroomRef = useRef<HTMLDivElement>(null);

  const grouped = useMemo(
    () =>
      CATALOGUE_GROUPS.map((group) => ({
        group,
        brands: BRANDS.filter((b) => b.group === group.id),
      })),
    []
  );

  const collections = filter === 'all' ? grouped : grouped.filter((g) => g.group.id === filter);

  const detailProducts = detail ? getProductsByBrand(detail.id) : [];

  const openDetail = (brand: CatalogueBrand) => setDetail(brand);
  const closeDetail = () => setDetail(null);

  return (
    <div>
      {/* Hero */}
      <section className="section bg-[var(--color-paper-sunk)] border-b border-[var(--color-hairline)]">
        <div className="wrap">
          <div className="max-w-3xl reveal">
            <span className="eyebrow">Our Brands</span>
            <div className="spectrum-rule mt-3 mb-6" style={{ maxWidth: 120 }} />
            <h1 className="font-display font-semibold text-4xl lg:text-6xl text-ink mb-6">
              The portfolio we
              <br />
              <span className="text-[var(--color-accent)]">import and distribute.</span>
            </h1>
            <p className="text-lg lg:text-xl text-ink-soft leading-relaxed">
              AAA Global Foods is Singapore’s import-export and wholesale dealer in brand-name foodstuffs —
              Nestlé, Mars, Mondelez, PepsiCo and Bragg. Chocolates, coffee, culinary, snacks and natural
              food products, across retail, food service and export markets.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#catalogue" className="btn btn--primary">
                View the catalogue
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <WhatsAppLink href={`${WHATSAPP}?text=Hello%20AAA%20Global%20Foods%2C%20I%20would%20like%20a%20quote`} className="btn btn--ghost">
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> Request a quote
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>

      {/* Brand portfolio introduction */}
      <section className="section section--white" style={{ paddingTop: '0px', paddingBottom: '32px' }}>
        <div className="wrap">
          <div className="max-w-3xl reveal" style={{ maxWidth: '100%' }}>
            <p className="text-lg text-ink-soft leading-relaxed">
              Singapore-based importer, exporter and distributor of brand-name foodstuffs. Representing
              internationally recognised brands including Nestlé, Mars, Mondelez, PepsiCo and Bragg across
              chocolate, coffee, culinary, snacks and natural food categories.
            </p>
          </div>
        </div>
      </section>

      {/* Stat ledger */}
      <section className="ledger">
        <div className="wrap">
          <div className="ledger__grid">
            {[
              { n: String(BRANDS.length), l: 'Brands represented' },
              { n: String(CATALOGUE_GROUPS.length), l: 'Catalogue categories' },
              { n: '6+', l: 'Active markets' },
              { n: '23+', l: 'Years in trade' },
            ].map((s) => (
              <div key={s.l} className="ledger__cell">
                <div className="ledger__num">{s.n}</div>
                <div className="ledger__label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand logo marquee */}
      <section className="marquee" aria-labelledby="marquee-heading">
        <div className="wrap">
          <p className="marquee__label eyebrow" id="marquee-heading" style={{ justifyContent: 'center' }}>
            Brands we deal in
          </p>
          <div className="marquee__track" aria-hidden="true">
            {[...ALL_LOGO_MARQUEE, ...ALL_LOGO_MARQUEE].map((m, i) => (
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

      {/* Catalogue — the 5 groups (white background, original logos) */}
      <section className="section section--white" id="catalogue" aria-labelledby="catalogue-heading">
        <div className="wrap">
          <header className="section-head reveal">
            <span className="eyebrow">Catalogue</span>
            <h2 id="catalogue-heading">Five categories. One partner.</h2>
            <p>Every line we deal in, grouped by category. Click a brand card to see the exact products we move.</p>
          </header>

          <div className="grid gap-10 md:gap-12">
            {grouped.map(({ group, brands }) => (
              <div key={group.id} id={group.id} className="reveal">
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="font-display text-2xl lg:text-3xl font-semibold text-[var(--color-accent)] leading-none">{group.index}</span>
                  <div>
                    <h3 className="font-display font-semibold text-xl lg:text-2xl text-ink">{group.name}</h3>
                    <p className="text-sm text-ink-soft mt-0.5 max-w-xl">{group.description}</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {brands.map((brand) => {
                    const brandProducts = getProductsByBrand(brand.id);
                    return (
                      <button
                        key={brand.id}
                        onClick={() => {
                          setFilter(brand.group);
                          setDetail(brand);
                          setTimeout(() => {
                            showroomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }, 50);
                        }}
                        className="text-left bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-xl p-5 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-2)] hover:border-[var(--color-accent-tint-2)] cursor-pointer group"
                        aria-label={`View the ${brand.name} range`}
                      >
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          className="h-10 w-auto object-contain object-left max-w-[70%]"
                          loading="lazy"
                          style={{ transform: `scale(${brand.scale || 1})` }}
                        />
                        <div className="mt-auto">
                          <h4 className="font-display font-semibold text-ink group-hover:text-[var(--color-accent)] transition-colors">{brand.name}</h4>
                          <p className="text-xs text-ink-soft mt-0.5">{brand.owner}</p>
                          <p className="text-sm text-[var(--color-ink-soft)] mt-2">{brand.tagline}</p>
                          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                            {brandProducts.length > 0
                              ? `${brandProducts.length} product${brandProducts.length !== 1 ? 's' : ''}`
                              : 'Range on request'}
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HMN premium digital showroom ─────────────────────────── */}
      <section
        className="showroom"
        id="showroom"
        ref={showroomRef}
        aria-labelledby="showroom-title"
      >
        <div className="wrap">
          <div className="showroom__header">
            <h3 className="showroom__title">Digital Showroom</h3>
            <p className="showroom__subtitle">
              Filter by category, then click a brand card to see the products we move.
            </p>
          </div>

          {/* Filter pills */}
          <div className="showroom__filters" role="tablist" aria-label="Filter by category">
            <button
              className={cn('showroom__filter', filter === 'all' && 'is-active')}
              onClick={() => setFilter('all')}
              role="tab"
              aria-selected={filter === 'all'}
            >
              All
            </button>
            {CATALOGUE_GROUPS.map((g) => (
              <button
                key={g.id}
                className={cn('showroom__filter', filter === g.id && 'is-active')}
                onClick={() => setFilter(g.id)}
                role="tab"
                aria-selected={filter === g.id}
              >
                {g.name}
              </button>
            ))}
          </div>

          {/* Collection stage */}
          <div className={cn('showroom__stage', filter === 'all' && 'is-all')}>
            {grouped.map(({ group, brands }) => {
              const color = COLLECTION_COLORS[group.id];
              return (
                <div
                  key={group.id}
                  className={cn('showroom__collection', (filter === 'all' || filter === group.id) && 'is-active')}
                  style={{ ['--collection-color' as any]: color }}
                >
                  <div className="collection__hero" style={{ background: color }}>
                    <div className="collection__bg" style={{ background: `radial-gradient(circle at 82% 12%, ${color} 0%, transparent 58%)` }} />
                    <div className="collection__content">
                      <span className="collection__badge">{group.index}</span>
                      <h4>{group.name}</h4>
                      <p>{group.description}</p>
                    </div>
                  </div>
                  <div className="collection__brands">
                    {brands.map((brand) => (
                      <div
                        key={brand.id}
                        className="brand-card"
                        style={{ ['--collection-color' as any]: color }}
                        onClick={() => openDetail(brand)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(brand); } }}
                        aria-label={`Open ${brand.name} products`}
                      >
                        <img
                          className="brand-card__logo"
                          src={brand.logo}
                          alt={brand.name}
                          loading="lazy"
                          style={{ transform: `scale(${brand.scale || 1})` }}
                        />
                        <span className="brand-card__name">{brand.name}</span>
                        <span className="brand-card__hint">View range</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detail panel (modal) */}
          <div className={cn('showroom__detail', detail && 'is-open')} onClick={closeDetail}>
            <button className="detail__close" onClick={closeDetail} aria-label="Close details">×</button>
            {detail ? (
              <div className="detail__content" onClick={(e) => e.stopPropagation()}>
                <div className="detail__header">
                  <img className="detail__logo" src={detail.logo} alt={detail.name} />
                  <div className="detail__info">
                    <h5>{detail.name}</h5>
                    <div className="detail__category">{detail.owner} · {detail.category}</div>
                  </div>
                </div>
                <p className="detail__desc">{detail.description}</p>
                <div className="detail__products">
                  {detailProducts.length > 0 ? (
                    detailProducts.map((product) => (
                      <div key={product.id} className="detail__product">
                        {product.name}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-ink-soft">
                      Product lines for this brand are available on request. Contact us for
                      pack sizes, minimum order quantities and market availability.
                    </p>
                  )}
                </div>
                <div className="mt-6">
                  <Link href={`/contact-us?brand=${detail.id}`} className="btn btn--primary inline-flex">
                    Request quote
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Partnership enquiry */}
      <section className="section" id="partnerships" aria-labelledby="partnerships-heading">
        <div className="wrap">
          <header className="section-head reveal text-center" style={{ marginInline: 'auto' }}>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Trade Enquiries</span>
            <h2 id="partnerships-heading">Need bulk supply or export?</h2>
            <p>Direct import/export desk at AAA Global Foods — quotes for wholesale, retail listing and export orders.</p>
          </header>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Wholesale Supply', desc: 'Modern trade, general trade, HORECA and e-commerce replenishment.', href: '/contact-us?type=wholesale' },
              { title: 'Import & Export', desc: 'Full-cycle export documentation, customs clearance, freight and compliance.', href: '/our-services#import-export' },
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

      {/* CTA */}
      <section className="section bg-[var(--color-surface-inverse)] text-[var(--color-ink-inverse)] text-center">
        <div className="wrap">
          <h2 className="font-display font-semibold text-4xl lg:text-5xl mb-4">Ready to source?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'oklch(84% 0.02 130)' }}>
            Import · Export · Distribution · Wholesale. One conversation starts it all.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact-us" className="btn btn--red text-lg px-8 py-3">
              Send an Enquiry
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <WhatsAppLink href={`${WHATSAPP}?text=Hello%20AAA%20Global%20Foods`} className="btn btn--ghost text-lg px-8 py_3" style={{ borderColor: 'oklch(100% 0 0 / 0.3)', color: 'var(--color-ink-inverse)' }}>
              <MessageCircle className="w-5 h-5" aria-hidden="true" /> Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </div>
  );
}