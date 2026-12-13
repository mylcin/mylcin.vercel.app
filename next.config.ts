import { execSync } from 'node:child_process';
import type { NextConfig } from 'next';

/**
 * The day the site last changed: the latest commit touching what it shows
 * (`content/`, `src/`), else the latest commit at all (a shallow clone may
 * not reach far enough back), else today.
 */
function lastUpdated(): string {
  for (const command of [
    'git log -1 --format=%cs -- content src',
    'git log -1 --format=%cs',
  ]) {
    try {
      const date = execSync(command, { stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
    } catch {
      // Not a git checkout: try the next, then fall back.
    }
  }
  return new Date().toISOString().slice(0, 10);
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: { SITE_UPDATED: lastUpdated() },
  experimental: {
    // Unmatched URLs outside a locale (e.g. /fr/x) need a 404 that renders its
    // own <html>, because the root layout lives under app/[locale].
    globalNotFound: true,
  },
  // Pages that were renamed or removed after they were published.
  async redirects() {
    return [
      {
        source: '/:locale(en|tr)/work/weather-cli',
        destination: '/:locale/work/skycast',
        permanent: true,
      },
      {
        // The site no longer lists itself.
        source: '/:locale(en|tr)/work/mylcin-vercel-app',
        destination: '/:locale/work',
        permanent: true,
      },
      {
        source: '/:locale(en|tr)/blog/hello-world',
        destination: '/:locale/blog',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
