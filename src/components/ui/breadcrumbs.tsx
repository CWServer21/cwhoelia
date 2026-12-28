import { absoluteUrl, jsonLd } from '@/lib/site';
import type { Crumb } from '@/puck/types';
import { Link } from './link';

/** The last crumb is the current page: shown as text, without a link. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  if (crumbs.length === 0) return null;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      ...(crumb.href && { item: absoluteUrl(crumb.href) }),
    })),
  };
  return (
    <>
      <nav className="crumb" aria-label="Breadcrumb">
        {crumbs.map((crumb, i) => (
          <span key={i}>
            {i > 0 && ' / '}
            {crumb.href ? (
              <Link href={crumb.href}>{crumb.label}</Link>
            ) : (
              <span aria-current="page">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
    </>
  );
}
