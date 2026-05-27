'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { FormField } from '@/components/ui/FormField';
import { SuccessMessage, ErrorState } from '@/components/ui/States';
import { DEPARTMENT_CODES } from '@/lib/constants';

const SYSTEMS = ['ERP_FRONT', 'ODOO', 'BOTH'] as const;
const MODULES = ['accounting', 'sales', 'purchase', 'inventory', 'hr', 'documents', 'project', 'approvals', 'crm', 'fleet', 'helpdesk', 'reporting'];

export function AccessRequestForm() {
  const t = useTranslations('request');
  const tDept = useTranslations('tools.centers');
  const tSys = useTranslations('request.systems');
  const [form, setForm] = useState({
    fullName: '', employeeId: '', department: '', position: '',
    companyEmail: '', phone: '', requestedSystem: 'BOTH',
    requestedModules: [] as string[], reason: '', directManager: '', requestedStart: '',
  });
  const [state, setState] = useState<{ status: 'idle' | 'ok' | 'err'; msg?: string }>({ status: 'idle' });
  const [loading, setLoading] = useState(false);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));
  const toggleMod = (m: string) =>
    setForm((f) => ({ ...f, requestedModules: f.requestedModules.includes(m) ? f.requestedModules.filter((x) => x !== m) : [...f.requestedModules, m] }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch('/api/access-request', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });
      const j = await res.json();
      if (!res.ok) { setState({ status: 'err', msg: j.error || 'error' }); return; }
      setState({ status: 'ok' });
    } finally { setLoading(false); }
  }

  if (state.status === 'ok') return <SuccessMessage message={t('success')} />;

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      <FormField label={t('fullName')} required><Input required value={form.fullName} onChange={(e) => set('fullName', e.target.value)} /></FormField>
      <FormField label={t('employeeId')}><Input value={form.employeeId} onChange={(e) => set('employeeId', e.target.value)} /></FormField>
      <FormField label={t('department')} required>
        <Select required value={form.department} onChange={(e) => set('department', e.target.value)}>
          <option value="">—</option>
          {DEPARTMENT_CODES.map((d) => <option key={d} value={d}>{tDept(d as any) ?? d}</option>)}
        </Select>
      </FormField>
      <FormField label={t('position')} required><Input required value={form.position} onChange={(e) => set('position', e.target.value)} /></FormField>
      <FormField label={t('companyEmail')} required><Input type="email" required value={form.companyEmail} onChange={(e) => set('companyEmail', e.target.value)} /></FormField>
      <FormField label={t('phone')}><Input value={form.phone} onChange={(e) => set('phone', e.target.value)} /></FormField>
      <FormField label={t('requestedSystem')} required>
        <Select value={form.requestedSystem} onChange={(e) => set('requestedSystem', e.target.value)}>
          {SYSTEMS.map((s) => <option key={s} value={s}>{tSys(s as any)}</option>)}
        </Select>
      </FormField>
      <FormField label={t('manager')}><Input value={form.directManager} onChange={(e) => set('directManager', e.target.value)} /></FormField>
      <FormField label={t('requestedStart')}><Input type="date" value={form.requestedStart} onChange={(e) => set('requestedStart', e.target.value)} /></FormField>
      <div className="md:col-span-2">
        <FormField label={t('requestedModules')}>
          <div className="flex flex-wrap gap-2">
            {MODULES.map((m) => (
              <label key={m} className={`cursor-pointer rounded-full border px-3 py-1 text-xs ${form.requestedModules.includes(m) ? 'bg-navy text-white border-navy' : 'bg-white text-ink border-navy-100'}`}>
                <input type="checkbox" className="sr-only" checked={form.requestedModules.includes(m)} onChange={() => toggleMod(m)} />
                {m}
              </label>
            ))}
          </div>
        </FormField>
      </div>
      <div className="md:col-span-2">
        <FormField label={t('reason')} required>
          <Textarea required value={form.reason} onChange={(e) => set('reason', e.target.value)} rows={4} />
        </FormField>
      </div>
      {state.status === 'err' && <div className="md:col-span-2"><ErrorState message={state.msg ?? 'error'} /></div>}
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={loading} className="w-full md:w-auto">{loading ? '…' : t('submit')}</Button>
      </div>
    </form>
  );
}
