import { getTranslations } from 'next-intl/server';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { AccessRequestForm } from '@/components/forms/AccessRequestForm';
import { SecurityNotice } from '@/components/common/SecurityNotice';

export default async function RequestAccessPage() {
  const t = await getTranslations('request');
  return (
    <PublicLayout>
      <div className="container-app py-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h1 className="text-2xl font-bold text-navy">{t('title')}</h1>
          <p className="muted mt-2">{t('subtitle')}</p>
          <div className="card mt-5">
            <AccessRequestForm />
          </div>
        </div>
        <aside className="space-y-4">
          <SecurityNotice />
        </aside>
      </div>
    </PublicLayout>
  );
}
