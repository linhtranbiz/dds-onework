import { NextRequest, NextResponse } from 'next/server';
import { clearSessionCookie, getSession } from '@/lib/auth/session';
import { audit } from '@/lib/auth/audit';

export async function POST(req: NextRequest) {
  const s = await getSession();
  await clearSessionCookie();
  if (s) await audit({ userId: s.sub, action: 'user.logout' });
  const origin = req.nextUrl.origin;
  return NextResponse.redirect(`${origin}/vi/login`, { status: 303 });
}
