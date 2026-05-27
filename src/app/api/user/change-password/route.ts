import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { verifyPassword, hashPassword } from '@/lib/auth/password';
import { audit } from '@/lib/auth/audit';

const Body = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(200),
});

export async function POST(req: NextRequest) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  let body;
  try { body = Body.parse(await req.json()); }
  catch { return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 }); }

  const user = await prisma.user.findUnique({ where: { id: s.sub } });
  if (!user) return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });

  const ok = await verifyPassword(body.currentPassword, user.passwordHash);
  if (!ok) return NextResponse.json({ error: 'BAD_CURRENT_PASSWORD' }, { status: 401 });

  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(body.newPassword) },
  });
  await audit({ userId: user.id, action: 'user.change_password', entity: 'User', entityId: user.id });
  return NextResponse.json({ ok: true });
}
