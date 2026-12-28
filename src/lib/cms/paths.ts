/** First segments used by the app itself; pages can't be created under them. */
const RESERVED = new Set(['admin', 'editor', 'api', 'uploads', 'assets']);

export const slugToPath = (slug: string[] = []) => `/${slug.join('/')}`;

export const isValidPagePath = (path: string) =>
  path === '/' ||
  (/^(\/[a-z0-9]+(-[a-z0-9]+)*){1,4}$/.test(path) &&
    path.length <= 120 &&
    !RESERVED.has(path.split('/')[1] ?? ''));
