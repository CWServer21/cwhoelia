import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { hasSession } from '@/lib/cms/auth';
import { UPLOAD_DIR } from '@/lib/cms/uploads';

const MAX_BYTES = 10 * 1024 * 1024;
const MAX_WIDTH = 2000;
const FORMATS = new Set(['jpeg', 'png', 'webp', 'heif', 'avif']);

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

/** Every upload is decoded and re-encoded as WebP, so only real images get stored. */
export async function POST(request: Request) {
  if (!(await hasSession())) {
    return fail('Your session has expired. Log in again in a new tab.', 401);
  }
  const form = await request.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) return fail('No file was received.', 400);
  if (file.size > MAX_BYTES)
    return fail('The image is larger than 10 MB.', 413);

  try {
    const input = sharp(Buffer.from(await file.arrayBuffer()));
    const { format } = await input.metadata();
    if (!format || !FORMATS.has(format)) {
      return fail('Please use a JPG, PNG, WebP or AVIF image.', 415);
    }
    const { data, info } = await input
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
    const name = `${randomUUID()}.webp`;
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, name), data);
    return NextResponse.json({
      src: `/uploads/${name}`,
      width: info.width,
      height: info.height,
    });
  } catch (error) {
    console.error('[upload]', error);
    return fail('This image could not be read. Please try another one.', 422);
  }
}
