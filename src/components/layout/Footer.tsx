import Link from 'next/link';
import { COMPANY_INFO } from '@/data/company';
import { FOOTER_LINKS } from '@/data/footer';

export function Footer() {
  const year = new Date().getFullYear();
  const cols = [
    { title: 'Company & Resources', links: [...FOOTER_LINKS[0].links, ...FOOTER_LINKS[1].links] },
    { title: 'Partnerships & Legal', links: [...FOOTER_LINKS[2].links, ...FOOTER_LINKS[3].links] },
  ];

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/" className="nav__logo" style={{ color: 'inherit' }}>
              <img src="/logo/aaagf-logo-original.svg" alt="" height="38" style={{ height: 38, width: 'auto' }} />
              <span className="nav__brand">
                <strong style={{ color: 'var(--color-ink-inverse)' }}>AAA Global Foods</strong>
                <small>Importer · Distributor · SG</small>
              </span>
            </Link>
            <p>
              Singapore-based importer, exporter and distributor of brand-name
              foodstuffs. Nestlé, Mars, Mondelez, Lindt, Ferrero and Bragg — chocolate,
              coffee, culinary, snacks and natural food products. Import ·
              Export · Distribution.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label + l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bar">
          <span>© {year} {COMPANY_INFO.legalName}. UEN {COMPANY_INFO.uen}.</span>
          <span>10 Ubi Crescent, #06-51 Lobby C, Ubi Techpark, Singapore 408564</span>
        </div>
      </div>
    </footer>
  );
}
