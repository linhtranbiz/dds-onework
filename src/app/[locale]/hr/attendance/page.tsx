import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { EmptyState } from '@/components/ui/States';
import { getLocale } from 'next-intl/server';

export default async function AttendancePage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Attendance' : 'Chấm công'}</h1>
      <div className="mt-5">
        <EmptyState
          title={locale === 'en' ? 'Attendance data will sync from Odoo HR.' : 'Dữ liệu chấm công sẽ đồng bộ từ Odoo HR.'}
          description={locale === 'en' ? 'Connect Odoo (Phase 3) to display check-in/out and timesheet data here.' : 'Kết nối Odoo (Phase 3) để hiển thị dữ liệu check-in/out và bảng công.'}
        />
      </div>
    </EmployeeLayout>
  );
}
