import { Link } from '@/i18n/navigation';
import { Logo } from './Logo';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { Button } from '@/components/ui/Button';
import { getTranslations } from 'next-intl/server';
import { getSession } from '@/lib/auth/session';
import { LogIn, LogOut, Bell, Search } from 'lucide-react';

const navLinkCls =
  'relative inline-flex items-center px-3 py-2 text-sm font-semibold tracking-tight text-ink/90 hover:text-navy ' +
  'before:absolute before:inset-x-3 before:bottom-1 before:h-[2px] before:bg-ddsRed before:scale-x-0 before:origin-left before:transition-transform ' +
  'hover:before:scale-x-100 focusable rounded';

export async function Header({ variant = 'public' }: { variant?: 'public' | 'employee' | 'admin' }) {
  const t = await getTranslations('nav');
  const session = await getSession();
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 border-b border-navy-100">
      <div className="brand-bar" />
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Logo size="md" />

        <nav className="hidden md:flex items-center gap-1">
          {variant === 'public' && (
            <>
              <Link href="/security-notice" className={navLinkCls}>{t('securityNotice')}</Link>
              <Link href="/helpdesk" className={navLinkCls}>{t('helpdesk')}</Link>
              <Link href="/request-access" className={navLinkCls}>{t('requestAccess')}</Link>
            </>
          )}
          {variant !== 'public' && session && (
            <>
              <Link href="/dashboard" className={navLinkCls}>{t('dashboard')}</Link>
              <Link href="/erp" className={navLinkCls}>{t('erp')}</Link>
              <Link href="/tools" className={navLinkCls}>{t('tools')}</Link>
              <Link href="/announcements" className={navLinkCls}>{t('announcements')}</Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {variant !== 'public' && session && (
            <>
              <Link href="/search" className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-navy-50 hover:text-navy focusable" aria-label="Search"><Search size={16} /></Link>
              <Link href="/notifications" className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-navy-50 hover:text-navy focusable" aria-label="Notifications"><Bell size={16} /></Link>
            </>
          )}
          <LanguageSwitcher />
          {session ? (
            <form action="/api/auth/sign-out" method="post">
              <Button type="submit" size="sm" variant="ghost" className="gap-1.5"><LogOut size={14} /> {t('logout')}</Button>
            </form>
          ) : (
            <Link href="/login">
              <Button size="sm" variant="red" shape="sharp" className="gap-1.5"><LogIn size={14} /> {t('login')}</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
