import { Render } from '@puckeditor/core/rsc';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { slugToPath } from '@/lib/cms/paths';
import { getPage, getSettings, listPages } from '@/lib/cms/store';
import { absoluteUrl, SITE_NAME } from '@/lib/site';
import { renderConfig } from '@/puck/render-config';

type Props = { params: Promise<{ slug?: string[] }> };

/** Pages are static; publishing refreshes them at once, this is only a safety net. */
export const revalidate = 86400;

export async function generateStaticParams() {
  const pages = await listPages();
  return pages.map(({ path }) => ({ slug: path.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = slugToPath((await params).slug);
  const seo = (await getPage(path))?.root.props;
  if (!seo) return {};
  const title = seo.shareTitle || seo.title;
  const description = seo.shareDescription || seo.description;
  const image = seo.shareImage?.src
    ? seo.shareImage
    : {
        src: '/assets/img/og-image.png',
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      };
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: absoluteUrl(path) },
    robots: seo.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url: absoluteUrl(path),
      title,
      description,
      images: [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function CmsPage({ params }: Props) {
  const path = slugToPath((await params).slug);
  const [data, settings] = await Promise.all([getPage(path), getSettings()]);
  if (!data) notFound();
  return (
    <ViewTransition key={path} enter="page" exit="page" default="none">
      <div>
        <Render config={renderConfig} data={data} metadata={{ settings }} />
      </div>
    </ViewTransition>
  );
}
