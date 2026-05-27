'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { FormField } from '@/components/ui/FormField';
import { Dialog } from '@/components/ui/Dialog';
import { ErrorState } from '@/components/ui/States';
import { ANNOUNCEMENT_CATEGORIES, type AnnouncementCategory } from '@/lib/constants';

export type AnnouncementEditable = {
  id?: string;
  titleVi: string;
  titleEn: string;
  summaryVi?: string | null;
  summaryEn?: string | null;
  contentVi: string;
  contentEn: string;
  category: AnnouncementCategory;
  audience: string;
  pinned: boolean;
  publishedAt?: Date | string | null;
  expiresAt?: Date | string | null;
};

export function AnnouncementForm({
  open, onClose, ann, locale = 'vi',
}: {
  open: boolean;
  onClose: () => void;
  ann?: Partial<AnnouncementEditable>;
  locale?: 'vi' | 'en';
}) {
  const router = useRouter();
  const isEdit = Boolean(ann?.id);
  const [form, setForm] = useState<Partial<AnnouncementEditable>>({
    titleVi: '', titleEn: '', summaryVi: '', summaryEn: '',
    contentVi: '', contentEn: '',
    category: 'GENERAL', audience: 'ALL', pinned: false,
    ...ann,
  });
  const [publish, setPublish] = useState<boolean>(Boolean(ann?.publishedAt));
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  async function submit() {
    setErr(null); setLoading(true);
    try {
      const payload: Record<string, unknown> = { ...form, publish };
      if (form.expiresAt && typeof form.expiresAt === 'string') payload.expiresAt = form.expiresAt;
      const url = isEdit ? `/api/admin/announcements/${ann!.id}` : '/api/admin/announcements';
      const method = isEdit ? 'PATCH' : 'POST';
      const res = await fetch(url, { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setErr(j.error || j.detail || 'Save failed');
        return;
      }
      onClose();
      router.refresh();
    } finally { setLoading(false); }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title={isEdit ? (locale === 'en' ? 'Edit announcement' : 'Sửa thông báo') : (locale === 'en' ? 'New announcement' : 'Tạo thông báo')}
      description={locale === 'en' ? 'Bilingual (VI / EN). Toggle Publish to make it visible.' : 'Song ngữ (VI / EN). Bật Phát hành để hiển thị với người dùng.'}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>{locale === 'en' ? 'Cancel' : 'Hủy'}</Button>
          <Button variant="primary" onClick={submit} disabled={loading}>{loading ? '…' : (locale === 'en' ? (isEdit ? 'Save' : 'Create') : (isEdit ? 'Lưu' : 'Tạo'))}</Button>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <FormField label="Title (VI)" required>
          <Input value={form.titleVi ?? ''} onChange={(e) => set('titleVi', e.target.value)} required />
        </FormField>
        <FormField label="Title (EN)" required>
          <Input value={form.titleEn ?? ''} onChange={(e) => set('titleEn', e.target.value)} required />
        </FormField>
        <FormField label="Summary (VI)">
          <Input value={form.summaryVi ?? ''} onChange={(e) => set('summaryVi', e.target.value)} />
        </FormField>
        <FormField label="Summary (EN)">
          <Input value={form.summaryEn ?? ''} onChange={(e) => set('summaryEn', e.target.value)} />
        </FormField>
        <div className="md:col-span-2">
          <FormField label="Content (VI)" required>
            <Textarea rows={5} value={form.contentVi ?? ''} onChange={(e) => set('contentVi', e.target.value)} required />
          </FormField>
        </div>
        <div className="md:col-span-2">
          <FormField label="Content (EN)" required>
            <Textarea rows={5} value={form.contentEn ?? ''} onChange={(e) => set('contentEn', e.target.value)} required />
          </FormField>
        </div>
        <FormField label="Category" required>
          <Select value={form.category} onChange={(e) => set('category', e.target.value as AnnouncementCategory)}>
            {ANNOUNCEMENT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        </FormField>
        <FormField label="Audience">
          <Input placeholder="ALL · DEPT:FINANCE · ROLE:MANAGER" value={form.audience ?? 'ALL'} onChange={(e) => set('audience', e.target.value)} />
        </FormField>
        <FormField label={locale === 'en' ? 'Expiry' : 'Hết hạn'}>
          <Input type="date" value={typeof form.expiresAt === 'string' ? form.expiresAt.slice(0, 10) : ''} onChange={(e) => set('expiresAt', e.target.value)} />
        </FormField>
        <div className="flex items-end gap-5 text-sm">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={Boolean(form.pinned)} onChange={(e) => set('pinned', e.target.checked)} />
            {locale === 'en' ? 'Pin to top' : 'Ghim đầu'}
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={publish} onChange={(e) => setPublish(e.target.checked)} />
            {locale === 'en' ? 'Publish now' : 'Phát hành ngay'}
          </label>
        </div>
      </div>
      {err && <div className="mt-4"><ErrorState message={err} /></div>}
    </Dialog>
  );
}
