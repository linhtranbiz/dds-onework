import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { LeaveForm } from './LeaveForm';
import { getLocale } from 'next-intl/server';

export default async function LeavePage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Leave Request' : 'Đăng ký nghỉ phép'}</h1>
      <p className="muted mt-1">
        {locale === 'en'
          ? 'Submit a leave request. Once Odoo HR is connected, requests sync to Odoo Approvals.'
          : 'Gửi đăng ký nghỉ phép. Khi Odoo HR được kết nối, yêu cầu sẽ đồng bộ vào Odoo Approvals.'}
      </p>
      <div className="card mt-5 max-w-2xl"><LeaveForm /></div>
    </EmployeeLayout>
  );
}
