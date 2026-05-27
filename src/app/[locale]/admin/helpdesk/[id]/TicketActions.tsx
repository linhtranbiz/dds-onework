'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { TICKET_STATUSES } from '@/lib/constants';

type StaffOpt = { id: string; fullName: string; email: string };

export function TicketActions({
  id, currentStatus, currentAssigneeId, currentNote, staff, locale = 'vi',
}: {
  id: string;
  currentStatus: string;
  currentAssigneeId?: string | null;
  currentNote?: string | null;
  staff: StaffOpt[];
  locale?: 'vi' | 'en';
}) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [assigneeId, setAssigneeId] = useState(currentAssigneeId ?? '');
  const [note, setNote] = useState(currentNote ?? '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setBusy(true); setMsg(null);
    try {
      const res = await fetch(`/api/admin/helpdesk/${id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          status,
          assigneeId: assigneeId || null,
          internalNote: note || undefined,
        }),
      });
      if (res.ok) { setMsg(locale === 'en' ? 'Saved.' : 'Đã lưu.'); router.refresh(); }
      else setMsg((await res.json().catch(() => ({}))).error ?? 'Failed');
    } finally { setBusy(false); }
  }

  return (
    <Card>
      <h3 className="section-title">{locale === 'en' ? 'Actions' : 'Hành động'}</h3>
      <div className="mt-3 space-y-3">
        <FormField label={locale === 'en' ? 'Status' : 'Trạng thái'}>
          <Select value={status} onChange={(e) => setStatus(e.target.value)}>
            {TICKET_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        </FormField>
        <FormField label={locale === 'en' ? 'Assignee' : 'Người xử lý'}>
          <Select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
            <option value="">— {locale === 'en' ? 'Unassigned' : 'Chưa gán'} —</option>
            {staff.map((u) => <option key={u.id} value={u.id}>{u.fullName} · {u.email}</option>)}
          </Select>
        </FormField>
        <FormField label={locale === 'en' ? 'Internal note' : 'Ghi chú nội bộ'} hint={locale === 'en' ? 'Visible only to admins.' : 'Chỉ admin nhìn thấy.'}>
          <Textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
        </FormField>
        <Button onClick={save} disabled={busy} className="w-full">{busy ? '…' : (locale === 'en' ? 'Save changes' : 'Lưu thay đổi')}</Button>
        {msg && <p className="text-xs muted">{msg}</p>}
      </div>
    </Card>
  );
}
