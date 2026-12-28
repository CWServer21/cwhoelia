import { notFound } from 'next/navigation';
import { requireSession } from '@/lib/cms/auth';
import { isValidPagePath, slugToPath } from '@/lib/cms/paths';
import { getPage, getSettings } from '@/lib/cms/store';
import { PageEditor } from '@/puck/editor/editors';

export default async function EditorPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  await requireSession();
  const path = slugToPath((await params).slug);
  if (!isValidPagePath(path)) notFound();
  const [data, settings] = await Promise.all([getPage(path), getSettings()]);
  return (
    <PageEditor
      path={path}
      data={data ?? { root: {}, content: [] }}
      settings={settings}
    />
  );
}
