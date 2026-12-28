import type { MetadataRoute } from 'next';
import { listPages } from '@/lib/cms/store';
import { absoluteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await listPages();
  return pages
    .filter((page) => !page.noindex)
    .map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: page.updatedAt,
    }));
}
