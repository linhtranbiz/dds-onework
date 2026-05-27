import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';
import { DirectoryClient } from './DirectoryClient';

export const dynamic = 'force-dynamic';

export default async function DirectoryPage() {
  const locale = (await getLocale()) as 'vi' | 'en';

  const [employees, departments] = await Promise.all([
    prisma.user.findMany({
      where: { status: 'ACTIVE' },
      orderBy: [{ fullName: 'asc' }],
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        position: true,
        role: true,
        employeeId: true,
        department: {
          select: { id: true, nameVi: true, nameEn: true },
        },
        profile: {
          select: { workLocation: true, avatarUrl: true },
        },
      },
    }),
    prisma.department.findMany({
      orderBy: { nameEn: 'asc' },
      select: { id: true, nameVi: true, nameEn: true },
    }),
  ]);

  const labels =
    locale === 'en'
      ? {
          searchPlaceholder: 'Search by name, email, position…',
          allDepts: 'All departments',
          noResults: 'No employees found',
          noResultsDesc: 'Try a different search term or department filter.',
          total: 'employees',
        }
      : {
          searchPlaceholder: 'Tìm theo tên, email, chức danh…',
          allDepts: 'Tất cả phòng ban',
          noResults: 'Không tìm thấy nhân viên',
          noResultsDesc: 'Thử từ khóa khác hoặc chọn lại phòng ban.',
          total: 'nhân viên',
        };

  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">
        {locale === 'en' ? 'People Directory' : 'Danh bạ nhân viên'}
      </h1>
      <p className="muted mt-1">
        {locale === 'en'
          ? 'Search and connect with colleagues across DDS Group.'
          : 'Tìm kiếm và kết nối với đồng nghiệp trong DDS Group.'}
      </p>

      <div className="mt-6">
        <DirectoryClient
          employees={employees}
          departments={departments}
          locale={locale}
          labels={labels}
        />
      </div>
    </EmployeeLayout>
  );
}
