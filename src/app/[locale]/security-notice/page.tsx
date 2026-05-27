import { PublicLayout } from '@/components/layout/PublicLayout';
import { SecurityNotice } from '@/components/common/SecurityNotice';
import { getTranslations } from 'next-intl/server';

export default async function SecurityNoticePage() {
  const t = await getTranslations('security');
  return (
    <PublicLayout>
      <div className="container-app py-10 max-w-3xl">
        <h1 className="text-2xl font-bold text-navy">{t('title')}</h1>
        <p className="muted mt-2">{t('intro')}</p>
        <div className="mt-6">
          <SecurityNotice />
        </div>
      </div>
    </PublicLayout>
  );
}
