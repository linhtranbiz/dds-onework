import { getTranslations, getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { LoginForm } from './LoginForm';
import { ShieldCheck, Lock, Briefcase, Users2, LineChart } from 'lucide-react';

export default async function LoginPage() {
  const t = await getTranslations('login');
  const tLanding = await getTranslations('landing');
  const locale = (await getLocale()) as 'vi' | 'en';

  return (
    <PublicLayout>
      <div className="container-app py-12 md:py-20 grid lg:grid-cols-12 gap-10 items-stretch">
        {/* Left — editorial brand panel */}
        <div className="hidden lg:flex lg:col-span-7 animate-slide-up">
          <div className="relative w-full rounded-sm overflow-hidden ring-1 ring-navy-100 bg-dds-gradient text-white">
            <div className="absolute inset-0 bg-dds-radial opacity-70" />
            <div className="absolute inset-0 bg-dot-grid opacity-25" />
            {/* Huge background mark */}
            <div className="absolute -bottom-10 -right-10 text-[300px] leading-none font-black text-white/[0.05] tracking-tighter select-none">DDS</div>
            {/* Red vertical accent */}
            <div className="absolute left-0 top-12 h-32 w-[3px] bg-ddsRed" />
            <div className="relative p-10 lg:p-14 h-full flex flex-col">
              <p className="eyebrow-accent !text-white before:bg-ddsRed">DDS · Sign in</p>
              <h1 className="mt-5 text-display-lg font-display tracking-supertight text-white">
                {tLanding('heroTitle')}
              </h1>
              <p className="mt-5 max-w-md text-white/75 leading-relaxed">
                {locale === 'en'
                  ? 'Single sign-in to Odoo ERP, department tools, requests, and announcements — scoped to your role.'
                  : 'Đăng nhập một cổng để truy cập Odoo ERP, công cụ phòng ban, yêu cầu và thông báo — theo đúng phân quyền.'}
              </p>
              <ul className="mt-auto pt-10 grid gap-3 text-sm">
                {[
                  { Icon: ShieldCheck, vi: 'Audit log đầy đủ, phiên mã hóa',                                en: 'Audit-logged, encrypted sessions' },
                  { Icon: Briefcase,   vi: 'Truy cập 12+ module Odoo theo vai trò',                         en: 'Role-scoped access to 12+ Odoo modules' },
                  { Icon: Users2,      vi: 'Công cụ phòng ban: Finance, Trading, Sales, Logistics, HR, IT', en: 'Department tools across the business' },
                  { Icon: LineChart,   vi: 'Sẵn sàng kết nối Odoo API ở Phase 2/3',                         en: 'Ready for Odoo API integration (Phase 2/3)' },
                ].map(({ Icon, vi, en }) => (
                  <li key={en} className="flex items-start gap-3">
                    <span className="mt-0.5 h-7 w-7 inline-flex items-center justify-center rounded-sm bg-white/10 ring-1 ring-white/15 text-energy"><Icon size={14} /></span>
                    <span className="text-white/85">{locale === 'en' ? en : vi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="lg:col-span-5 animate-slide-up">
          <div className="rounded-sm bg-white ring-1 ring-navy-100 shadow-card p-7 md:p-9 max-w-md mx-auto w-full">
            <p className="eyebrow-accent">DDS OneWork</p>
            <h1 className="mt-3 text-2xl font-display font-bold text-navy tracking-supertight flex items-center gap-2">
              <Lock size={20} className="text-petroleum" /> {t('title')}
            </h1>
            <p className="mt-2 text-sm text-ink-muted">{t('subtitle')}</p>
            <div className="mt-7"><LoginForm /></div>
            <div className="mt-6 pt-5 border-t border-navy-100 flex items-center justify-between text-sm">
              <Link href="/forgot-password" className="font-medium text-petroleum hover:text-navy hover:underline">{t('forgot')}</Link>
              <span className="text-ink-muted">
                {t('noAccount')}{' '}
                <Link href="/request-access" className="font-medium text-petroleum hover:text-navy hover:underline">{t('requestAccess')}</Link>
              </span>
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-ink-muted">
            🔒 {locale === 'en' ? 'Encrypted session · Audit logged · DDS-only' : 'Phiên mã hóa · Có ghi audit · Chỉ DDS'}
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}
