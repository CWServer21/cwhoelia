import { requireSession } from '@/lib/cms/auth';
import { getSettings } from '@/lib/cms/store';
import { SettingsEditor } from '@/puck/editor/editors';

export default async function SettingsPage() {
  await requireSession();
  return <SettingsEditor settings={await getSettings()} />;
}
