import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';
import type { OrgEmployee, OrgDepartment } from './OrgChartClient';
import { OrgChartClient } from './OrgChartClient';

export const dynamic = 'force-dynamic';

export default async function OrgChartPage() {
  const locale = (await getLocale()) as 'vi' | 'en';

  // NOTE: reportsToId is a new field added in the schema update.
  // After running `npx prisma db push && npx prisma generate`, the Prisma
  // client will include this field. Until then, we fetch all scalar fields
  // and cast below.
  const [rawEmployees, departments] = await Promise.all([
    // eslint-disable-next-line
    (prisma.user.findMany as any)({
      where: { status: 'ACTIVE' },
      orderBy: [{ fullName: 'asc' }],
      select: {
        id: true,
        fullName: true,
        position: true,
        role: true,
        employeeId: true,
        email: true,
        departmentId: true,
        reportsToId: true,
        department: { select: { id: true, nameVi: true, nameEn: true } },
        profile: { select: { workLocation: true } },
      },
    }) as Promise<OrgEmployee[]>,
    prisma.department.findMany({
      orderBy: { nameEn: 'asc' },
      select: { id: true, nameVi: true, nameEn: true, code: true },
    }) as Promise<OrgDepartment[]>,
  ]);

  const employees = rawEmployees as OrgEmployee[];

  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">
        {locale === 'en' ? 'Organization Chart' : 'Sơ đồ tổ chức'}
      </h1>
      <p className="muted mt-1">
        {locale === 'en'
          ? `${employees.length} active employees across ${departments.length} departments.`
          : `${employees.length} nhân viên đang hoạt động trong ${departments.length} phòng ban.`}
      </p>

      <div className="mt-6">
        <OrgChartClient
          employees={employees}
          departments={departments}
          locale={locale}
        />
      </div>
    </EmployeeLayout>
  );
}
