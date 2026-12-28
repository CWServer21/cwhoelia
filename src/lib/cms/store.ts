import 'server-only';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { isValidPagePath } from './paths';
import type { PageData, PageSummary, SiteSettings } from './types';

/**
 * File-based content store.
 *  - content/  shipped with the code (the original pages)
 *  - .data/    everything published from the CMS; it wins over content/ and
 *              must live on a persistent disk so deploys never overwrite edits
 *
 * To move to a database or API, replace the functions in this file.
 */
const SEED_DIR = path.join(
  /* turbopackIgnore: true */ process.cwd(),
  'content'
);
export const DATA_DIR = path.resolve(
  /* turbopackIgnore: true */ process.env.CMS_DATA_DIR || '.data'
);

const pageFile = (pagePath: string) =>
  path.join(
    'pages',
    `${pagePath === '/' ? 'index' : pagePath.slice(1).replaceAll('/', '__')}.json`
  );

const isMissing = (error: unknown) =>
  (error as NodeJS.ErrnoException)?.code === 'ENOENT';

/** null when the file doesn't exist; any other problem (e.g. broken JSON) throws. */
async function readJson<T>(file: string): Promise<T | null> {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8')) as T;
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

/** Write to a temp file, then rename, so readers never see a half-written page. */
async function writeJson(file: string, value: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(temp, JSON.stringify(value, null, 2));
  await fs.rename(temp, file);
}

const readContent = async <T>(file: string) =>
  (await readJson<T>(path.join(DATA_DIR, file))) ??
  (await readJson<T>(path.join(SEED_DIR, file)));

export async function getPage(pagePath: string): Promise<PageData | null> {
  if (!isValidPagePath(pagePath)) return null;
  return readContent<PageData>(pageFile(pagePath));
}

export const savePage = (pagePath: string, data: PageData) =>
  writeJson(path.join(DATA_DIR, pageFile(pagePath)), data);

/** Removes the CMS version. Shipped pages fall back to their original content. */
export const removePage = (pagePath: string) =>
  fs.rm(path.join(DATA_DIR, pageFile(pagePath)), { force: true });

async function listPaths(root: string) {
  try {
    const files = await fs.readdir(path.join(root, 'pages'));
    return files
      .filter((f) => f.endsWith('.json'))
      .map((f) => f.slice(0, -5))
      .map((f) => (f === 'index' ? '/' : `/${f.replaceAll('__', '/')}`));
  } catch (error) {
    if (isMissing(error)) return [];
    throw error;
  }
}

export async function listPages(): Promise<PageSummary[]> {
  const [seeded, live] = await Promise.all([
    listPaths(SEED_DIR),
    listPaths(DATA_DIR),
  ]);
  const summaries = [...new Set([...seeded, ...live])].map(
    async (pagePath): Promise<PageSummary | null> => {
      const data = await getPage(pagePath);
      if (!data) return null;
      const isLive = live.includes(pagePath);
      const stat = isLive
        ? await fs.stat(path.join(DATA_DIR, pageFile(pagePath)))
        : null;
      return {
        path: pagePath,
        title: data.root.props?.title ?? '',
        noindex: data.root.props?.noindex ?? false,
        state: !isLive
          ? 'original'
          : seeded.includes(pagePath)
            ? 'edited'
            : 'new',
        updatedAt: stat?.mtime.toISOString(),
      };
    }
  );
  return (await Promise.all(summaries))
    .filter((p) => p !== null)
    .sort((a, b) => a.path.localeCompare(b.path));
}

export async function getSettings(): Promise<SiteSettings> {
  const settings = await readContent<SiteSettings>('site.json');
  if (!settings) throw new Error('content/site.json is missing');
  return settings;
}

export const saveSettings = (settings: SiteSettings) =>
  writeJson(path.join(DATA_DIR, 'site.json'), settings);

export type Lead = {
  kind: 'demo' | 'contact';
  createdAt: string;
  values: Record<string, string>;
};

export const saveLead = (lead: Lead) =>
  writeJson(
    path.join(
      DATA_DIR,
      'leads',
      `${lead.createdAt.replace(/[:.]/g, '-')}-${crypto.randomUUID().slice(0, 8)}.json`
    ),
    lead
  );

export async function listLeads(limit = 200): Promise<Lead[]> {
  const dir = path.join(DATA_DIR, 'leads');
  try {
    const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.json'));
    const newest = files.sort().reverse().slice(0, limit);
    const leads = await Promise.all(
      newest.map((f) => readJson<Lead>(path.join(dir, f)))
    );
    return leads.filter((l) => l !== null);
  } catch (error) {
    if (isMissing(error)) return [];
    throw error;
  }
}
