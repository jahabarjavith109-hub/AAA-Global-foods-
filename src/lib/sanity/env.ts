// Sanity environment configuration
// Values loaded from NEXT_PUBLIC_* env vars (client-safe) and server-only vars

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';
export const useCdn = process.env.NODE_ENV === 'production';

export const sanityReadToken = process.env.SANITY_READ_TOKEN || '';
export const sanityWriteToken = process.env.SANITY_WRITE_TOKEN || '';

export function isSanityConfigured(): boolean {
  return Boolean(projectId && dataset);
}