import Link from 'next/link';
import type { ReactNode } from 'react';
import { logout } from '@/lib/cms/actions';
import { requireSession } from '@/lib/cms/auth';

export default async function PanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireSession();
  return (
    <>
      <header className="cms-bar">
        <strong>CWHotelia CMS</strong>
        <nav aria-label="CMS">
          <Link href="/admin">Pages</Link>
          <Link href="/admin/enquiries">Enquiries</Link>
          <Link href="/admin/settings" prefetch={false}>
            Header &amp; footer
          </Link>
          <a href="/" target="_blank">
            View website
          </a>
        </nav>
        <form action={logout}>
          <button>Log out</button>
        </form>
      </header>
      <main className="cms-main">{children}</main>
    </>
  );
}
