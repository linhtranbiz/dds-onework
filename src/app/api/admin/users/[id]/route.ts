import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { canManageUsers } from '@/lib/auth/rbac';
import { audit } from '@/lib/auth/audit';
import { USER_ROLES, USER_STATUSES } from '@/lib/constants';
import { hashPassword } from '@/lib/auth/password';
import type { UserRole } from '@/lib/constants';

const PatchBody = z.object({
  fullName: z.string().min(1).max(120).optional(),
  role: z.enum(USER_ROLES).optional(),
  status: z.enum(USER_STATUSES).optional(),
  departmentId: z.string().nullable().optional(),
  position: z.string().max(120).optional(),
  password: z.string().min(8).max(200).optional(),
  preferredLang: z.enum(['vi', 'en']).optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const s = await getSession();
  if (!canManageUsers(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  let body;
  try { body = PatchBody.parse(await req.json()); }
  catch { return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 }); }

  const data: Record<string, unknown> = { ...body };
  if (body.password) {
    data.passwordHash = await hashPassword(body.password);
    delete data.password;
  }

  const updated = await prisma.user.update({ where: { id: params.id }, data });
  await audit({ userId: s!.sub, action: 'user.update', entity: 'User', entityId: updated.id, meta: { fields: Object.keys(body) } });
  return NextResponse.json({ ok: true });
}
