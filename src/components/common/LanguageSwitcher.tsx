'use client';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useTransition } from 'react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, start] = useTransition();

  const switchTo = (next: 'vi' | 'en') => {
    if (next === locale) return;
    start(() => router.replace(pathname, { locale: next }));
  };

  return (
    <div className="inline-flex rounded-lg border border-navy-100 bg-white p-0.5 text-xs font-medium">
      <button
        onClick={() => switchTo('vi')}
        disabled={pending}
        className={`px-2.5 py-1 rounded-md transition ${locale === 'vi' ? 'bg-navy text-white' : 'text-navy hover:bg-navy-50'}`}
        aria-pressed={locale === 'vi'}
      >VI</button>
      <button
        onClick={() => switchTo('en')}
        disabled={pending}
        className={`px-2.5 py-1 rounded-md transition ${locale === 'en' ? 'bg-navy text-white' : 'text-navy hover:bg-navy-50'}`}
        aria-pressed={locale === 'en'}
      >EN</button>
    </div>
  );
}
