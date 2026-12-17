import Link from 'next/link';
import { ArrowRight, MapPin, Ship, MessageCircle, Shield, PackageCheck, Globe } from 'lucide-react';
import { COMPANY_INFO, COMPANY_STATS } from '@/data/company';
import { BRANDS } from '@/data/brands';
import { TRADE_LANES } from '@/data/markets';
import { HeroGlobe } from '@/components/hero/HeroGlobe';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';

export default function HomePage() {
  const whatsapp = `https://wa.me/${COMPANY_INFO.contacts.whatsapp.replace(/\D/g, '')}`;

  const credentials = [
    { icon: Shield, t: 'ACRA-registered', d: 'UEN 200309786E · Live Company since 2003' },
    { icon: Ship, t: 'Verified trade lanes', d: `${TRADE_LANES[0].from} → ${TRADE_LANES[0].to}` },
    { icon: PackageCheck, t: 'Authorised distribution', d: 'Nestlé, Mars, Mondelez, PepsiCo, Bragg' },
    { icon: MapPin, t: 'Ubi Techpark HQ', d: '10 Ubi Crescent, #06-51 Lobby C, Singapore 408564' },
  ];

  return (
    <>
      {/* ── Hero — cinematic video background ─────────────── */}
      <section className="hero hero--dark">
        <HeroGlobe />
        {/* Dark gradient overlay for text readability (45-55% black) */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.55) 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }} />
        {/* Cinematic text overlay - centered horizontally and vertically */}
        <div className="cinematic-text" style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 6vw',
        }}>
          <h1 className="cinematic-text__heading">
            AAA GLOBAL FOODS
          </h1>
          <div className="cinematic-text__divider" />
          <p className="cinematic-text__statement">
            A World of Renowned Food Brands.
          </p>
          <p className="cinematic-text__statement">
            One Trusted Global Distribution Partner.
          </p>
          <p className="cinematic-text__statement">
            Connecting Businesses Worldwide.
          </p>
        </div>
      </section>

      {/* ── Stat ledger ───────────────────────────────────────── */}
      <section className="ledger" aria-label="Company at a glance">
        <div className="wrap">
          <div className="ledger__grid">
            {COMPANY_STATS.map((s) => (
              <div key={s.label} className="ledger__cell">
                <div className="ledger__num">{s.value}{s.suffix}</div>
                <div className="ledger__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand marquee ─────────────────────────────────────── */}
      <section className="marquee" aria-labelledby="brands-marquee-heading">
        <div className="wrap">
          <p className="marquee__label eyebrow" id="brands-marquee-heading" style={{ justifyContent: 'center' }}>
            Brands we deal in
          </p>
        </div>
        <div className="marquee__track" aria-hidden="true">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <div key={i} className="marquee__item" style={{ ['--brand' as any]: 'var(--color-gold-deep)' }}>
              <img src={b.logo} alt="" />
            </div>
          ))}
        </div>
      </section>

      {/* ── Global presence — deep green + gold map ───────────── */}
      <section className="section band-green presence" aria-labelledby="presence-heading">
        <img className="presence__map" src="/earth/world-gold.png" alt="" aria-hidden="true" />
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <header className="section-head reveal">
            <span className="eyebrow">Global Presence</span>
            <h2 id="presence-heading">From origin ports to regional shelves.</h2>
            <p>Documented corridors across Asia, the Middle East and Southeast Asia — moving brand-name foodstuffs from source to shelf.</p>
          </header>
          <div className="presence__grid">
            {TRADE_LANES.map((lane) => (
              <article key={lane.id} className="presence__lane reveal">
                <h3 className="font-display font-semibold">{lane.from} <span style={{ color: 'var(--color-ink-inverse)' }}>→</span> {lane.to}</h3>
                <p className="mt-2">{lane.products.join(' · ')}</p>
                <p className="mt-2" style={{ opacity: 0.75 }}>
                  {lane.frequency}
                  {lane.volume ? ` · ${lane.volume}` : ''}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities — ivory with green & gold ────────────── */}
      <section className="section section--ivory" aria-labelledby="why-heading">
        <div className="wrap">
          <header className="section-head reveal">
            <span className="eyebrow">Capabilities</span>
            <h2 id="why-heading">Trade you can rely on.</h2>
            <p>Two decades of importing, exporting and distributing brand-name foodstuffs — documented, audited, ACRA-registered.</p>
          </header>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                n: '01', t: 'Trade integrity',
                d: 'Transparent terms, genuine stock, quoted specs honoured. ACRA-registered UEN 200309786E.',
              },
              {
                n: '02', t: 'Reliable supply',
                d: 'Verified lanes from Brazil to Singapore, Singapore to Bangladesh, Jordan and the GCC.',
              },
              {
                n: '03', t: 'Compliant & certified',
                d: 'SFA-compliant documentation, manufacturer certificates, Halal-certified lines where required.',
              },
            ].map((p) => (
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
            <Link href="/our-services" className="btn btn--ghost">
              Our services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Contact CTA — deep green + restrained logo-red ────── */}
      <section className="section bg-[var(--color-surface-inverse)] text-[var(--color-ink-inverse)] text-center">
        <div className="wrap">
          <span className="eyebrow eyebrow--Gold" style={{ justifyContent: 'center' }}>Ready when you are</span>
          <h2 className="font-display font-semibold text-4xl lg:text-5xl mt-3 mb-4">Import. Export. Distribution.</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'oklch(84% 0.02 130)' }}>
            One conversation, and we'll put together the full supply picture — incoterms, landed cost, lead times and compliance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact-us" className="btn btn--red text-lg px-8 py-3">
              Send an Enquiry
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <WhatsAppLink
              href={`${whatsapp}?text=Hello%20AAA%20Global%20Foods`}
              className="btn btn--ghost text-lg px-8 py-3"
              style={{ borderColor: 'oklch(100% 0 0 / 0.3)', color: 'var(--color-ink-inverse)' }}
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}