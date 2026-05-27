'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AnnouncementForm, type AnnouncementEditable } from '@/components/admin/AnnouncementForm';
import { Plus, PencilLine, Trash2, Pin, PinOff, Send, EyeOff } from 'lucide-react';

type Row = AnnouncementEditable & { createdAt: Date | string; publishedAt: Date | string | null };

export function AnnouncementsClient({ items, locale }: { items: Row[]; locale: 'vi' | 'en' }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Partial<AnnouncementEditable> | undefined>();
  const [busy, setBusy] = useState<string | null>(null);

  const openCreate = () => { setEditing(undefined); setOpen(true); };
  const openEdit = (a: Row) => {
    setEditing({
      ...a,
      expiresAt: a.expiresAt ? new Date(a.expiresAt).toISOString() : null,
    });
    setOpen(true);
  };

  async function quick(id: string, payload: Record<string, unknown>) {
    setBusy(id);
    try {
      const res = await fetch(`/api/admin/announcements/${id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) router.refresh();
      else alert((await res.json().catch(() => ({}))).error ?? 'Failed');
    } finally { setBusy(null); }
  }

  async function del(id: string) {
    if (!confirm(locale === 'en' ? 'Delete this announcement?' : 'Xóa thông báo này?')) return;
    setBusy(id);
    try {
      const res = await fetch(`/api/admin/announcements/${id}`, { method: 'DELETE' });
      if (res.ok) router.refresh();
    } finally { setBusy(null); }
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="muted text-sm">{items.length} {locale === 'en' ? 'announcements' : 'thông báo'}</p>
        <Button onClick={openCreate} className="gap-1.5"><Plus size={14} /> {locale === 'en' ? 'New announcement' : 'Tạo thông báo'}</Button>
      </div>

      <div className="card mt-4 overflow-x-auto !p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-navy-50 text-ink-muted text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-2.5">Title</th>
              <th className="text-left px-4 py-2.5">Category</th>
              <th className="text-left px-4 py-2.5">Audience</th>
              <th className="text-left px-4 py-2.5">Status</th>
              <th className="text-left px-4 py-2.5">Pinned</th>
              <th className="text-left px-4 py-2.5">Published</th>
              <th className="text-right px-4 py-2.5">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((a) => {
              const published = Boolean(a.publishedAt);
              return (
                <tr key={a.id} className="border-t border-navy-100 hover:bg-surface">
                  <td className="px-4 py-2 font-medium text-navy max-w-md">{locale === 'en' ? a.titleEn : a.titleVi}</td>
                  <td className="px-4 py-2"><Badge tone="info">{a.category}</Badge></td>
                  <td className="px-4 py-2 text-xs">{a.audience}</td>
                  <td className="px-4 py-2"><Badge tone={published ? 'success' : 'neutral'}>{published ? 'PUBLISHED' : 'DRAFT'}</Badge></td>
                  <td className="px-4 py-2">{a.pinned ? '📌' : '—'}</td>
                  <td className="px-4 py-2 muted text-xs">{a.publishedAt ? new Date(a.publishedAt).toLocaleString() : '—'}</td>
                  <td className="px-4 py-2 text-right whitespace-nowrap">
                    <button onClick={() => openEdit(a)} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-petroleum hover:bg-navy-50"><PencilLine size={13} /> Edit</button>
                    {published ? (
                      <button disabled={busy === a.id} onClick={() => quick(a.id!, { publish: false })} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50"><EyeOff size={13} /> Unpublish</button>
                    ) : (
                      <button disabled={busy === a.id} onClick={() => quick(a.id!, { publish: true })} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-green-700 hover:bg-green-50"><Send size={13} /> Publish</button>
                    )}
                    <button disabled={busy === a.id} onClick={() => quick(a.id!, { pinned: !a.pinned })} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50">
                      {a.pinned ? <><PinOff size={13} /> Unpin</> : <><Pin size={13} /> Pin</>}
                    </button>
                    <button disabled={busy === a.id} onClick={() => del(a.id!)} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50"><Trash2 size={13} /> Delete</button>
                  </td>
                </tr>
              );
            })}
            {items.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-8 text-center muted">{locale === 'en' ? 'No announcements yet.' : 'Chưa có thông báo.'}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <AnnouncementForm open={open} onClose={() => setOpen(false)} ann={editing} locale={locale} />
    </>
  );
}
