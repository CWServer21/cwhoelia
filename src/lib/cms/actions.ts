'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { setTimeout as sleep } from 'node:timers/promises';
import { z } from 'zod';
import {
  createSession,
  endSession,
  hasSession,
  isPasswordCorrect,
  requireSession,
} from './auth';
import { isValidPagePath } from './paths';
import { getPage, removePage, savePage, saveSettings } from './store';
import type { PageData, SiteSettings } from './types';

export type ActionResult = { ok: true } | { ok: false; error: string };

const EXPIRED: ActionResult = {
  ok: false,
  error: 'Your session has expired. Log in again in a new tab, then publish.',
};

export async function login(
  _prev: string | null,
  form: FormData
): Promise<string | null> {
  if (!isPasswordCorrect(String(form.get('password') ?? ''))) {
    await sleep(1000); // slows down password guessing
    return 'Wrong password. Please try again.';
  }
  await createSession();
  redirect('/admin');
}

export async function logout() {
  await endSession();
  redirect('/admin/login');
}

const component = z.looseObject({
  type: z.string().max(60),
  props: z.looseObject({ id: z.string() }),
});
const pageSchema = z.looseObject({
  root: z.looseObject({ props: z.looseObject({ title: z.string().min(1) }) }),
  content: z.array(component).max(200),
});

export async function publishPage(
  path: string,
  data: PageData
): Promise<ActionResult> {
  if (!(await hasSession())) return EXPIRED;
  if (!isValidPagePath(path)) return { ok: false, error: 'Invalid page URL.' };
  if (!pageSchema.safeParse(data).success) {
    return { ok: false, error: 'Add an SEO title before publishing.' };
  }
  try {
    await savePage(path, data);
  } catch (error) {
    console.error('[cms] publish failed', path, error);
    return { ok: false, error: 'Could not save the page. Please try again.' };
  }
  revalidatePath(path);
  revalidatePath('/sitemap.xml');
  return { ok: true };
}

const settingsSchema = z.looseObject({
  menuGroups: z.array(z.looseObject({ title: z.string() })),
  navLinks: z.array(z.looseObject({ href: z.string() })),
  footerColumns: z.array(z.looseObject({ title: z.string() })),
});

export async function publishSettings(
  settings: SiteSettings
): Promise<ActionResult> {
  if (!(await hasSession())) return EXPIRED;
  if (!settingsSchema.safeParse(settings).success) {
    return { ok: false, error: 'The settings are incomplete.' };
  }
  try {
    await saveSettings(settings);
  } catch (error) {
    console.error('[cms] settings failed', error);
    return { ok: false, error: 'Could not save. Please try again.' };
  }
  revalidatePath('/', 'layout'); // header and footer are on every page
  return { ok: true };
}

export async function createPage(
  _prev: string | null,
  form: FormData
): Promise<string | null> {
  await requireSession();
  const path = `/${String(form.get('path') ?? '')
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, '')}`;
  if (path === '/' || !isValidPagePath(path)) {
    return 'Use letters, numbers and dashes only, for example "offers/eid".';
  }
  if (await getPage(path)) return `${path} already exists.`;
  redirect(`/editor${path}`);
}

export async function deletePage(form: FormData) {
  await requireSession();
  const path = String(form.get('path') ?? '');
  if (!isValidPagePath(path)) return;
  await removePage(path);
  revalidatePath(path);
  revalidatePath('/sitemap.xml');
  revalidatePath('/admin');
}
