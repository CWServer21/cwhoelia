'use client';

import { Puck, type Config, type Data } from '@puckeditor/core';
import '@puckeditor/core/puck.css';
import { useEffect, useState } from 'react';
import { publishPage, publishSettings } from '@/lib/cms/actions';
import type { ActionResult } from '@/lib/cms/actions';
import type { PageData, SiteSettings } from '@/lib/cms/types';
import '@/styles/index.css';
import { pageConfig } from './page-config';
import { settingsConfig } from './settings-config';

type Status = {
  kind: 'clean' | 'dirty' | 'saving' | 'saved' | 'error';
  text: string;
};
const CLEAN: Status = { kind: 'clean', text: '' };

function EditorShell({
  config,
  data,
  title,
  viewPath,
  settings,
  onPublish,
}: {
  config: Config;
  data: Data;
  title: string;
  viewPath: string;
  settings?: SiteSettings;
  onPublish: (data: Data) => Promise<ActionResult>;
}) {
  const [status, setStatus] = useState<Status>(CLEAN);
  const unsaved = status.kind === 'dirty' || status.kind === 'error';

  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [unsaved]);

  async function publish(next: Data) {
    setStatus({ kind: 'saving', text: 'Publishing…' });
    try {
      const result = await onPublish(next);
      setStatus(
        result.ok
          ? { kind: 'saved', text: 'Published' }
          : { kind: 'error', text: result.error }
      );
    } catch {
      setStatus({
        kind: 'error',
        text: 'No connection to the server. Your changes are still here.',
      });
    }
  }

  return (
    <Puck
      config={config}
      data={data}
      headerTitle={title}
      headerPath={viewPath}
      metadata={{ settings }}
      onPublish={publish}
      onAction={(action, state, previous) => {
        if (action.type !== 'setData' && state.data !== previous.data) {
          setStatus({ kind: 'dirty', text: 'Unpublished changes' });
        }
      }}
      overrides={{
        headerActions: ({ children }) => (
          <>
            <span
              className={`cms-status cms-status-${status.kind}`}
              role="status"
            >
              {status.text}
            </span>
            {/* A full page load, so the browser warns about unpublished changes. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="cms-header-link" href="/admin">
              All pages
            </a>
            <a className="cms-header-link" href={viewPath} target="_blank">
              View page
            </a>
            {children}
          </>
        ),
      }}
    />
  );
}

export function PageEditor({
  path,
  data,
  settings,
}: {
  path: string;
  data: Partial<PageData>;
  settings: SiteSettings;
}) {
  return (
    <EditorShell
      config={pageConfig as unknown as Config}
      data={data as Data}
      title="Edit page"
      viewPath={path}
      settings={settings}
      onPublish={(next) => publishPage(path, next as PageData)}
    />
  );
}

export function SettingsEditor({ settings }: { settings: SiteSettings }) {
  return (
    <EditorShell
      config={settingsConfig as unknown as Config}
      data={{ root: { props: settings }, content: [] } as Data}
      title="Header & footer"
      viewPath="/"
      onPublish={(next) =>
        publishSettings(next.root.props as unknown as SiteSettings)
      }
    />
  );
}
