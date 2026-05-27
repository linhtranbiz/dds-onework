import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { canManageUsers } from '@/lib/auth/rbac';
import { hashPassword } from '@/lib/auth/password';
import { audit } from '@/lib/auth/audit';
import { USER_ROLES, USER_STATUSES } from '@/lib/constants';
import type { UserRole } from '@/lib/constants';

const Body = z.object({
  email: z.string().email(),
  employeeId: z.string().max(40).optional(),
  fullName: z.string().min(1).max(120),
  password: z.string().min(8).max(200),
  role: z.enum(USER_ROLES).default('EMPLOYEE'),
  status: z.enum(USER_STATUSES).default('ACTIVE'),
  departmentId: z.string().nullable().optional(),
  position: z.string().max(120).optional(),
  phone: z.string().max(40).optional(),
  preferredLang: z.enum(['vi', 'en']).default('vi'),
});

export async function POST(req: NextRequest) {
  const s = await getSession();
  if (!canManageUsers(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  let body;
  try { body = Body.parse(await req.json()); }
  catch (e) { return NextResponse.json({ error: 'INVALID_INPUT', detail: (e as Error).message }, { status: 400 }); }

  const exists = await prisma.user.findUnique({ where: { email: body.email.toLowerCase() } });
  if (exists) return NextResponse.json({ error: 'EMAIL_TAKEN' }, { status: 409 });

  const created = await prisma.user.create({
    data: {
      email: body.email.toLowerCase(),
      employeeId: body.employeeId,
      fullName: body.fullName,
      passwordHash: await hashPassword(body.password),
      role: body.role,
      status: body.status,
      departmentId: body.departmentId,
      position: body.position,
      phone: body.phone,
      preferredLang: body.preferredLang,
    },
  });
  await audit({ userId: s!.sub, action: 'user.create', entity: 'User', entityId: created.id, meta: { email: created.email, role: created.role } });
  return NextResponse.json({ ok: true, id: created.id });
}

export async function GET() {
  const s = await getSession();
  if (!canManageUsers(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  const users = await prisma.user.findMany({
    include: { department: true },
    orderBy: { createdAt: 'desc' },
    take: 500,
  });
  return NextResponse.json({ items: users });
}
