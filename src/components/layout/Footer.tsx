import { Link } from '@/i18n/navigation';
import { Logo } from './Logo';
import { getTranslations, getLocale } from 'next-intl/server';

export async function Footer() {
  const t = await getTranslations('footer');
  const tNav = await getTranslations('nav');
  const locale = (await getLocale()) as 'vi' | 'en';
  const year = new Date().getFullYear();

  const columns: { titleVi: string; titleEn: string; items: { href: string; labelVi: string; labelEn: string; external?: boolean }[] }[] = [
    {
      titleVi: 'Cổng làm việc', titleEn: 'Workplace',
      items: [
        { href: '/login',          labelVi: 'Đăng nhập',           labelEn: 'Sign in' },
        { href: '/request-access', labelVi: 'Yêu cầu cấp quyền',   labelEn: 'Request access' },
        { href: '/helpdesk',       labelVi: 'IT Helpdesk',         labelEn: 'IT Helpdesk' },
        { href: '/security-notice',labelVi: 'Thông báo bảo mật',   labelEn: 'Security notice' },
      ],
    },
    {
      titleVi: 'Hệ thống', titleEn: 'Systems',
      items: [
        { href: 'https://odoo19.ddspetro.com/odoo', labelVi: 'Odoo ERP', labelEn: 'Odoo ERP', external: true },
        { href: '/erp',           labelVi: 'ERP Access Center', labelEn: 'ERP Access Center' },
        { href: '/tools',         labelVi: 'Công cụ phòng ban',  labelEn: 'Department tools' },
        { href: '/announcements', labelVi: 'Thông báo',          labelEn: 'Announcements' },
      ],
    },
    {
      titleVi: 'Pháp lý', titleEn: 'Legal',
      items: [
        { href: '/legal/privacy', labelVi: 'Chính sách riêng tư', labelEn: 'Privacy' },
        { href: '/legal/terms',   labelVi: 'Điều khoản',          labelEn: 'Terms' },
        { href: '/security-notice', labelVi: 'Bảo mật',           labelEn: 'Security' },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="brand-bar" />
      <div className="container-app py-12 lg:py-14 grid gap-10 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg inline-block p-2.5 shadow-card">
            <Logo size="md" />
          </div>
          <p className="mt-5 text-sm text-white/70 max-w-xs leading-relaxed">
            {locale === 'en'
              ? 'DDS OneWork is the secure internal gateway for DDS Group — petroleum import, trading, distribution, logistics and finance.'
              : 'DDS OneWork là cổng nội bộ bảo mật của DDS Group — nhập khẩu, kinh doanh, phân phối, logistics và tài chính ngành xăng dầu.'}
          </p>
          <a
            href={process.env.NEXT_PUBLIC_COMPANY_SITE || 'https://duongdong.com.vn'}
            target="_blank" rel="noreferrer noopener"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-energy hover:text-amber-300"
          >
            duongdong.com.vn →
          </a>
        </div>

        {columns.map((col) => (
          <div key={col.titleEn}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
              {locale === 'en' ? col.titleEn : col.titleVi}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.items.map((it) => (
                <li key={it.href + it.labelEn}>
                  {it.external ? (
                    <a href={it.href} target="_blank" rel="noreferrer noopener" className="text-white/80 hover:text-white">
                      {locale === 'en' ? it.labelEn : it.labelVi} ↗
                    </a>
                  ) : (
                    <Link href={it.href as any} className="text-white/80 hover:text-white">
                      {locale === 'en' ? it.labelEn : it.labelVi}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-app py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p className="text-white/55">
            © {year} <span className="font-medium text-white">{t('company')}</span>. {t('rights')}
          </p>
          <p className="text-white/55">
            {locale === 'en'
              ? 'For authorized DDS Group employees only. Unauthorized access is prohibited.'
              : 'Chỉ dành cho nhân sự DDS Group được ủy quyền. Cấm truy cập trái phép.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
