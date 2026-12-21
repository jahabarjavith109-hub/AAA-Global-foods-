
import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';

import './globals.css';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileSheet } from '@/components/layout/MobileSheet';
import { SearchDialog } from '@/components/layout/SearchDialog';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { AiChatWidget } from '@/components/chat/AiChatWidget';
import { RevealObserver } from '@/components/ui/RevealObserver';
import {
  generateOrganizationJsonLd,
  generateWebSiteJsonLd,
} from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://aaagf.sg'
  ),

  title: {
    default:
      'AAA Global Foods — Brand Name Foodstuffs Importer, Exporter & Distributor',
    template: '%s | AAA Global Foods',
  },

  description:
    'Singapore-based importer, exporter and distributor of brand-name foodstuffs. Nestlé, Mars, Mondelez, Lindt, Ferrero and Bragg. Chocolates, coffee, culinary, snacks and natural food products. Import, export and wholesale distribution across Asia, the Middle East and Southeast Asia.',

  keywords: [
    'food importer',
    'food exporter',
    'food distributor',
    'Singapore',
    'brand name foodstuffs',
    'FMCG distributor',
    'wholesale food Singapore',
    'import export food',
    'Nestlé distributor',
    'Mars distributor',
    'Mondelez distributor',
    'Lindt distributor',
    'Ferrero distributor',
    'Bragg distributor',
  ],

  authors: [{ name: 'AAA Global Foods Pte. Ltd.' }],
  creator: 'AAA Global Foods',
  publisher: 'AAA Global Foods Pte. Ltd.',

  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/icon.svg?v=2', type: 'image/svg+xml' },
      { url: '/favicon-32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png?v=2', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png?v=2',
    other: [
      { rel: 'icon', url: '/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/icon-512.png?v=2', sizes: '512x512', type: 'image/png' },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_SG',
    url: 'https://aaagf.sg',
    siteName: 'AAA Global Foods',
    title:
      'AAA Global Foods — Brand Name Foodstuffs Importer, Exporter & Distributor',
    description:
      'Singapore-based importer, exporter and distributor of brand-name foodstuffs. Nestlé, Mars, Mondelez, PepsiCo and Bragg.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AAA Global Foods',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'AAA Global Foods',
    description:
      'Singapore-based importer, exporter and distributor of brand-name foodstuffs.',
    images: ['/og-image.png'],
  },

  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#101216' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-SG"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              generateOrganizationJsonLd(),
              generateWebSiteJsonLd(),
            ]).replace(/</g, '\\u003c'),
          }}
        />

        <Header />

        <main className="flex-1 min-w-0">
          {children}
        </main>

        <Footer />
        <MobileSheet />
        <SearchDialog />
        <WhatsAppFloat />
        <AiChatWidget />
        <RevealObserver />
      </body>
    </html>
  );
}
