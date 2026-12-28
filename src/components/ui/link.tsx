import NextLink from 'next/link';
import type { ComponentProps } from 'react';

type Props = Omit<ComponentProps<'a'>, 'href'> & { href: string };

/** Internal paths get prefetching and animated navigation; the rest is a plain <a>. */
export function Link({ href, ...props }: Props) {
  if (href.startsWith('/') && !href.startsWith('//')) {
    return <NextLink href={href} {...props} />;
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href || '#'}
      {...(external && { target: '_blank', rel: 'noopener' })}
      {...props}
    />
  );
}
