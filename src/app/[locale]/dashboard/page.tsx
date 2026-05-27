import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { DashboardWidget } from '@/components/dashboard/DashboardWidget';
import { AnnouncementCard } from '@/components/dashboard/AnnouncementCard';
import { OdooAccessButton } from '@/components/common/OdooAccessButton';
import { RoleBadge } from '@/components/common/RoleBadge';
import { Badge } from '@/components/ui/Badge';
import { StatCard, EmptyState } from '@/components/ui/States';
import { getSession } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { UserRole } from '@/lib/constants';
import {
  Briefcase, Wrench, LifeBuoy, Users2, ArrowRight, ShieldCheck, Sparkles,
  Ticket, KeyRound, Megaphone, Activity, CheckSquare, Network,
} from 'lucide-react';

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;
  const locale = (await getLocale()) as 'vi' | 'en';
  const t = await getTranslations('dashboard');

  const [user, recentAnnouncements, openTickets, openRequests] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.sub }, include: { department: true } }),
    prisma.announcement.findMany({
      where: { publishedAt: { not: null } },
      orderBy: [{ pinned: 'desc' }, { publishedAt: 'desc' }],
      take: 4,
    }),
    prisma.helpdeskTicket.count({ where: { requesterId: session.sub, status: { in: ['OPEN', 'IN_PROGRESS', 'WAITING'] } } }),
    prisma.accessRequest.count({ where: { companyEmail: session.email, status: 'PENDING' } }),
  ]);

  const deptName = locale === 'en' ? user?.department?.nameEn : user?.department?.nameVi;
  const initial = (user?.fullName ?? session.name).trim().charAt(0).toUpperCase();

  return (
    <EmployeeLayout>
      {/* Hero */}
      <section className="relative card !p-0 overflow-hidden border-0 bg-dds-gradient text-white">
        <div className="absolute inset-0 -z-0 bg-dds-radial opacity-70" />
        <div className="absolute inset-0 -z-0 bg-dot-grid opacity-30" />
        <div className="relative p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 shrink-0 rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur inline-flex items-center justify-center text-2xl font-bold">
              {initial}
            </div>
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] font-semibold text-energy">
                <span className="dot bg-energy animate-pulse" /> {t('today')}
              </p>
              <h1 className="mt-1 text-2xl md:text-3xl font-bold leading-tight tracking-tight">
                {t('welcome', { name: user?.fullName ?? session.name })}
              </h1>
              <p className="mt-1 text-sm text-white/80 flex items-center gap-2 flex-wrap">
                {deptName && <span>{deptName}</span>}
                {user?.position && <span className="text-white/40">·</span>}
                {user?.position && <span>{user.position}</span>}
                <RoleBadge role={(user?.role || session.role) as UserRole} locale={locale} />
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <OdooAccessButton size="md" variant="gold" label={t('openOdoo')} />
            <Link href="/erp">
              <span className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/25 px-4 text-sm font-medium hover:bg-white/10 transition">
                <Briefcase size={15} /> ERP Center
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={t('myTickets')} value={openTickets} icon={Ticket} tone={openTickets > 0 ? 'warning' : 'neutral'} />
        <StatCard label={t('myRequests')} value={openRequests} icon={KeyRound} tone={openRequests > 0 ? 'warning' : 'neutral'} />
        <StatCard label={t('todayAnnouncements')} value={recentAnnouncements.length} icon={Megaphone} tone="info" />
        <StatCard label="Odoo" value="Live" icon={Activity} tone="success" hint="Phase 1 · Redirect" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-5">
          <DashboardWidget
            title={t('todayAnnouncements')}
            action={<Link href="/announcements" className="inline-flex items-center gap-1 text-sm font-medium text-petroleum hover:text-navy">{(await getTranslations('common'))('viewAll')} <ArrowRight size={13} /></Link>}
          >
            {recentAnnouncements.length === 0 ? (
              <EmptyState title={t('pendingTasksEmpty')} icon={Megaphone} />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {recentAnnouncements.map((a) => (
                  <AnnouncementCard
                    key={a.id} id={a.id}
                    titleVi={a.titleVi} titleEn={a.titleEn}
                    summaryVi={a.summaryVi} summaryEn={a.summaryEn}
                    category={a.category} pinned={a.pinned} publishedAt={a.publishedAt}
                    locale={locale}
                  />
                ))}
              </div>
            )}
          </DashboardWidget>

          <DashboardWidget title={t('pendingTasks')}>
            <EmptyState
              icon={CheckSquare}
              title={t('pendingTasksEmpty')}
              description={locale === 'en' ? 'Tasks from Odoo will appear here once Phase 3 integration is connected.' : 'Việc cần làm từ Odoo sẽ hiển thị ở đây khi tích hợp Phase 3 hoàn tất.'}
            />
          </DashboardWidget>
        </div>

        <aside className="space-y-5">
          <DashboardWidget title={t('quickActions')}>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link href="/erp" className="group rounded-xl border border-navy-100/70 px-3 py-3 hover:bg-navy-50/70 transition">
                <Briefcase size={16} className="text-petroleum mb-1.5" />
                <span className="block font-medium text-navy">{t('openOdoo')}</span>
              </Link>
              <Link href="/directory" className="group rounded-xl border border-navy-100/70 px-3 py-3 hover:bg-navy-50/70 transition">
                <Users2 size={16} className="text-petroleum mb-1.5" />
                <span className="block font-medium text-navy">{locale === 'en' ? 'Directory' : 'Danh bạ'}</span>
              </Link>
              <Link href="/org-chart" className="group rounded-xl border border-navy-100/70 px-3 py-3 hover:bg-navy-50/70 transition">
                <Network size={16} className="text-petroleum mb-1.5" />
                <span className="block font-medium text-navy">{locale === 'en' ? 'Org Chart' : 'Sơ đồ TC'}</span>
              </Link>
              <Link href="/helpdesk" className="group rounded-xl border border-navy-100/70 px-3 py-3 hover:bg-navy-50/70 transition">
                <LifeBuoy size={16} className="text-petroleum mb-1.5" />
                <span className="block font-medium text-navy">Helpdesk</span>
              </Link>
              <Link href="/hr" className="group rounded-xl border border-navy-100/70 px-3 py-3 hover:bg-navy-50/70 transition">
                <Wrench size={16} className="text-petroleum mb-1.5" />
                <span className="block font-medium text-navy">HR</span>
              </Link>
            </div>
          </DashboardWidget>

          <DashboardWidget title={t('safetyReminder')}>
            <div className="flex items-start gap-2.5">
              <div className="h-9 w-9 shrink-0 rounded-xl bg-amber-50 text-amber-700 inline-flex items-center justify-center">
                <ShieldCheck size={16} />
              </div>
              <p className="text-sm leading-relaxed">{t('safetyMessage')}</p>
            </div>
          </DashboardWidget>

          <DashboardWidget title={t('cultureTitle')}>
            <div className="flex items-start gap-2.5">
              <div className="h-9 w-9 shrink-0 rounded-xl bg-amber-50 text-energy-600 inline-flex items-center justify-center">
                <Sparkles size={16} />
              </div>
              <div>
                <p className="text-sm text-ink">{t('cultureMessage')}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  <Badge tone="gold">Integrity</Badge>
                  <Badge tone="gold">Collaboration</Badge>
                  <Badge tone="gold">Effectiveness</Badge>
                  <Badge tone="gold">Sustainability</Badge>
                </div>
              </div>
            </div>
          </DashboardWidget>
        </aside>
      </div>
    </EmployeeLayout>
  );
}
