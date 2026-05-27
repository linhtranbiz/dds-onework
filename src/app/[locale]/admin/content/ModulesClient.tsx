'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { OdooModuleForm, type ModuleEditable } from '@/components/admin/OdooModuleForm';
import { PencilLine, Power, PowerOff } from 'lucide-react';

type Row = ModuleEditable & { departments: { code: string }[] };

export function ModulesClient({ rows, locale }: { rows: Row[]; locale: 'vi' | 'en' }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ModuleEditable | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  async function toggleActive(r: Row) {
    setBusy(r.id);
    try {
      const res = await fetch(`/api/admin/odoo-modules/${r.id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ active: !r.active }),
      });
      if (res.ok) router.refresh();
    } finally { setBusy(null); }
  }

  return (
    <>
      <div className="card mt-4 overflow-x-auto !p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-navy-50 text-ink-muted text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-2.5">Code</th>
              <th className="text-left px-4 py-2.5">{locale === 'en' ? 'Name' : 'Tên'}</th>
              <th className="text-left px-4 py-2.5">URL</th>
              <th className="text-left px-4 py-2.5">Required</th>
              <th className="text-left px-4 py-2.5">Departments</th>
              <th className="text-left px-4 py-2.5">Active</th>
              <th className="text-right px-4 py-2.5">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id} className="border-t border-navy-100 hover:bg-surface">
                <td className="px-4 py-2.5 font-mono text-xs">{m.code}</td>
                <td className="px-4 py-2.5 font-semibold text-navy">{locale === 'en' ? m.nameEn : m.nameVi}</td>
                <td className="px-4 py-2.5 text-xs"><a target="_blank" rel="noopener noreferrer" className="text-petroleum hover:underline" href={m.odooUrl}>{m.odooUrl}</a></td>
                <td className="px-4 py-2.5"><Badge tone="neutral">{m.requiredRole}</Badge></td>
                <td className="px-4 py-2.5"><div className="flex flex-wrap gap-1">{m.departments.map((d) => <Badge key={d.code} tone="info">{d.code}</Badge>)}</div></td>
                <td className="px-4 py-2.5">{m.active ? '✅' : '⛔'}</td>
                <td className="px-4 py-2.5 text-right whitespace-nowrap">
                  <button onClick={() => { setEditing(m); setOpen(true); }} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-petroleum hover:bg-navy-50">
                    <PencilLine size={13} /> Edit
                  </button>
                  <button disabled={busy === m.id} onClick={() => toggleActive(m)} className={`ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${m.active ? 'text-red-700 hover:bg-red-50' : 'text-green-700 hover:bg-green-50'}`}>
                    {m.active ? <><PowerOff size={13} /> Disable</> : <><Power size={13} /> Enable</>}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && <OdooModuleForm open={open} onClose={() => setOpen(false)} mod={editing} locale={locale} />}
    </>
  );
}
