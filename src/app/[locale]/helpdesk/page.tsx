import { getTranslations } from 'next-intl/server';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { HelpdeskForm } from '@/components/forms/HelpdeskForm';

export default async function HelpdeskPage() {
  const t = await getTranslations('helpdesk');
  return (
    <PublicLayout>
      <div className="container-app py-10 max-w-4xl">
        <h1 className="text-2xl font-bold text-navy">{t('title')}</h1>
        <p className="muted mt-2">{t('subtitle')}</p>
        <div className="card mt-5">
          <HelpdeskForm />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 text-sm">
          <div className="card">
            <p className="font-medium">📧 {process.env.NEXT_PUBLIC_HELPDESK_EMAIL || 'it.helpdesk@ddspetro.com'}</p>
          </div>
          <div className="card">
            <p className="font-medium">📞 {process.env.NEXT_PUBLIC_HELPDESK_PHONE || '+84-000-000-0000'}</p>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
