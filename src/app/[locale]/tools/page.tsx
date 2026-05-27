import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Link } from '@/i18n/navigation';
import { DEPARTMENT_TOOLS } from '@/lib/data/department-tools';
import { DEPARTMENT_CODES } from '@/lib/constants';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function ToolsHubPage() {
  const t = await getTranslations('tools');
  const tCenters = await getTranslations('tools.centers');
  const locale = (await getLocale()) as 'vi' | 'en';

  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{t('title')}</h1>
      <p className="muted mt-1">{t('subtitle')}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DEPARTMENT_CODES.filter((c) => c !== 'BOARD').map((code) => {
          const tools = DEPARTMENT_TOOLS[code] || [];
          return (
            <Link
              key={code}
              href={`/tools/${code.toLowerCase()}` as any}
              className="card card-hover block"
            >
              <h3 className="font-semibold text-navy">{tCenters(code as any)}</h3>
              <p className="muted text-xs mt-1">{tools.length} {locale === 'en' ? 'tools' : 'công cụ'}</p>
              <ul className="mt-3 space-y-1 text-sm text-ink-muted line-clamp-4">
                {tools.slice(0, 5).map((tool) => (
                  <li key={tool.key}>• {locale === 'en' ? tool.nameEn : tool.nameVi}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-medium text-energy">{t('openCenter')} →</p>
            </Link>
          );
        })}
      </div>
    </EmployeeLayout>
  );
}
