export const SITE_NAME = 'CWHotelia';
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cwhotelia.com'
).replace(/\/+$/, '');

export const absoluteUrl = (path: string) =>
  path.startsWith('http') ? path : `${SITE_URL}${path === '/' ? '' : path}`;

/** Serialise JSON-LD safely: "<" is escaped so content cannot close the script tag. */
export const jsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, '\\u003c');
