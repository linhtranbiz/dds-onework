import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Card } from '@/components/ui/Card';
import { getLocale } from 'next-intl/server';

export default async function HrSupportPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'HR Support' : 'Hỗ trợ HR'}</h1>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Card>
          <h3 className="font-semibold text-navy">📧 hr@ddspetro.com</h3>
          <p className="muted text-xs mt-1">{locale === 'en' ? 'Email the HR team' : 'Liên hệ qua email'}</p>
        </Card>
        <Card>
          <h3 className="font-semibold text-navy">📞 Ext. 1010</h3>
          <p className="muted text-xs mt-1">{locale === 'en' ? 'Internal HR hotline' : 'Đường dây nội bộ HR'}</p>
        </Card>
      </div>
    </EmployeeLayout>
  );
}
