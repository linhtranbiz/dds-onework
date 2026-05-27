import { notFound } from 'next/navigation';
import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Badge } from '@/components/ui/Badge';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function AnnouncementDetail({ params }: { params: { id: string } }) {
  const a = await prisma.announcement.findUnique({ where: { id: params.id } });
  if (!a) notFound();
  const locale = (await getLocale()) as 'vi' | 'en';
  const title = locale === 'en' ? a.titleEn : a.titleVi;
  const content = locale === 'en' ? a.contentEn : a.contentVi;
  return (
    <EmployeeLayout>
      <Link href="/announcements" className="text-xs text-petroleum hover:underline">← {locale === 'en' ? 'All announcements' : 'Tất cả thông báo'}</Link>
      <h1 className="mt-2 text-2xl font-bold text-navy">{title}</h1>
      <div className="mt-2 flex items-center gap-2">
        <Badge tone="info">{a.category}</Badge>
        {a.pinned && <Badge tone="gold">{locale === 'en' ? 'Pinned' : 'Ghim'}</Badge>}
        {a.publishedAt && <span className="muted text-xs">{new Date(a.publishedAt).toLocaleDateString(locale === 'en' ? 'en-US' : 'vi-VN')}</span>}
      </div>
      <div className="card mt-5 whitespace-pre-line text-sm leading-relaxed">{content}</div>
    </EmployeeLayout>
  );
}
