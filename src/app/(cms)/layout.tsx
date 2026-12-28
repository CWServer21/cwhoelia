import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontVariables } from '@/styles/fonts';
import '@/styles/cms.css';

export const metadata: Metadata = {
  title: 'CWHotelia CMS',
  icons: { icon: '/assets/img/favicon.png' },
  robots: { index: false, follow: false },
};

export default function CmsLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
