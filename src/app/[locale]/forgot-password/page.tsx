import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { ForgotForm } from './ForgotForm';

export default async function ForgotPage() {
  const t = await getTranslations('forgot');
  return (
    <PublicLayout>
      <div className="container-app py-16 max-w-md">
        <h1 className="text-2xl font-bold text-navy">{t('title')}</h1>
        <p className="muted mt-2">{t('subtitle')}</p>
        <div className="card mt-6">
          <ForgotForm successMessage={t('success')} emailLabel={t('emailLabel')} submitLabel={t('submit')} />
          <div className="mt-4 text-sm">
            <Link href="/login" className="text-petroleum hover:underline">← {t('back')}</Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
