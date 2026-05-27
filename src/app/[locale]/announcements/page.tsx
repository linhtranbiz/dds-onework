import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { AnnouncementCard } from '@/components/dashboard/AnnouncementCard';
import { EmptyState } from '@/components/ui/States';
import { prisma } from '@/lib/prisma';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function AnnouncementsPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const t = await getTranslations('nav');
  const items = await prisma.announcement.findMany({
    where: { publishedAt: { not: null } },
    orderBy: [{ pinned: 'desc' }, { publishedAt: 'desc' }],
    take: 100,
  });
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{t('announcements')}</h1>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.length === 0 ? (
          <EmptyState title={locale === 'en' ? 'No announcements yet.' : 'Chưa có thông báo nào.'} />
        ) : items.map((a) => (
          <AnnouncementCard
            key={a.id} id={a.id}
            titleVi={a.titleVi} titleEn={a.titleEn}
            summaryVi={a.summaryVi} summaryEn={a.summaryEn}
            category={a.category} pinned={a.pinned} publishedAt={a.publishedAt}
            locale={locale}
          />
        ))}
      </div>
    </EmployeeLayout>
  );
}
