import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { UserRole } from '../constants';

const COOKIE = 'dds_session';
const ROLE_COOKIE = 'dds_role';

function getSecret(): Uint8Array {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) throw new Error('AUTH_SECRET missing or too short');
  return new TextEncoder().encode(s);
}

export interface SessionPayload {
  sub: string; // user id
  email: string;
  role: UserRole;
  name: string;
  departmentId?: string | null;
  lang?: string;
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  const maxAge = Number(process.env.SESSION_MAX_AGE_SECONDS ?? 28800);
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + maxAge)
    .sign(getSecret());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export async function setSessionCookie(payload: SessionPayload) {
  const token = await createSessionToken(payload);
  const maxAge = Number(process.env.SESSION_MAX_AGE_SECONDS ?? 28800);
  const store = cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge,
  });
  store.set(ROLE_COOKIE, payload.role, {
    httpOnly: false,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge,
  });
}

export async function clearSessionCookie() {
  const store = cookies();
  store.delete(COOKIE);
  store.delete(ROLE_COOKIE);
}

export async function getSession(): Promise<SessionPayload | null> {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  return await verifySessionToken(token);
}

export async function requireSession(): Promise<SessionPayload> {
  const s = await getSession();
  if (!s) throw new Error('UNAUTHORIZED');
  return s;
}
