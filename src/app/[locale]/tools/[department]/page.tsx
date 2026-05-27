import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Badge } from '@/components/ui/Badge';
import { DEPARTMENT_TOOLS } from '@/lib/data/department-tools';
import { DEPARTMENT_CODES, type DepartmentCode } from '@/lib/constants';
import { getLocale, getTranslations } from 'next-intl/server';

export function generateStaticParams() {
  return DEPARTMENT_CODES.map((c) => ({ department: c.toLowerCase() }));
}

export default async function DepartmentToolsPage({ params }: { params: { department: string } }) {
  const code = params.department.toUpperCase() as DepartmentCode;
  if (!DEPARTMENT_CODES.includes(code)) notFound();

  const tools = DEPARTMENT_TOOLS[code] || [];
  const locale = (await getLocale()) as 'vi' | 'en';
  const tCenters = await getTranslations('tools.centers');
  const t = await getTranslations('common');
  const odooWeb = process.env.NEXT_PUBLIC_ODOO_WEB_URL || 'https://odoo19.ddspetro.com/odoo';

  return (
    <EmployeeLayout>
      <nav className="text-xs text-ink-muted mb-2">
        <Link href="/tools" className="hover:text-navy">{(await getTranslations('nav'))('tools')}</Link>
        <span className="mx-1">/</span>
        <span>{tCenters(code as any)}</span>
      </nav>

      <h1 className="text-2xl font-bold text-navy">{tCenters(code as any)}</h1>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => {
          const name = locale === 'en' ? tool.nameEn : tool.nameVi;
          const sub = locale === 'en' ? tool.nameVi : tool.nameEn;
          if (tool.href) {
            return (
              <Link key={tool.key} href={tool.href as any} className="card card-hover block">
                <div className="flex items-center gap-2 mb-1">
                  <Badge tone="info">DDS</Badge>
                </div>
                <h3 className="font-semibold text-navy">{name}</h3>
                <p className="muted text-xs">{sub}</p>
              </Link>
            );
          }
          if (tool.odooPath) {
            return (
              <a key={tool.key} href={odooWeb.replace(/\/odoo$/, '') + tool.odooPath} target="_blank" rel="noopener noreferrer" className="card card-hover block">
                <div className="flex items-center gap-2 mb-1">
                  <Badge tone="gold">Odoo</Badge>
                </div>
                <h3 className="font-semibold text-navy">{name}</h3>
                <p className="muted text-xs">{sub}</p>
                <p className="mt-3 text-sm font-medium text-energy">{t('openInOdoo')} →</p>
              </a>
            );
          }
          return (
            <div key={tool.key} className="card opacity-70">
              <div className="flex items-center gap-2 mb-1">
                <Badge tone="neutral">{t('comingSoon')}</Badge>
              </div>
              <h3 className="font-semibold text-navy">{name}</h3>
              <p className="muted text-xs">{sub}</p>
            </div>
          );
        })}
      </div>
    </EmployeeLayout>
  );
}
