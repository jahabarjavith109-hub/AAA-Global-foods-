import { defineField, defineType } from 'sanity';

export const brand = defineType({
  name: 'brand',
  title: 'Brand',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'house', title: 'Brand House', type: 'string', options: { list: ['nestle', 'mars', 'mondelez', 'pepsico', 'bragg'] }, validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Category', type: 'string', options: { list: ['distributed'] }, validation: (r) => r.required() }),
    defineField({ name: 'logo', title: 'Logo (SVG)', type: 'file', options: { accept: 'image/svg+xml' } }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'productFamilies', title: 'Product Families', type: 'array', of: [{ type: 'reference', to: [{ type: 'productFamily' }] }] }),
    defineField({ name: 'launchYear', title: 'Launch Year', type: 'number' }),
    defineField({ name: 'isFeatured', title: 'Featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'certifications', title: 'Certifications', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'website', title: 'Website', type: 'url' }),
  ],
});

export const productFamily = defineType({
  name: 'productFamily',
  title: 'Product Family',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'brand', title: 'Brand', type: 'reference', to: [{ type: 'brand' }], validation: (r) => r.required() }),
    defineField({ name: 'image', title: 'Family Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'productCount', title: 'Product Count', type: 'number' }),
    defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }),
  ],
});

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'brand', title: 'Brand', type: 'reference', to: [{ type: 'brand' }], validation: (r) => r.required() }),
    defineField({ name: 'family', title: 'Product Family', type: 'reference', to: [{ type: 'productFamily' }], validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Category', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 5 }),
    defineField({ name: 'shortDescription', title: 'Short Description', type: 'text', rows: 2 }),
    defineField({ name: 'packSizes', title: 'Pack Sizes', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'shelfLife', title: 'Shelf Life', type: 'string' }),
    defineField({ name: 'storageConditions', title: 'Storage Conditions', type: 'string' }),
    defineField({ name: 'certifications', title: 'Certifications', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'origin', title: 'Origin', type: 'string' }),
    defineField({ name: 'manufacturer', title: 'Manufacturer', type: 'string' }),
    defineField({ name: 'images', title: 'Images', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
    defineField({ name: 'primaryImage', title: 'Primary Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'metaTitle', title: 'Meta Title', type: 'string' }),
    defineField({ name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 2 }),
    defineField({ name: 'isActive', title: 'Active', type: 'boolean', initialValue: true }),
    defineField({ name: 'isFeatured', title: 'Featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', initialValue: 0 }),
  ],
});

export const market = defineType({
  name: 'market',
  title: 'Market',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'region', title: 'Region', type: 'string', options: { list: ['asia', 'middle-east', 'africa', 'americas', 'europe', 'oceania'] } }),
    defineField({ name: 'countries', title: 'Countries', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'tradeVolume', title: 'Trade Volume', type: 'string' }),
    defineField({ name: 'keyProducts', title: 'Key Products', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'isActive', title: 'Active', type: 'boolean', initialValue: true }),
  ],
});

export const tradeLane = defineType({
  name: 'tradeLane',
  title: 'Trade Lane',
  type: 'document',
  fields: [
    defineField({ name: 'from', title: 'From', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'to', title: 'To', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'products', title: 'Products', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'frequency', title: 'Frequency', type: 'string' }),
    defineField({ name: 'volume', title: 'Volume', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
  ],
});

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 5 }),
    defineField({ name: 'shortDescription', title: 'Short Description', type: 'text', rows: 2 }),
    defineField({ name: 'icon', title: 'Icon', type: 'string' }),
    defineField({ name: 'features', title: 'Features', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'targetAudience', title: 'Target Audience', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'enquiryType', title: 'Enquiry Type', type: 'string', options: { list: ['import-export', 'distribution', 'private-label', 'supply-chain', 'general'] } }),
  ],
});

export const newsItem = defineType({
  name: 'newsItem',
  title: 'News Item',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3 }),
    defineField({ name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'publishDate', title: 'Publish Date', type: 'datetime', validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Category', type: 'string', options: { list: ['press', 'trade-show', 'insight', 'announcement'] } }),
    defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'featuredImage', title: 'Featured Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'author', title: 'Author', type: 'string' }),
    defineField({ name: 'isPublished', title: 'Published', type: 'boolean', initialValue: false }),
  ],
});

export const companyInfo = defineType({
  name: 'companyInfo',
  title: 'Company Info (Singleton)',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'legalName', title: 'Legal Name', type: 'string' }),
    defineField({ name: 'uen', title: 'UEN', type: 'string' }),
    defineField({ name: 'incorporated', title: 'Incorporated Date', type: 'date' }),
    defineField({ name: 'formerName', title: 'Former Name', type: 'string' }),
    defineField({ name: 'address', title: 'Address', type: 'object', fields: [
      { name: 'line1', type: 'string' },
      { name: 'line2', type: 'string' },
      { name: 'postalCode', type: 'string' },
      { name: 'country', type: 'string' },
    ]}),
    defineField({ name: 'contacts', title: 'Contacts', type: 'object', fields: [
      { name: 'phone', type: 'string' },
      { name: 'whatsapp', type: 'string' },
      { name: 'email', type: 'string' },
      { name: 'website', type: 'url' },
    ]}),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'mission', title: 'Mission', type: 'text', rows: 3 }),
    defineField({ name: 'values', title: 'Values', type: 'array', of: [{ type: 'string' }] }),
  ],
});

export const schemaTypes = [
  brand,
  productFamily,
  product,
  market,
  tradeLane,
  service,
  newsItem,
  companyInfo,
];