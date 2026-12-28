'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';

export function NavLink({ href, label }: { href: string; label: string }) {
  const active = usePathname() === href;
  return (
    <NextLink
      href={href}
      className={active ? 'active' : undefined}
      aria-current={active ? 'page' : undefined}
    >
      {label}
    </NextLink>
  );
}
