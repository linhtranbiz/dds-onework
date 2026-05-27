import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Card } from '@/components/ui/Card';
import { RoleBadge } from '@/components/common/RoleBadge';
import { Badge } from '@/components/ui/Badge';
import { ChangePasswordForm } from '@/components/common/ChangePasswordForm';
import { getSession } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma';
import { getLocale, getTranslations } from 'next-intl/server';
import type { UserRole } from '@/lib/constants';

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) return null;
  const locale = (await getLocale()) as 'vi' | 'en';
  const t = await getTranslations('common');
  const tNav = await getTranslations('nav');

  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    include: { department: true, profile: true, odooModules: { include: { module: true } }, permissions: { include: { permission: true } } },
  });
  if (!user) return null;

  const dept = locale === 'en' ? user.department?.nameEn : user.department?.nameVi;

  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{tNav('profile')}</h1>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="h-16 w-16 rounded-full bg-navy text-white flex items-center justify-center text-2xl font-semibold">
            {user.fullName.charAt(0)}
          </div>
          <h2 className="mt-3 text-lg font-semibold text-navy">{user.fullName}</h2>
          <p className="muted text-sm">{user.position}</p>
          <p className="muted text-sm">{dept}</p>
          <div className="mt-2"><RoleBadge role={user.role as UserRole} locale={locale} /></div>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="muted">{t('email')}</dt><dd>{user.email}</dd></div>
            <div className="flex justify-between"><dt className="muted">Employee ID</dt><dd>{user.employeeId ?? '—'}</dd></div>
            <div className="flex justify-between"><dt className="muted">{t('phone')}</dt><dd>{user.phone ?? '—'}</dd></div>
            <div className="flex justify-between"><dt className="muted">{t('language')}</dt><dd>{user.preferredLang.toUpperCase()}</dd></div>
            <div className="flex justify-between"><dt className="muted">Last login</dt><dd>{user.lastLoginAt?.toLocaleString() ?? '—'}</dd></div>
          </dl>
        </Card>

        <div className="lg:col-span-2 space-y-5">
          <Card>
            <h3 className="section-title">Odoo modules</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {user.odooModules.length === 0
                ? <span className="muted text-sm">{locale === 'en' ? 'No explicit module grants — using role defaults.' : 'Chưa được cấp module riêng — dùng mặc định theo vai trò.'}</span>
                : user.odooModules.map((m) => (<Badge key={m.id} tone="gold">{locale === 'en' ? m.module.nameEn : m.module.nameVi}</Badge>))}
            </div>
          </Card>
          <Card>
            <h3 className="section-title">Permissions</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {user.permissions.length === 0
                ? <span className="muted text-sm">{locale === 'en' ? 'Inherited from role.' : 'Kế thừa từ vai trò.'}</span>
                : user.permissions.map((p) => <Badge key={p.id} tone="neutral">{p.permission.code}</Badge>)}
            </div>
          </Card>
          <ChangePasswordForm />
        </div>
      </div>
    </EmployeeLayout>
  );
}
