import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { prisma } from '@/lib/prisma';
import { isOdooConfigured, odooConfig } from '@/lib/odoo/config';
import { getLocale } from 'next-intl/server';

export default async function AdminSettingsPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const settings = await prisma.systemSetting.findMany({ orderBy: { group: 'asc' } });
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'System Settings' : 'Cài đặt hệ thống'}</h1>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="section-title">Odoo Integration</h3>
          <dl className="mt-2 space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="muted">Configured</dt><dd>{isOdooConfigured() ? <Badge tone="success">YES</Badge> : <Badge tone="warning">redirect-only</Badge>}</dd></div>
            <div className="flex justify-between"><dt className="muted">Base URL</dt><dd className="font-mono text-xs">{odooConfig.baseUrl}</dd></div>
            <div className="flex justify-between"><dt className="muted">Web URL</dt><dd className="font-mono text-xs">{odooConfig.webUrl}</dd></div>
            <div className="flex justify-between"><dt className="muted">DB</dt><dd className="font-mono text-xs">{odooConfig.db || '—'}</dd></div>
          </dl>
        </Card>

        <Card>
          <h3 className="section-title">Stored settings</h3>
          <table className="mt-2 w-full text-sm">
            <thead className="text-ink-muted text-xs uppercase">
              <tr><th className="text-left py-1">Key</th><th className="text-left py-1">Value</th><th className="text-left py-1">Group</th></tr>
            </thead>
            <tbody>
              {settings.map((s) => (
                <tr key={s.id} className="border-t border-navy-50">
                  <td className="py-1 font-mono text-xs">{s.key}</td>
                  <td className="py-1">{s.value}</td>
                  <td className="py-1 muted text-xs">{s.group ?? '—'}</td>
                </tr>
              ))}
              {settings.length === 0 && <tr><td colSpan={3} className="py-2 muted">No settings.</td></tr>}
            </tbody>
          </table>
        </Card>
      </div>
    </AdminLayout>
  );
}
