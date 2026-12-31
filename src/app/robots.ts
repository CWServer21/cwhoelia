import type { MetadataRoute } from 'next';

/**
 * Crawling is off for the whole site. To turn it back on, use:
 *   rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/editor', '/api/'] },
 *   sitemap: absoluteUrl('/sitemap.xml'),
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
