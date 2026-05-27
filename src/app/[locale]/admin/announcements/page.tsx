import { AdminLayout } from '@/components/layout/AdminLayout';
import { AnnouncementsClient } from './AnnouncementsClient';
import { prisma } from '@/lib/prisma';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function AdminAnnouncementsPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const tAdmin = await getTranslations('admin');
  const items = await prisma.announcement.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{tAdmin('announcements')}</h1>
      <AnnouncementsClient
        locale={locale}
        items={items.map((a) => ({
          id: a.id, titleVi: a.titleVi, titleEn: a.titleEn,
          summaryVi: a.summaryVi, summaryEn: a.summaryEn,
          contentVi: a.contentVi, contentEn: a.contentEn,
          category: a.category as any, audience: a.audience, pinned: a.pinned,
          publishedAt: a.publishedAt, expiresAt: a.expiresAt, createdAt: a.createdAt,
        }))}
      />
    </AdminLayout>
  );
}
