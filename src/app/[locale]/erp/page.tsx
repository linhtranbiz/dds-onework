import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { OdooAccessButton } from '@/components/common/OdooAccessButton';
import { getSession } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma';
import { hasMinRole } from '@/lib/auth/rbac';
import { getLocale, getTranslations } from 'next-intl/server';
import type { UserRole } from '@/lib/constants';

export default async function ErpPage() {
  const session = await getSession();
  if (!session) return null;
  const locale = (await getLocale()) as 'vi' | 'en';
  const t = await getTranslations('erp');

  const modules = await prisma.odooModule.findMany({
    where: { active: true },
    include: { departments: true },
    orderBy: { sortOrder: 'asc' },
  });

  return (
    <EmployeeLayout>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy">{t('title')}</h1>
          <p className="muted mt-1">{t('subtitle')}</p>
        </div>
        <OdooAccessButton size="lg" />
      </div>

      <h2 className="section-title mt-8">{t('modulesTitle')}</h2>
      <p className="muted text-sm">{t('modulesDescription')}</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => {
          const has = hasMinRole(session.role as UserRole, m.requiredRole as UserRole);
          return (
            <ModuleCard
              key={m.id}
              code={m.code}
              nameVi={m.nameVi} nameEn={m.nameEn}
              descVi={m.descriptionVi} descEn={m.descriptionEn}
              odooUrl={m.odooUrl}
              requiredRole={m.requiredRole}
              hasAccess={has}
              locale={locale}
              departmentTagsVi={m.departments.map((d) => d.nameVi)}
              departmentTagsEn={m.departments.map((d) => d.nameEn)}
            />
          );
        })}
      </div>
    </EmployeeLayout>
  );
}
