import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { isAdmin } from '@/lib/auth/rbac';
import { audit } from '@/lib/auth/audit';
import { USER_ROLES } from '@/lib/constants';
import type { UserRole } from '@/lib/constants';

const Body = z.object({
  nameVi: z.string().max(120).optional(),
  nameEn: z.string().max(120).optional(),
  descriptionVi: z.string().max(1000).nullable().optional(),
  descriptionEn: z.string().max(1000).nullable().optional(),
  odooUrl: z.string().url().optional(),
  requiredRole: z.enum(USER_ROLES).optional(),
  active: z.boolean().optional(),
  sortOrder: z.number().int().min(0).max(999).optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const s = await getSession();
  if (!isAdmin(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  let body;
  try { body = Body.parse(await req.json()); }
  catch { return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 }); }
  const updated = await prisma.odooModule.update({ where: { id: params.id }, data: body });
  await audit({ userId: s!.sub, action: 'odoo_module.update', entity: 'OdooModule', entityId: updated.id, meta: { fields: Object.keys(body) } });
  return NextResponse.json({ ok: true });
}
