'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { FormField } from '@/components/ui/FormField';
import { ErrorState } from '@/components/ui/States';
import { USER_ROLES, type UserRole } from '@/lib/constants';

export type ModuleEditable = {
  id: string;
  code: string;
  nameVi: string;
  nameEn: string;
  descriptionVi?: string | null;
  descriptionEn?: string | null;
  odooUrl: string;
  requiredRole: UserRole;
  active: boolean;
  sortOrder: number;
};

export function OdooModuleForm({ open, onClose, mod, locale = 'vi' }: { open: boolean; onClose: () => void; mod: ModuleEditable; locale?: 'vi' | 'en' }) {
  const router = useRouter();
  const [form, setForm] = useState<ModuleEditable>(mod);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const set = <K extends keyof ModuleEditable>(k: K, v: ModuleEditable[K]) => setForm((f) => ({ ...f, [k]: v }));

  async function submit() {
    setErr(null); setBusy(true);
    try {
      const res = await fetch(`/api/admin/odoo-modules/${mod.id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          nameVi: form.nameVi, nameEn: form.nameEn,
          descriptionVi: form.descriptionVi, descriptionEn: form.descriptionEn,
          odooUrl: form.odooUrl, requiredRole: form.requiredRole,
          active: form.active, sortOrder: Number(form.sortOrder),
        }),
      });
      if (res.ok) { onClose(); router.refresh(); }
      else { const j = await res.json().catch(() => ({})); setErr(j.error || j.detail || 'Failed'); }
    } finally { setBusy(false); }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title={locale === 'en' ? `Edit Odoo module · ${mod.code}` : `Sửa module Odoo · ${mod.code}`}
      footer={<>
        <Button variant="ghost" onClick={onClose} disabled={busy}>{locale === 'en' ? 'Cancel' : 'Hủy'}</Button>
        <Button onClick={submit} disabled={busy}>{busy ? '…' : (locale === 'en' ? 'Save' : 'Lưu')}</Button>
      </>}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <FormField label="Name (VI)" required><Input value={form.nameVi} onChange={(e) => set('nameVi', e.target.value)} /></FormField>
        <FormField label="Name (EN)" required><Input value={form.nameEn} onChange={(e) => set('nameEn', e.target.value)} /></FormField>
        <div className="md:col-span-2">
          <FormField label="Description (VI)"><Textarea rows={2} value={form.descriptionVi ?? ''} onChange={(e) => set('descriptionVi', e.target.value)} /></FormField>
        </div>
        <div className="md:col-span-2">
          <FormField label="Description (EN)"><Textarea rows={2} value={form.descriptionEn ?? ''} onChange={(e) => set('descriptionEn', e.target.value)} /></FormField>
        </div>
        <div className="md:col-span-2">
          <FormField label="Odoo URL" required hint="Must be an https URL to your Odoo instance">
            <Input value={form.odooUrl} onChange={(e) => set('odooUrl', e.target.value)} />
          </FormField>
        </div>
        <FormField label="Required role">
          <Select value={form.requiredRole} onChange={(e) => set('requiredRole', e.target.value as UserRole)}>
            {USER_ROLES.filter((r) => r !== 'PUBLIC').map((r) => <option key={r} value={r}>{r}</option>)}
          </Select>
        </FormField>
        <FormField label="Sort order"><Input type="number" min={0} max={999} value={form.sortOrder} onChange={(e) => set('sortOrder', Number(e.target.value))} /></FormField>
        <label className="md:col-span-2 inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.active} onChange={(e) => set('active', e.target.checked)} />
          {locale === 'en' ? 'Active (visible to users)' : 'Hoạt động (hiển thị cho người dùng)'}
        </label>
      </div>
      {err && <div className="mt-4"><ErrorState message={err} /></div>}
    </Dialog>
  );
}
