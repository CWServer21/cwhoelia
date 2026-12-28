import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';
import { jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const COOKIE = 'cwh_cms_session';
const MAX_AGE = 60 * 60 * 8;

function sessionKey() {
  const secret = process.env.SESSION_SECRET ?? '';
  if (secret.length < 32) {
    throw new Error('SESSION_SECRET must be set (at least 32 characters)');
  }
  return new TextEncoder().encode(secret);
}

export function isPasswordCorrect(input: string) {
  const expected = process.env.ADMIN_PASSWORD ?? '';
  if (expected.length < 12) {
    throw new Error('ADMIN_PASSWORD must be set (at least 12 characters)');
  }
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(input), digest(expected));
}

export async function createSession() {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject('admin')
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(sessionKey());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function hasSession() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const key = sessionKey();
  try {
    await jwtVerify(token, key, { algorithms: ['HS256'], subject: 'admin' });
    return true;
  } catch {
    return false; // expired or tampered token
  }
}

/** For CMS pages: sends visitors without a session to the login screen. */
export async function requireSession() {
  if (!(await hasSession())) redirect('/admin/login');
}
