'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { FormField } from '@/components/ui/FormField';
import { SuccessMessage } from '@/components/ui/States';
import { useLocale } from 'next-intl';

export function LeaveForm() {
  const locale = useLocale();
  const [form, setForm] = useState({ type: 'ANNUAL', start: '', end: '', reason: '' });
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    await fetch('/api/leave', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) });
    setLoading(false); setOk(true);
  }

  if (ok) return <SuccessMessage message={locale === 'en' ? 'Leave request submitted (pending Odoo HR sync).' : 'Đã ghi nhận đăng ký nghỉ (chờ đồng bộ Odoo HR).'} />;

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <FormField label={locale === 'en' ? 'Type' : 'Loại phép'} required>
        <Select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>
          <option value="ANNUAL">{locale === 'en' ? 'Annual' : 'Phép năm'}</option>
          <option value="SICK">{locale === 'en' ? 'Sick' : 'Ốm'}</option>
          <option value="UNPAID">{locale === 'en' ? 'Unpaid' : 'Không lương'}</option>
          <option value="OTHER">{locale === 'en' ? 'Other' : 'Khác'}</option>
        </Select>
      </FormField>
      <div />
      <FormField label={locale === 'en' ? 'Start date' : 'Ngày bắt đầu'} required>
        <Input type="date" required value={form.start} onChange={(e) => setForm((f) => ({ ...f, start: e.target.value }))} />
      </FormField>
      <FormField label={locale === 'en' ? 'End date' : 'Ngày kết thúc'} required>
        <Input type="date" required value={form.end} onChange={(e) => setForm((f) => ({ ...f, end: e.target.value }))} />
      </FormField>
      <div className="sm:col-span-2">
        <FormField label={locale === 'en' ? 'Reason' : 'Lý do'}>
          <Textarea rows={3} value={form.reason} onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))} />
        </FormField>
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" disabled={loading}>{loading ? '…' : (locale === 'en' ? 'Submit' : 'Gửi')}</Button>
      </div>
    </form>
  );
}
