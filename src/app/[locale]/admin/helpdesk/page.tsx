import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/Badge';
import { Link } from '@/i18n/navigation';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';

const priorityTone: Record<string, 'neutral' | 'warning' | 'danger'> = {
  LOW: 'neutral', MEDIUM: 'neutral', HIGH: 'warning', URGENT: 'danger',
};

export default async function AdminHelpdeskPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const tickets = await prisma.helpdeskTicket.findMany({
    orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
    take: 200,
  });
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Helpdesk Tickets' : 'Quản lý ticket'}</h1>
      <div className="card mt-5 overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-navy-50 text-ink-muted text-xs uppercase">
            <tr>
              <th className="text-left px-4 py-2">#</th>
              <th className="text-left px-4 py-2">{locale === 'en' ? 'Subject' : 'Tiêu đề'}</th>
              <th className="text-left px-4 py-2">{locale === 'en' ? 'Requester' : 'Người yêu cầu'}</th>
              <th className="text-left px-4 py-2">Category</th>
              <th className="text-left px-4 py-2">Priority</th>
              <th className="text-left px-4 py-2">Status</th>
              <th className="text-left px-4 py-2">{locale === 'en' ? 'Created' : 'Ngày tạo'}</th>
            </tr>
          </thead>
          <tbody>
            {tickets.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-6 text-center muted">{locale === 'en' ? 'No tickets.' : 'Chưa có ticket.'}</td></tr>
            )}
            {tickets.map((t) => (
              <tr key={t.id} className="border-t border-navy-50">
                <td className="px-4 py-2 font-mono text-xs">
                  <Link href={`/admin/helpdesk/${t.id}` as any} className="text-petroleum hover:underline">{t.ticketNumber}</Link>
                </td>
                <td className="px-4 py-2 font-medium">{t.subject}</td>
                <td className="px-4 py-2">{t.requesterName}<br /><span className="muted text-xs">{t.requesterEmail}</span></td>
                <td className="px-4 py-2">{t.category}</td>
                <td className="px-4 py-2"><Badge tone={priorityTone[t.priority] ?? 'neutral'}>{t.priority}</Badge></td>
                <td className="px-4 py-2"><Badge tone={t.status === 'OPEN' ? 'warning' : t.status === 'RESOLVED' || t.status === 'CLOSED' ? 'success' : 'info'}>{t.status}</Badge></td>
                <td className="px-4 py-2 muted text-xs">{t.createdAt.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
