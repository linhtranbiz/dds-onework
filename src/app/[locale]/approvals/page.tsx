import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { EmptyState } from '@/components/ui/States';
import { OdooAccessButton } from '@/components/common/OdooAccessButton';
import { getLocale } from 'next-intl/server';

export default async function ApprovalsPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Approvals' : 'Phê duyệt'}</h1>
          <p className="muted mt-1">{locale === 'en' ? 'Pending approval items will sync from Odoo Approvals.' : 'Các mục chờ phê duyệt sẽ đồng bộ từ Odoo Approvals.'}</p>
        </div>
        <OdooAccessButton label={locale === 'en' ? 'Open Odoo Approvals' : 'Mở Odoo Approvals'} />
      </div>
      <div className="mt-5">
        <EmptyState
          title={locale === 'en' ? 'No items yet.' : 'Chưa có mục nào.'}
          description={locale === 'en' ? 'Phase 3 will populate this from Odoo via API.' : 'Phase 3 sẽ điền dữ liệu từ Odoo qua API.'}
        />
      </div>
    </EmployeeLayout>
  );
}
