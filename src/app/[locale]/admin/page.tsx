import { AdminLayout } from '@/components/layout/AdminLayout';
import { StatCard } from '@/components/ui/States';
import { Link } from '@/i18n/navigation';
import { prisma } from '@/lib/prisma';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function AdminHomePage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const t = await getTranslations('admin');

  const [totalUsers, activeToday, openTickets, pendingRequests] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { lastLoginAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } } }),
    prisma.helpdeskTicket.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS', 'WAITING'] } } }),
    prisma.accessRequest.count({ where: { status: 'PENDING' } }),
  ]);

  const cards: { href: string; key: keyof typeof labels }[] = [
    { href: '/admin/users',           key: 'users' },
    { href: '/admin/access-requests', key: 'accessRequests' },
    { href: '/admin/helpdesk',        key: 'helpdesk' },
    { href: '/admin/announcements',   key: 'announcements' },
    { href: '/admin/content',         key: 'modules' },
    { href: '/admin/roles',           key: 'roles' },
    { href: '/admin/audit',           key: 'audit' },
    { href: '/admin/settings',        key: 'settings' },
  ];
  const labels = { users: t('users'), accessRequests: t('accessRequests'), helpdesk: t('helpdesk'), announcements: t('announcements'), modules: t('modules'), roles: t('roles'), audit: t('audit'), settings: t('settings') };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{t('title')}</h1>
      <p className="muted mt-1">{t('subtitle')}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={t('stats.totalUsers')} value={totalUsers} />
        <StatCard label={t('stats.activeToday')} value={activeToday} tone="success" />
        <StatCard label={t('stats.openTickets')} value={openTickets} tone={openTickets > 0 ? 'warning' : 'neutral'} />
        <StatCard label={t('stats.pendingRequests')} value={pendingRequests} tone={pendingRequests > 0 ? 'warning' : 'neutral'} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.href} href={c.href as any} className="card card-hover">
            <h3 className="font-semibold text-navy">{labels[c.key]}</h3>
            <p className="muted text-xs mt-1">→</p>
          </Link>
        ))}
      </div>
    </AdminLayout>
  );
}
