import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { verifyPassword } from '@/lib/auth/password';
import { setSessionCookie } from '@/lib/auth/session';
import { audit } from '@/lib/auth/audit';
import type { UserRole } from '@/lib/constants';

const Body = z.object({
  email: z.string().min(3).max(120),
  password: z.string().min(1).max(200),
  remember: z.boolean().optional(),
});

const MAX_FAILED = Number(process.env.RATE_LIMIT_LOGIN_PER_MIN ?? 5);
const LOCK_MINUTES = 15;

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || null;
  const ua = req.headers.get('user-agent') || null;

  let payload: z.infer<typeof Body>;
  try {
    payload = Body.parse(await req.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 });
  }

  const identifier = payload.email.trim().toLowerCase();
  const user = await prisma.user.findFirst({
    where: { OR: [{ email: identifier }, { employeeId: payload.email.trim() }] },
  });

  // Record attempt regardless of outcome
  const recordAttempt = async (success: boolean, reason?: string) => {
    await prisma.loginAttempt.create({
      data: { userId: user?.id, email: identifier, ip: ip ?? undefined, userAgent: ua ?? undefined, success, reason },
    });
  };

  if (!user || user.status === 'DISABLED') {
    await recordAttempt(false, 'NOT_FOUND_OR_DISABLED');
    return NextResponse.json({ error: 'INVALID_CREDENTIALS' }, { status: 401 });
  }

  if (user.lockedUntil && user.lockedUntil > new Date()) {
    await recordAttempt(false, 'LOCKED');
    return NextResponse.json({ error: 'LOCKED', code: 'LOCKED' }, { status: 423 });
  }

  const ok = await verifyPassword(payload.password, user.passwordHash);
  if (!ok) {
    const failed = (user.failedLogins ?? 0) + 1;
    const update: Record<string, unknown> = { failedLogins: failed };
    if (failed >= MAX_FAILED) {
      update.lockedUntil = new Date(Date.now() + LOCK_MINUTES * 60_000);
      update.failedLogins = 0;
    }
    await prisma.user.update({ where: { id: user.id }, data: update });
    await recordAttempt(false, 'BAD_PASSWORD');
    return NextResponse.json({ error: 'INVALID_CREDENTIALS' }, { status: 401 });
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { failedLogins: 0, lockedUntil: null, lastLoginAt: new Date() },
  });

  await setSessionCookie({
    sub: user.id,
    email: user.email,
    role: user.role as UserRole,
    name: user.fullName,
    departmentId: user.departmentId,
    lang: user.preferredLang,
  });

  await recordAttempt(true);
  await audit({ userId: user.id, action: 'user.login', entity: 'User', entityId: user.id, ip, userAgent: ua });

  return NextResponse.json({ ok: true });
}
