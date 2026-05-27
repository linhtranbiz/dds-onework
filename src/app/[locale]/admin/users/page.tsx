import { AdminLayout } from '@/components/layout/AdminLayout';
import { UsersClient } from './UsersClient';
import { prisma } from '@/lib/prisma';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function AdminUsersPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const tAdmin = await getTranslations('admin');
  const [users, departments] = await Promise.all([
    prisma.user.findMany({ include: { department: true }, orderBy: { createdAt: 'desc' }, take: 500 }),
    prisma.department.findMany({ orderBy: { code: 'asc' } }),
  ]);

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{tAdmin('users')}</h1>
      <UsersClient
        locale={locale}
        users={users.map((u) => ({
          id: u.id, email: u.email, employeeId: u.employeeId,
          fullName: u.fullName,
          role: u.role as any, status: u.status as any,
          departmentId: u.departmentId,
          position: u.position, phone: u.phone, preferredLang: u.preferredLang as 'vi' | 'en',
          department: u.department, lastLoginAt: u.lastLoginAt, createdAt: u.createdAt,
        }))}
        departments={departments.map((d) => ({ id: d.id, code: d.code, nameVi: d.nameVi, nameEn: d.nameEn }))}
      />
    </AdminLayout>
  );
}
