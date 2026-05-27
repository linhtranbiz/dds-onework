import { AdminLayout } from '@/components/layout/AdminLayout';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';

export default async function AdminAuditPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const [logs, attempts] = await Promise.all([
    prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' }, take: 100, include: { user: true } }),
    prisma.loginAttempt.findMany({ where: { success: false }, orderBy: { createdAt: 'desc' }, take: 50 }),
  ]);
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Audit Logs' : 'Nhật ký Audit'}</h1>

      <h2 className="section-title mt-6">{locale === 'en' ? 'Recent activity' : 'Hoạt động gần đây'}</h2>
      <div className="card mt-3 overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-navy-50 text-ink-muted text-xs uppercase">
            <tr>
              <th className="text-left px-4 py-2">When</th>
              <th className="text-left px-4 py-2">User</th>
              <th className="text-left px-4 py-2">Action</th>
              <th className="text-left px-4 py-2">Entity</th>
              <th className="text-left px-4 py-2">IP</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id} className="border-t border-navy-50">
                <td className="px-4 py-2 muted text-xs">{l.createdAt.toLocaleString()}</td>
                <td className="px-4 py-2">{l.user?.fullName ?? '—'}</td>
                <td className="px-4 py-2 font-mono text-xs">{l.action}</td>
                <td className="px-4 py-2 text-xs">{l.entity ?? '—'} {l.entityId ? `(${l.entityId.slice(0, 8)})` : ''}</td>
                <td className="px-4 py-2 muted text-xs">{l.ip ?? '—'}</td>
              </tr>
            ))}
            {logs.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-center muted">No activity yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <h2 className="section-title mt-8">{locale === 'en' ? 'Failed login attempts' : 'Đăng nhập thất bại'}</h2>
      <div className="card mt-3 overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-navy-50 text-ink-muted text-xs uppercase">
            <tr><th className="text-left px-4 py-2">When</th><th className="text-left px-4 py-2">Email</th><th className="text-left px-4 py-2">Reason</th><th className="text-left px-4 py-2">IP</th></tr>
          </thead>
          <tbody>
            {attempts.map((a) => (
              <tr key={a.id} className="border-t border-navy-50">
                <td className="px-4 py-2 muted text-xs">{a.createdAt.toLocaleString()}</td>
                <td className="px-4 py-2">{a.email}</td>
                <td className="px-4 py-2 font-mono text-xs">{a.reason ?? '—'}</td>
                <td className="px-4 py-2 muted text-xs">{a.ip ?? '—'}</td>
              </tr>
            ))}
            {attempts.length === 0 && <tr><td colSpan={4} className="px-4 py-6 text-center muted">No failed attempts.</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
