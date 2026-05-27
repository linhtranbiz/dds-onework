'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { FormField } from '@/components/ui/FormField';
import { Dialog } from '@/components/ui/Dialog';
import { ErrorState } from '@/components/ui/States';
import { USER_ROLES, USER_STATUSES, type UserRole, type UserStatus } from '@/lib/constants';

type DeptOpt = { id: string; nameVi: string; nameEn: string; code: string };

export type UserEditable = {
  id?: string;
  email: string;
  employeeId?: string | null;
  fullName: string;
  role: UserRole;
  status: UserStatus;
  departmentId?: string | null;
  position?: string | null;
  phone?: string | null;
  preferredLang: 'vi' | 'en';
};

export function UserForm({
  open, onClose, user, departments, locale = 'vi',
}: {
  open: boolean;
  onClose: () => void;
  /** When `id` is set → edit mode. Otherwise → create. */
  user?: Partial<UserEditable>;
  departments: DeptOpt[];
  locale?: 'vi' | 'en';
}) {
  const router = useRouter();
  const isEdit = Boolean(user?.id);
  const [form, setForm] = useState<Partial<UserEditable> & { password?: string }>({
    email: '', fullName: '', role: 'EMPLOYEE', status: 'ACTIVE', preferredLang: 'vi',
    ...user,
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  async function submit() {
    setErr(null); setLoading(true);
    try {
      const url = isEdit ? `/api/admin/users/${user!.id}` : '/api/admin/users';
      const method = isEdit ? 'PATCH' : 'POST';
      const body: Record<string, unknown> = {
        email: form.email,
        employeeId: form.employeeId || undefined,
        fullName: form.fullName,
        role: form.role,
        status: form.status,
        departmentId: form.departmentId || null,
        position: form.position || undefined,
        phone: form.phone || undefined,
        preferredLang: form.preferredLang,
      };
      if (form.password) body.password = form.password;
      if (isEdit) delete body.email; // email is the unique key; not letting edit it for safety

      const res = await fetch(url, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setErr(j.error || j.detail || 'Save failed');
        return;
      }
      onClose();
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={isEdit ? (locale === 'en' ? 'Edit user' : 'Sửa người dùng') : (locale === 'en' ? 'Create user' : 'Tạo người dùng')}
      description={isEdit ? user?.email : (locale === 'en' ? 'Add a new DDS OneWork user.' : 'Thêm người dùng DDS OneWork mới.')}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>{locale === 'en' ? 'Cancel' : 'Hủy'}</Button>
          <Button onClick={submit} disabled={loading} variant="primary">{loading ? '…' : (isEdit ? (locale === 'en' ? 'Save' : 'Lưu') : (locale === 'en' ? 'Create' : 'Tạo'))}</Button>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <FormField label="Email" required>
          <Input type="email" value={form.email ?? ''} disabled={isEdit} onChange={(e) => set('email', e.target.value)} required />
        </FormField>
        <FormField label="Employee ID">
          <Input value={form.employeeId ?? ''} onChange={(e) => set('employeeId', e.target.value)} />
        </FormField>
        <div className="md:col-span-2">
          <FormField label={locale === 'en' ? 'Full name' : 'Họ và tên'} required>
            <Input value={form.fullName ?? ''} onChange={(e) => set('fullName', e.target.value)} required />
          </FormField>
        </div>
        <FormField label={locale === 'en' ? 'Role' : 'Vai trò'} required>
          <Select value={form.role} onChange={(e) => set('role', e.target.value as UserRole)}>
            {USER_ROLES.filter((r) => r !== 'PUBLIC').map((r) => <option key={r} value={r}>{r}</option>)}
          </Select>
        </FormField>
        <FormField label={locale === 'en' ? 'Status' : 'Trạng thái'} required>
          <Select value={form.status} onChange={(e) => set('status', e.target.value as UserStatus)}>
            {USER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        </FormField>
        <FormField label={locale === 'en' ? 'Department' : 'Phòng ban'}>
          <Select value={form.departmentId ?? ''} onChange={(e) => set('departmentId', e.target.value || null)}>
            <option value="">—</option>
            {departments.map((d) => <option key={d.id} value={d.id}>{locale === 'en' ? d.nameEn : d.nameVi}</option>)}
          </Select>
        </FormField>
        <FormField label={locale === 'en' ? 'Position' : 'Chức danh'}>
          <Input value={form.position ?? ''} onChange={(e) => set('position', e.target.value)} />
        </FormField>
        <FormField label={locale === 'en' ? 'Phone' : 'Số điện thoại'}>
          <Input value={form.phone ?? ''} onChange={(e) => set('phone', e.target.value)} />
        </FormField>
        <FormField label={locale === 'en' ? 'Language' : 'Ngôn ngữ'}>
          <Select value={form.preferredLang} onChange={(e) => set('preferredLang', e.target.value as 'vi' | 'en')}>
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
          </Select>
        </FormField>
        <div className="md:col-span-2">
          <FormField
            label={isEdit ? (locale === 'en' ? 'Reset password (leave blank to keep current)' : 'Đặt lại mật khẩu (để trống nếu không đổi)') : (locale === 'en' ? 'Password' : 'Mật khẩu')}
            required={!isEdit}
            hint={locale === 'en' ? 'Min 8 characters.' : 'Tối thiểu 8 ký tự.'}
          >
            <Input type="password" value={form.password ?? ''} onChange={(e) => set('password', e.target.value)} minLength={8} />
          </FormField>
        </div>
      </div>
      {err && <div className="mt-4"><ErrorState message={err} /></div>}
    </Dialog>
  );
}
