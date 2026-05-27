import { AdminLayout } from '@/components/layout/AdminLayout';
import { ModulesClient } from './ModulesClient';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';
import type { UserRole } from '@/lib/constants';

export default async function AdminOdooModulesPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const modules = await prisma.odooModule.findMany({ include: { departments: true }, orderBy: { sortOrder: 'asc' } });
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Odoo Module Links' : 'Quản lý link Odoo'}</h1>
      <ModulesClient
        locale={locale}
        rows={modules.map((m) => ({
          id: m.id, code: m.code,
          nameVi: m.nameVi, nameEn: m.nameEn,
          descriptionVi: m.descriptionVi, descriptionEn: m.descriptionEn,
          odooUrl: m.odooUrl, requiredRole: m.requiredRole as UserRole,
          active: m.active, sortOrder: m.sortOrder,
          departments: m.departments.map((d) => ({ code: d.code })),
        }))}
      />
    </AdminLayout>
  );
}
