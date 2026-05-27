'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Dialog } from '@/components/ui/Dialog';
import { FormField } from '@/components/ui/FormField';
import { CheckCircle2, XCircle, MessageSquareWarning } from 'lucide-react';

type Row = {
  id: string;
  requestNumber: string;
  fullName: string;
  companyEmail: string;
  department: string;
  position: string;
  requestedSystem: string;
  requestedModules?: string | null;
  reason: string;
  directManager?: string | null;
  status: string;
  reviewerNote?: string | null;
  createdAt: Date | string;
};

const statusTone: Record<string, 'warning' | 'success' | 'danger' | 'info'> = {
  PENDING: 'warning', APPROVED: 'success', REJECTED: 'danger', INFO_REQUIRED: 'info',
};

export function AccessRequestsClient({ items, locale }: { items: Row[]; locale: 'vi' | 'en' }) {
  const router = useRouter();
  const [active, setActive] = useState<Row | null>(null);
  const [action, setAction] = useState<'APPROVE' | 'REJECT' | 'INFO_REQUIRED' | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  function openAction(row: Row, a: 'APPROVE' | 'REJECT' | 'INFO_REQUIRED') {
    setActive(row); setAction(a); setNote(row.reviewerNote ?? '');
  }
  function reset() { setActive(null); setAction(null); setNote(''); }

  async function submit() {
    if (!active || !action) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/access-requests/${active.id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action, note }),
      });
      if (res.ok) { reset(); router.refresh(); }
      else alert((await res.json().catch(() => ({}))).error ?? 'Failed');
    } finally { setBusy(false); }
  }

  return (
    <>
      <div className="card mt-4 overflow-x-auto !p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-navy-50 text-ink-muted text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-2.5">#</th>
              <th className="text-left px-4 py-2.5">{locale === 'en' ? 'Name' : 'Họ tên'}</th>
              <th className="text-left px-4 py-2.5">Email</th>
              <th className="text-left px-4 py-2.5">{locale === 'en' ? 'Dept' : 'Phòng ban'}</th>
              <th className="text-left px-4 py-2.5">System</th>
              <th className="text-left px-4 py-2.5">{locale === 'en' ? 'Reason' : 'Lý do'}</th>
              <th className="text-left px-4 py-2.5">Status</th>
              <th className="text-right px-4 py-2.5">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.id} className="border-t border-navy-100 hover:bg-surface align-top">
                <td className="px-4 py-2.5 font-mono text-xs">{r.requestNumber}</td>
                <td className="px-4 py-2.5 font-semibold text-navy">{r.fullName}<br /><span className="text-[11px] muted font-normal">{r.position}</span></td>
                <td className="px-4 py-2.5">{r.companyEmail}</td>
                <td className="px-4 py-2.5">{r.department}</td>
                <td className="px-4 py-2.5">{r.requestedSystem}</td>
                <td className="px-4 py-2.5 max-w-xs"><span className="line-clamp-2 text-xs">{r.reason}</span></td>
                <td className="px-4 py-2.5"><Badge tone={statusTone[r.status] ?? 'neutral'}>{r.status}</Badge></td>
                <td className="px-4 py-2.5 text-right whitespace-nowrap">
                  {r.status !== 'APPROVED' && (
                    <button onClick={() => openAction(r, 'APPROVE')} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-green-700 hover:bg-green-50"><CheckCircle2 size={13} /> Approve</button>
                  )}
                  {r.status !== 'REJECTED' && (
                    <button onClick={() => openAction(r, 'REJECT')} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50"><XCircle size={13} /> Reject</button>
                  )}
                  <button onClick={() => openAction(r, 'INFO_REQUIRED')} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50"><MessageSquareWarning size={13} /> Info</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={8} className="px-4 py-8 text-center muted">No requests.</td></tr>}
          </tbody>
        </table>
      </div>

      <Dialog
        open={Boolean(active && action)}
        onClose={reset}
        title={action === 'APPROVE' ? (locale === 'en' ? 'Approve request' : 'Duyệt yêu cầu') : action === 'REJECT' ? (locale === 'en' ? 'Reject request' : 'Từ chối yêu cầu') : (locale === 'en' ? 'Request more info' : 'Yêu cầu bổ sung thông tin')}
        description={active ? `${active.requestNumber} · ${active.fullName} · ${active.companyEmail}` : undefined}
        footer={
          <>
            <Button variant="ghost" onClick={reset} disabled={busy}>{locale === 'en' ? 'Cancel' : 'Hủy'}</Button>
            <Button variant={action === 'APPROVE' ? 'primary' : action === 'REJECT' ? 'danger' : 'gold'} onClick={submit} disabled={busy}>{busy ? '…' : (locale === 'en' ? 'Confirm' : 'Xác nhận')}</Button>
          </>
        }
      >
        {active && (
          <div className="space-y-3 text-sm">
            <div className="rounded-sm bg-surface px-3 py-2">
              <p className="font-medium">{locale === 'en' ? 'Reason' : 'Lý do'}</p>
              <p className="muted">{active.reason}</p>
            </div>
            <FormField label={locale === 'en' ? 'Note to requester (optional)' : 'Ghi chú cho người yêu cầu (tùy chọn)'}>
              <Textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
            </FormField>
          </div>
        )}
      </Dialog>
    </>
  );
}
