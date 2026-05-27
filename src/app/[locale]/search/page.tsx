import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Input } from '@/components/ui/Input';
import { prisma } from '@/lib/prisma';
import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || '').trim();
  const locale = (await getLocale()) as 'vi' | 'en';

  let announcements: { id: string; titleVi: string; titleEn: string }[] = [];
  if (q) {
    announcements = await prisma.announcement.findMany({
      where: { OR: [{ titleVi: { contains: q } }, { titleEn: { contains: q } }] },
      select: { id: true, titleVi: true, titleEn: true }, take: 20,
    });
  }

  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Search' : 'Tìm kiếm'}</h1>
      <form className="mt-5 max-w-xl">
        <Input name="q" placeholder={locale === 'en' ? 'Search announcements, modules…' : 'Tìm thông báo, module…'} defaultValue={q} />
      </form>
      {q && (
        <div className="mt-6 space-y-2">
          <p className="muted text-sm">{locale === 'en' ? `Results for "${q}"` : `Kết quả cho "${q}"`}</p>
          {announcements.length === 0
            ? <p className="muted text-sm">{locale === 'en' ? 'No matches.' : 'Không có kết quả phù hợp.'}</p>
            : announcements.map((a) => (
              <Link key={a.id} href={`/announcements/${a.id}`} className="card card-hover block">
                <span className="text-xs muted">Announcement</span>
                <p className="font-medium text-navy">{locale === 'en' ? a.titleEn : a.titleVi}</p>
              </Link>
            ))}
        </div>
      )}
    </EmployeeLayout>
  );
}
