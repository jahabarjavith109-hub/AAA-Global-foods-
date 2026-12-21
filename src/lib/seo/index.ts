// SEO utilities — metadata, JSON-LD, Open Graph

import type { Metadata } from 'next';

export interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  images?: string[];
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aaagf.sg';
const SITE_NAME = 'AAA Global Foods';
const DEFAULT_IMAGE = '/og-image.png';

export function generateMetadata(props: SEOProps = {}): Metadata {
  const {
    title,
    description = 'AAA Global Foods — Singapore-based importer, exporter and distributor of brand-name foodstuffs. Nestlé, Mars, Mondelez, Lindt, Ferrero and Bragg. Import · Export · Distribution.',
    path = '/',
    images = [DEFAULT_IMAGE],
    type = 'website',
    publishedTime,
    modifiedTime,
    author,
    section,
    tags,
  } = props;

  const url = `${SITE_URL}${path}`;
  const imageUrl = images[0].startsWith('http') ? images[0] : `${SITE_URL}${images[0]}`;

  return {
    title: title ? `${title} | ${SITE_NAME}` : SITE_NAME,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      url,
      title: title || SITE_NAME,
      description,
      siteName: SITE_NAME,
      images: images.map((img) => ({
        url: img.startsWith('http') ? img : `${SITE_URL}${img}`,
        width: 1200,
        height: 630,
        alt: title || SITE_NAME,
      })),
      publishedTime,
      modifiedTime,
      authors: author ? [author] : undefined,
      section,
      tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: title || SITE_NAME,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateProductJsonLd(product: {
  name: string;
  description: string;
  image?: string;
  brand?: { name: string };
  category: string;
  sku?: string;
  offers?: { price?: string; currency?: string; availability?: string };
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image ? `${SITE_URL}${product.image}` : undefined,
    brand: product.brand ? { '@type': 'Brand', name: product.brand.name } : undefined,
    category: product.category,
    sku: product.sku,
    offers: product.offers ? {
      '@type': 'Offer',
      price: product.offers.price,
      priceCurrency: product.offers.currency || 'SGD',
      availability: product.offers.availability || 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'AAA Global Foods Pte. Ltd.',
      },
    } : undefined,
  };
}

export function generateOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AAA Global Foods Pte. Ltd.',
    legalName: 'AAA Global Foods Pte. Ltd.',
    url: SITE_URL,
    logo: `${SITE_URL}/logo/aaagf-logo-original.svg`,
    sameAs: [
      'https://www.linkedin.com/company/aaa-global-foods',
      'https://wa.me/6589103786',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+65-8910-3786',
      contactType: 'customer service',
      availableLanguage: ['English', 'Mandarin'],
      areaServed: ['SG', 'MY', 'ID', 'TH', 'VN', 'PH', 'BD', 'AE', 'SA', 'QA', 'KW', 'OM', 'BH', 'JO'],
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '10 Ubi Crescent, #06-51 Lobby C, Ubi Techpark',
      addressLocality: 'Singapore',
      postalCode: '408564',
      addressCountry: 'SG',
    },
    foundingDate: '2003-10-01',
    vatID: '200309786E',
  };
}

export function generateBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function generateWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/our-brands#catalogue`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}