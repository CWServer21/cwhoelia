import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site/footer';
import { SiteHeader } from '@/components/site/header';
import { getSettings } from '@/lib/cms/store';
import type { SiteSettings } from '@/lib/cms/types';
import { jsonLd, SITE_NAME, SITE_URL } from '@/lib/site';
import { fontVariables } from '@/styles/fonts';
import '@/styles/index.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: { icon: '/assets/img/favicon.png' },
};

export const viewport: Viewport = { themeColor: '#1E2468' };

const siteSchema = (settings: SiteSettings) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Codeware Limited',
      url: SITE_URL,
      logo: `${SITE_URL}/assets/img/logo.png`,
      telephone: settings.phone,
      ...(settings.email && { email: settings.email }),
      address: {
        '@type': 'PostalAddress',
        streetAddress: settings.address,
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      sameAs: [settings.facebook, settings.linkedin, settings.instagram].filter(
        Boolean
      ),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
});

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const settings = await getSettings();
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <a className="sr-only" href="#main">
          Skip to content
        </a>
        <SiteHeader settings={settings} />
        <main id="main">{children}</main>
        <SiteFooter settings={settings} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(siteSchema(settings)) }}
        />
      </body>
    </html>
  );
}
