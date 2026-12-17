// GROQ queries for Sanity CMS
// Used when NEXT_PUBLIC_ENABLE_CMS=true

export const queries = {
  // Brands
  allBrands: `*[_type == "brand"] | order(house asc, name asc) {
    _id, name, slug, house, category, logo, description, tagline,
    "productFamilies": productFamilies[]->{_id, name, slug},
    launchYear, isFeatured, certifications, website
  }`,

  brandBySlug: (slug: string) => `*[_type == "brand" && slug.current == "${slug}"][0] {
    _id, name, slug, house, category, logo, description, tagline,
    "productFamilies": productFamilies[]->{_id, name, slug},
    launchYear, isFeatured, certifications, website
  }`,

  featuredBrands: `*[_type == "brand" && isFeatured == true] | order(name asc) {
    _id, name, slug, house, category, logo, description, tagline,
    "productFamilies": productFamilies[]->{_id, name, slug},
    launchYear, certifications, website
  }`,

  brandsByHouse: (house: string) => `*[_type == "brand" && house == "${house}"] | order(name asc) {
    _id, name, slug, house, category, logo, description, tagline,
    "productFamilies": productFamilies[]->{_id, name, slug},
    launchYear, isFeatured, certifications, website
  }`,

  // Product Families
  allProductFamilies: `*[_type == "productFamily"] | order(name asc) {
    _id, name, slug, description, "brand": brand->{_id, name, slug},
    image, productCount, tags
  }`,

  familiesByBrand: (brandId: string) => `*[_type == "productFamily" && brand._ref == "${brandId}"] | order(name asc) {
    _id, name, slug, description, image, productCount, tags
  }`,

  // Products
  allProducts: `*[_type == "product" && isActive == true] | order(sortOrder asc, name asc) {
    _id, name, slug,
    "brand": brand->{_id, name, slug, house, category},
    "family": family->{_id, name, slug},
    category, description, shortDescription,
    packSizes, shelfLife, storageConditions, certifications,
    origin, manufacturer, images, primaryImage,
    metaTitle, metaDescription, isActive, isFeatured, sortOrder
  }`,

  productBySlug: (slug: string) => `*[_type == "product" && slug.current == "${slug}" && isActive == true][0] {
    _id, name, slug,
    "brand": brand->{_id, name, slug, house, category, logo},
    "family": family->{_id, name, slug},
    category, description, shortDescription,
    packSizes, shelfLife, storageConditions, certifications,
    origin, manufacturer, images, primaryImage,
    metaTitle, metaDescription, isActive, isFeatured, sortOrder
  }`,

  productsByBrand: (brandId: string) => `*[_type == "product" && brand._ref == "${brandId}" && isActive == true] | order(sortOrder asc, name asc) {
    _id, name, slug, category, shortDescription, primaryImage, isFeatured
  }`,

  productsByFamily: (familyId: string) => `*[_type == "product" && family._ref == "${familyId}" && isActive == true] | order(sortOrder asc, name asc) {
    _id, name, slug, category, shortDescription, primaryImage, isFeatured
  }`,

  featuredProducts: `*[_type == "product" && isActive == true && isFeatured == true] | order(sortOrder asc) {
    _id, name, slug, category, shortDescription, primaryImage,
    "brand": brand->{_id, name, slug},
    "family": family->{_id, name, slug}
  }`,

  // Markets
  allMarkets: `*[_type == "market" && isActive == true] | order(name asc) {
    _id, name, region, countries, description, tradeVolume, keyProducts, isActive
  }`,

  // Trade Lanes
  allTradeLanes: `*[_type == "tradeLane"] | order(from asc, to asc) {
    _id, from, to, products, frequency, volume, description
  }`,

  // Services
  allServices: `*[_type == "service"] | order(name asc) {
    _id, name, slug, description, shortDescription, icon, features, targetAudience, enquiryType
  }`,

  serviceBySlug: (slug: string) => `*[_type == "service" && slug.current == "${slug}"][0] {
    _id, name, slug, description, shortDescription, icon, features, targetAudience, enquiryType
  }`,

  // News
  allNews: `*[_type == "newsItem" && isPublished == true] | order(publishDate desc) {
    _id, title, slug, excerpt, content, publishDate, category, tags, featuredImage, author, isPublished
  }`,

  latestNews: (limit: number) => `*[_type == "newsItem" && isPublished == true] | order(publishDate desc)[0...${limit}] {
    _id, title, slug, excerpt, publishDate, category, tags, featuredImage, author
  }`,

  newsBySlug: (slug: string) => `*[_type == "newsItem" && slug.current == "${slug}" && isPublished == true][0] {
    _id, title, slug, excerpt, content, publishDate, category, tags, featuredImage, author
  }`,

  newsByCategory: (category: string) => `*[_type == "newsItem" && category == "${category}" && isPublished == true] | order(publishDate desc) {
    _id, title, slug, excerpt, publishDate, category, tags, featuredImage, author
  }`,

  // Company Info (singleton)
  companyInfo: `*[_type == "companyInfo"][0] {
    _id, name, legalName, uen, incorporated, formerName,
    address, contacts, description, mission, values
  }`,
};