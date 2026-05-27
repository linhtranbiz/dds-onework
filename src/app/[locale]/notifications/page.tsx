import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { EmptyState } from '@/components/ui/States';
import { getSession } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';

export default async function NotificationsPage() {
  const session = await getSession();
  if (!session) return null;
  const locale = (await getLocale()) as 'vi' | 'en';
  const items = await prisma.notification.findMany({ where: { userId: session.sub }, orderBy: { createdAt: 'desc' }, take: 50 });
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Notifications' : 'Thông báo cá nhân'}</h1>
      <div className="mt-5 space-y-2">
        {items.length === 0
          ? <EmptyState title={locale === 'en' ? 'No notifications.' : 'Chưa có thông báo.'} />
          : items.map((n) => (
            <div key={n.id} className="card">
              <p className="font-medium text-navy">{locale === 'en' ? n.titleEn : n.titleVi}</p>
              {(n.bodyVi || n.bodyEn) && <p className="muted text-sm mt-1">{locale === 'en' ? n.bodyEn : n.bodyVi}</p>}
              <p className="muted text-xs mt-1">{new Date(n.createdAt).toLocaleString()}</p>
            </div>
          ))}
      </div>
    </EmployeeLayout>
  );
}
