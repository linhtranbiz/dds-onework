import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { hasMinRole } from '@/lib/auth/rbac';
import type { UserRole } from '@/lib/constants';

export async function GET() {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });

  const modules = await prisma.odooModule.findMany({
    where: { active: true },
    include: { departments: true },
    orderBy: { sortOrder: 'asc' },
  });

  const allowed = modules
    .filter((m) => hasMinRole(s.role as UserRole, m.requiredRole as UserRole))
    .map((m) => ({
      code: m.code, nameVi: m.nameVi, nameEn: m.nameEn,
      descriptionVi: m.descriptionVi, descriptionEn: m.descriptionEn,
      odooUrl: m.odooUrl,
      requiredRole: m.requiredRole,
      departments: m.departments.map((d) => ({ code: d.code, nameVi: d.nameVi, nameEn: d.nameEn })),
    }));

  return NextResponse.json({ items: allowed });
}
