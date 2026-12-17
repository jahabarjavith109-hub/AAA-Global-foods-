import { MetadataRoute } from 'next';

const BASE_URL = 'https://aaagf.sg';

const staticRoutes = [
  '',
  '/about-us',
  '/our-brands',
  '/our-services',
  '/contact-us',
  '/privacy',
  '/terms',
  '/cookies',
  '/accessibility',
];

const LEGAL_ROUTES = new Set(['/privacy', '/terms', '/cookies', '/accessibility']);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : LEGAL_ROUTES.has(route) ? 0.3 : 0.8,
  }));
}
