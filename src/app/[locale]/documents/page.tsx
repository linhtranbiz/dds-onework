import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { EmptyState } from '@/components/ui/States';
import { getLocale } from 'next-intl/server';

export default async function DocumentsPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Document Center' : 'Trung tâm tài liệu'}</h1>
      <div className="mt-5">
        <EmptyState
          title={locale === 'en' ? 'Document center placeholder' : 'Trung tâm tài liệu (placeholder)'}
          description={locale === 'en' ? 'Will integrate with Odoo Documents in Phase 3.' : 'Sẽ tích hợp với Odoo Documents ở Phase 3.'}
        />
      </div>
    </EmployeeLayout>
  );
}
