'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { RoleBadge } from '@/components/common/RoleBadge';
import { UserForm, type UserEditable } from '@/components/admin/UserForm';
import { Plus, PencilLine, Ban, ShieldOff, ShieldCheck } from 'lucide-react';
import type { UserRole, UserStatus } from '@/lib/constants';

type Row = UserEditable & {
  department?: { id: string; nameVi: string; nameEn: string; code: string } | null;
  lastLoginAt?: Date | string | null;
  createdAt: Date | string;
};

type Dept = { id: string; nameVi: string; nameEn: string; code: string };

export function UsersClient({ users, departments, locale }: { users: Row[]; departments: Dept[]; locale: 'vi' | 'en' }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Partial<UserEditable> | undefined>(undefined);
  const [busyId, setBusyId] = useState<string | null>(null);

  const openCreate = () => { setEditing(undefined); setOpen(true); };
  const openEdit = (u: Row) => {
    setEditing({
      id: u.id, email: u.email, employeeId: u.employeeId, fullName: u.fullName,
      role: u.role as UserRole, status: u.status as UserStatus, departmentId: u.departmentId,
      position: u.position, phone: u.phone, preferredLang: u.preferredLang,
    });
    setOpen(true);
  };

  async function quickStatus(u: Row, status: UserStatus) {
    if (!confirm(locale === 'en' ? `Set ${u.email} → ${status}?` : `Đổi ${u.email} → ${status}?`)) return;
    setBusyId(u.id!);
    try {
      const res = await fetch(`/api/admin/users/${u.id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) router.refresh();
      else alert((await res.json().catch(() => ({}))).error ?? 'Failed');
    } finally { setBusyId(null); }
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="muted text-sm">{users.length} {locale === 'en' ? 'users' : 'người dùng'}</p>
        <Button onClick={openCreate} variant="primary" className="gap-1.5"><Plus size={14} /> {locale === 'en' ? 'New user' : 'Tạo người dùng'}</Button>
      </div>

      <div className="card mt-4 overflow-x-auto !p-0">
        <table className="min-w-full text-sm">
          <thead className="bg-navy-50 text-ink-muted text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-2.5">{locale === 'en' ? 'Name' : 'Họ tên'}</th>
              <th className="text-left px-4 py-2.5">Email</th>
              <th className="text-left px-4 py-2.5">ID</th>
              <th className="text-left px-4 py-2.5">{locale === 'en' ? 'Department' : 'Phòng ban'}</th>
              <th className="text-left px-4 py-2.5">{locale === 'en' ? 'Role' : 'Vai trò'}</th>
              <th className="text-left px-4 py-2.5">{locale === 'en' ? 'Status' : 'Trạng thái'}</th>
              <th className="text-right px-4 py-2.5">{locale === 'en' ? 'Actions' : 'Thao tác'}</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-navy-100 hover:bg-surface">
                <td className="px-4 py-2 font-semibold text-navy">{u.fullName}</td>
                <td className="px-4 py-2">{u.email}</td>
                <td className="px-4 py-2 font-mono text-xs">{u.employeeId ?? '—'}</td>
                <td className="px-4 py-2">{locale === 'en' ? u.department?.nameEn : u.department?.nameVi}</td>
                <td className="px-4 py-2"><RoleBadge role={u.role as UserRole} locale={locale} /></td>
                <td className="px-4 py-2">
                  <Badge tone={u.status === 'ACTIVE' ? 'success' : u.status === 'LOCKED' ? 'warning' : 'neutral'}>{u.status}</Badge>
                </td>
                <td className="px-4 py-2 text-right whitespace-nowrap">
                  <button onClick={() => openEdit(u)} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-petroleum hover:bg-navy-50">
                    <PencilLine size={13} /> {locale === 'en' ? 'Edit' : 'Sửa'}
                  </button>
                  {u.status === 'ACTIVE' ? (
                    <button disabled={busyId === u.id} onClick={() => quickStatus(u, 'DISABLED')} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50">
                      <Ban size={13} /> {locale === 'en' ? 'Disable' : 'Khóa'}
                    </button>
                  ) : (
                    <button disabled={busyId === u.id} onClick={() => quickStatus(u, 'ACTIVE')} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-green-700 hover:bg-green-50">
                      <ShieldCheck size={13} /> {locale === 'en' ? 'Activate' : 'Kích hoạt'}
                    </button>
                  )}
                  {u.status === 'LOCKED' && (
                    <button disabled={busyId === u.id} onClick={() => quickStatus(u, 'ACTIVE')} className="ml-1 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50">
                      <ShieldOff size={13} /> {locale === 'en' ? 'Unlock' : 'Mở khóa'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UserForm open={open} onClose={() => setOpen(false)} user={editing} departments={departments} locale={locale} />
    </>
  );
}
