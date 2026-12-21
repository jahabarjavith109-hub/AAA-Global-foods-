import type { CompanyInfo } from '@/types/content';

/**
 * Company information — ACRA-registered, 23+ years in trade.
 * Dealer in brand-name foodstuffs: import, export, distribution, wholesale.
 */

export const COMPANY_INFO: CompanyInfo = {
  name: 'AAA Global Foods',
  legalName: 'AAA Global Foods Pte. Ltd.',
  uen: '200309786E',
  incorporated: '2003-10-01',
  formerName: 'AAA Exports',
  address: {
    line1: '10 Ubi Crescent',
    line2: '#06-51 Lobby C, Ubi Techpark',
    postalCode: '408564',
    country: 'Singapore',
  },
  contacts: {
    phone: '+65 8910 3786',
    whatsapp: '+65 8910 3786',
    email: 'info@aaagf.sg',
    website: 'https://aaagf.sg',
  },
  description:
    'AAA Global Foods Pte. Ltd. is a Singapore-based importer, exporter, and distributor of brand-name foodstuffs. Incorporated in 2003 (formerly AAA Exports), the company operates from Ubi Techpark, Singapore, serving retail, food service and export markets across Asia, the Middle East and Southeast Asia.',
  mission:
    'To move the world’s most recognised food brands across borders — connecting principals, retailers and food service operators with reliable supply, every shipment.',
  values: [
    'Trade Integrity — Transparent terms, reliable supply, no surprises',
    'Quality Without Compromise — Genuine, certified product, every time',
    'Partnership Mindset — Your growth is our business',
    'Resilience — Supply that holds when the market shifts',
    'Compliance — Fully licensed, SFA-compliant, audited',
  ],
};

export const COMPANY_STATS = [
  { label: 'Years in Operation', value: '23', suffix: '+' },
  { label: 'Brand Lines', value: '25', suffix: '' },
  { label: 'Catalogue Categories', value: '6', suffix: '' },
  { label: 'Active Markets', value: '6', suffix: '+' },
  { label: 'Trade Lanes', value: '4', suffix: '+' },
];

export const LEADERSHIP = [
  {
    name: 'H.M.Noor',
    role: 'Founder & CEO',
    bio: 'Founder & CEO at AAA Global Foods Pte Ltd. Marketing, Import Export, Wholesaler of brand-name foodstuffs. Bridges critical trade corridors for high-demand consumer goods. Active at Gulfood 2025.',
    linkedin: 'https://linkedin.com/in/aaagf',
    github: 'https://github.com/aaagf',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'ACRA Registered',
    issuer: 'Accounting and Corporate Regulatory Authority (Singapore)',
    scope: 'UEN 200309786E, Live Company',
    logo: '/certifications/acra.svg',
  },
  {
    name: 'Halal (Selected Principals)',
    issuer: 'MUIS (Majlis Ugama Islam Singapura)',
    scope: 'Halal-certified lines in our portfolio',
    logo: '/certifications/halal.svg',
  },
  {
    name: 'HACCP (Principals)',
    issuer: 'Accredited certification bodies of principals',
    scope: 'Distributed brand manufacturers',
    logo: '/certifications/haccp.svg',
  },
  {
    name: 'ISO 22000 (Principals)',
    issuer: 'Accredited certification bodies of principals',
    scope: 'Distributed brand manufacturers',
    logo: '/certifications/iso22000.svg',
  },
];

export const MILESTONES = [
  { year: '2003', event: 'Incorporated as AAA Exports Pte. Ltd. (UEN 200309786E)' },
  { year: '2010', event: 'Import/export licence established; first coffee lanes from Brazil' },
  { year: '2016', event: 'Regional distribution expanded across Singapore and SEA' },
  { year: '2022', event: 'Brazil → Singapore coffee trade verified (~$1.77M)' },
  { year: '2024', event: 'Singapore hub expansion at Ubi Techpark — +40% capacity' },
  { year: '2025', event: 'Gulfood 2025, Dubai World Trade Centre' },
];
