import { notFound } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/Card';
import { RoleBadge } from '@/components/common/RoleBadge';
import { Badge } from '@/components/ui/Badge';
import { Link } from '@/i18n/navigation';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';
import type { UserRole } from '@/lib/constants';

export default async function UserDetailPage({ params }: { params: { id: string } }) {
  const user = await prisma.user.findUnique({
    where: { id: params.id },
    include: { department: true, odooModules: { include: { module: true } }, permissions: { include: { permission: true } }, profile: true },
  });
  if (!user) notFound();
  const locale = (await getLocale()) as 'vi' | 'en';

  const attempts = await prisma.loginAttempt.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' }, take: 10 });

  return (
    <AdminLayout>
      <Link href="/admin/users" className="text-xs text-petroleum hover:underline">← Users</Link>
      <h1 className="mt-2 text-2xl font-bold text-navy">{user.fullName}</h1>
      <div className="mt-1 flex items-center gap-2">
        <RoleBadge role={user.role as UserRole} locale={locale} />
        <Badge tone={user.status === 'ACTIVE' ? 'success' : 'warning'}>{user.status}</Badge>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card>
          <h3 className="section-title">Profile</h3>
          <dl className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="muted">Email</dt><dd>{user.email}</dd></div>
            <div className="flex justify-between"><dt className="muted">Employee ID</dt><dd>{user.employeeId ?? '—'}</dd></div>
            <div className="flex justify-between"><dt className="muted">Phone</dt><dd>{user.phone ?? '—'}</dd></div>
            <div className="flex justify-between"><dt className="muted">Department</dt><dd>{locale === 'en' ? user.department?.nameEn : user.department?.nameVi}</dd></div>
            <div className="flex justify-between"><dt className="muted">Position</dt><dd>{user.position ?? '—'}</dd></div>
            <div className="flex justify-between"><dt className="muted">Lang</dt><dd>{user.preferredLang}</dd></div>
            <div className="flex justify-between"><dt className="muted">Last login</dt><dd>{user.lastLoginAt?.toLocaleString() ?? '—'}</dd></div>
            <div className="flex justify-between"><dt className="muted">Failed logins</dt><dd>{user.failedLogins}</dd></div>
          </dl>
        </Card>

        <Card>
          <h3 className="section-title">Odoo modules</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {user.odooModules.length === 0
              ? <span className="muted text-sm">— (role defaults)</span>
              : user.odooModules.map((m) => <Badge key={m.id} tone="gold">{m.module.code}</Badge>)}
          </div>
          <h3 className="section-title mt-5">Permissions</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {user.permissions.length === 0
              ? <span className="muted text-sm">— (inherited)</span>
              : user.permissions.map((p) => <Badge key={p.id} tone="neutral">{p.permission.code}</Badge>)}
          </div>
        </Card>

        <Card>
          <h3 className="section-title">Recent login attempts</h3>
          <ul className="mt-2 space-y-1.5 text-xs">
            {attempts.length === 0 ? <li className="muted">No data.</li> : attempts.map((a) => (
              <li key={a.id} className="flex items-center justify-between">
                <span>{a.success ? '✅' : '❌'} {a.reason ?? (a.success ? 'OK' : '')}</span>
                <span className="muted">{a.createdAt.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <p className="muted text-xs mt-6">Edit / disable / role assignment actions wire through `/api/admin/users/:id` (TODO Phase 6 admin actions).</p>
    </AdminLayout>
  );
}
