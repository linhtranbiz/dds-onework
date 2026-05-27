import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { EmptyState } from '@/components/ui/States';
import { getLocale } from 'next-intl/server';

export default async function HandbookPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Employee Handbook' : 'Sổ tay nhân viên'}</h1>
      <div className="mt-5"><EmptyState title={locale === 'en' ? 'Handbook content placeholder' : 'Nội dung sổ tay (placeholder)'} /></div>
    </EmployeeLayout>
  );
}
