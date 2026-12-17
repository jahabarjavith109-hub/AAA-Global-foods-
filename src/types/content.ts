/**
 * Core content types for AAA Global Foods
 * All data is typed locally; Sanity CMS integration reads the same shapes.
 */

export interface CompanyInfo {
  name: string;
  legalName: string;
  uen: string;
  incorporated: string; // ISO date
  formerName: string;
  address: {
    line1: string;
    line2: string;
    postalCode: string;
    country: string;
  };
  contacts: {
    phone: string;
    whatsapp: string;
    email: string;
    website: string;
  };
  description: string;
  mission: string;
  values: string[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  house: 'nestle' | 'mars' | 'mondelez' | 'pepsico' | 'bragg';
  category?: 'distributed';
  logo?: string; // path to SVG in public/brands/
  description: string;
  tagline?: string;
  productFamilies: string[];
  launchYear?: number;
  isFeatured: boolean;
  isActive: boolean;
  certifications?: string[];
  website?: string;
}

export interface ProductFamily {
  id: string;
  name: string;
  slug: string;
  description: string;
  brandId: string;
  image?: string;
  productCount: number;
  tags: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brandId: string;
  familyId: string;
  category: string;
  description: string;
  shortDescription: string;
  // Specifications — "available on request" where unknown
  packSizes: string[];
  shelfLife: string;
  storageConditions: string;
  certifications: string[];
  origin: string;
  manufacturer: string;
  // Media
  images: string[];
  primaryImage?: string;
  // SEO
  metaTitle?: string;
  metaDescription?: string;
  // Flags
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
}

export interface Market {
  id: string;
  name: string;
  region: 'asia' | 'middle-east' | 'africa' | 'americas' | 'europe' | 'oceania';
  countries: string[];
  description: string;
  tradeVolume?: string;
  keyProducts: string[];
  isActive: boolean;
}

export interface TradeLane {
  id: string;
  from: string;
  to: string;
  products: string[];
  frequency: string;
  volume?: string;
  description: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  icon?: string;
  features: string[];
  targetAudience: string[];
  enquiryType: 'import-export' | 'distribution' | 'private-label' | 'supply-chain' | 'general';
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  publishDate: string; // ISO date
  category: 'press' | 'trade-show' | 'insight' | 'announcement';
  tags: string[];
  featuredImage?: string;
  author?: string;
  isPublished: boolean;
}

export interface EnquiryFormData {
  type: 'import-export' | 'distribution' | 'private-label' | 'supply-chain' | 'retail' | 'general';
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  message: string;
  productsOfInterest?: string[];
  preferredContact: 'email' | 'whatsapp' | 'phone';
  consent: boolean;
}

// Sanity document types (for future CMS integration)
export interface SanityDocument {
  _id: string;
  _type: string;
  _createdAt: string;
  _updatedAt: string;
}

export type SanityBrand = Brand & SanityDocument;
export type SanityProduct = Product & SanityDocument;
export type SanityProductFamily = ProductFamily & SanityDocument;
export type SanityMarket = Market & SanityDocument;
export type SanityNewsItem = NewsItem & SanityDocument;