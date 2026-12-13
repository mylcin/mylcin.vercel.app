/**
 * Canonical origin. Set NEXT_PUBLIC_SITE_URL in production (e.g. a custom
 * domain); Vercel previews fall back to their own URL, local dev to localhost.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit)
    return explicit.startsWith('http') ? explicit : `https://${explicit}`;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.NODE_ENV === 'production') return 'https://mylcin.vercel.app';
  return 'http://localhost:3000';
}

export const SITE_URL = resolveSiteUrl().replace(/\/$/, '');

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * The day the site's content last changed, from git at build time (see
 * next.config.ts); shown as "Updated …" in the footer.
 */
export const LAST_UPDATED =
  process.env.SITE_UPDATED || new Date().toISOString().slice(0, 10);
