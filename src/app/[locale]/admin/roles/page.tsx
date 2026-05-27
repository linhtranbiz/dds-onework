import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';

export default async function AdminRolesPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const roles = await prisma.role.findMany({
    include: { permissions: { include: { permission: true } } },
    orderBy: { level: 'asc' },
  });
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Roles & Permissions' : 'Vai trò & quyền'}</h1>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {roles.map((r) => (
          <Card key={r.id}>
            <div className="flex items-center justify-between">
              <h3 className="section-title">{locale === 'en' ? r.nameEn : r.nameVi}</h3>
              <Badge tone="neutral">level {r.level}</Badge>
            </div>
            <p className="muted text-xs">{r.code}</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {r.permissions.length === 0 ? <span className="muted text-xs">No permissions.</span> :
                r.permissions.map((p) => <Badge key={p.id} tone="info">{p.permission.code}</Badge>)}
            </div>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
