'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { FormField } from '@/components/ui/FormField';
import { SuccessMessage, ErrorState } from '@/components/ui/States';
import { TICKET_CATEGORIES, TICKET_PRIORITIES, DEPARTMENT_CODES } from '@/lib/constants';

export function HelpdeskForm({ embedded = false }: { embedded?: boolean }) {
  const t = useTranslations('helpdesk');
  const tCat = useTranslations('helpdesk.categories');
  const tPri = useTranslations('helpdesk.priorities');
  const tDept = useTranslations('tools.centers');
  const [form, setForm] = useState({
    fullName: '', employeeId: '', department: '', email: '', phone: '',
    category: 'LOGIN', priority: 'MEDIUM', subject: '', description: '',
  });
  const [state, setState] = useState<{ status: 'idle' | 'ok' | 'err'; number?: string; msg?: string }>({ status: 'idle' });
  const [loading, setLoading] = useState(false);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch('/api/helpdesk', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });
      const j = await res.json();
      if (!res.ok) { setState({ status: 'err', msg: j.error || 'error' }); return; }
      setState({ status: 'ok', number: j.number });
    } finally { setLoading(false); }
  }

  if (state.status === 'ok') return <SuccessMessage message={t('success', { number: state.number ?? '—' })} />;

  return (
    <form onSubmit={onSubmit} className={`grid gap-4 ${embedded ? '' : 'md:grid-cols-2'}`}>
      <FormField label={t('fullName')} required><Input required value={form.fullName} onChange={(e) => set('fullName', e.target.value)} /></FormField>
      <FormField label={t('employeeId')}><Input value={form.employeeId} onChange={(e) => set('employeeId', e.target.value)} /></FormField>
      <FormField label={t('email')} required><Input type="email" required value={form.email} onChange={(e) => set('email', e.target.value)} /></FormField>
      <FormField label={t('phone')}><Input value={form.phone} onChange={(e) => set('phone', e.target.value)} /></FormField>
      <FormField label={t('department')}>
        <Select value={form.department} onChange={(e) => set('department', e.target.value)}>
          <option value="">—</option>
          {DEPARTMENT_CODES.map((d) => <option key={d} value={d}>{tDept(d as any) ?? d}</option>)}
        </Select>
      </FormField>
      <FormField label={t('category')} required>
        <Select required value={form.category} onChange={(e) => set('category', e.target.value)}>
          {TICKET_CATEGORIES.map((c) => <option key={c} value={c}>{tCat(c as any)}</option>)}
        </Select>
      </FormField>
      <FormField label={t('priority')} required>
        <Select required value={form.priority} onChange={(e) => set('priority', e.target.value)}>
          {TICKET_PRIORITIES.map((p) => <option key={p} value={p}>{tPri(p as any)}</option>)}
        </Select>
      </FormField>
      <div className="md:col-span-2">
        <FormField label={t('subject')} required>
          <Input required value={form.subject} onChange={(e) => set('subject', e.target.value)} />
        </FormField>
      </div>
      <div className="md:col-span-2">
        <FormField label={t('description')} required>
          <Textarea required rows={5} value={form.description} onChange={(e) => set('description', e.target.value)} />
        </FormField>
      </div>
      {state.status === 'err' && <div className="md:col-span-2"><ErrorState message={state.msg ?? 'error'} /></div>}
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={loading} className="w-full md:w-auto">{loading ? '…' : t('submit')}</Button>
      </div>
    </form>
  );
}
