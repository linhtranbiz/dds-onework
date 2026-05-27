'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { ErrorState, SuccessMessage } from '@/components/ui/States';
import { useLocale } from 'next-intl';
import { KeyRound } from 'lucide-react';

export function ChangePasswordForm() {
  const locale = useLocale();
  const router = useRouter();
  const [cur, setCur] = useState('');
  const [next1, setNext1] = useState('');
  const [next2, setNext2] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null); setOk(false);
    if (next1 !== next2) { setErr(locale === 'en' ? 'New passwords do not match.' : 'Mật khẩu mới không khớp.'); return; }
    if (next1.length < 8) { setErr(locale === 'en' ? 'New password must be at least 8 characters.' : 'Mật khẩu mới phải có ít nhất 8 ký tự.'); return; }
    setBusy(true);
    try {
      const res = await fetch('/api/user/change-password', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ currentPassword: cur, newPassword: next1 }),
      });
      if (res.ok) {
        setOk(true); setCur(''); setNext1(''); setNext2('');
        router.refresh();
      } else {
        const j = await res.json().catch(() => ({}));
        setErr(j.error === 'BAD_CURRENT_PASSWORD'
          ? (locale === 'en' ? 'Current password is incorrect.' : 'Mật khẩu hiện tại không đúng.')
          : (j.error || 'Failed'));
      }
    } finally { setBusy(false); }
  }

  return (
    <Card>
      <h3 className="section-title flex items-center gap-2"><KeyRound size={16} className="text-petroleum" /> {locale === 'en' ? 'Change password' : 'Đổi mật khẩu'}</h3>
      <form onSubmit={submit} className="mt-4 space-y-3 max-w-sm">
        <FormField label={locale === 'en' ? 'Current password' : 'Mật khẩu hiện tại'} required>
          <Input type="password" required autoComplete="current-password" value={cur} onChange={(e) => setCur(e.target.value)} />
        </FormField>
        <FormField label={locale === 'en' ? 'New password' : 'Mật khẩu mới'} required hint={locale === 'en' ? 'At least 8 characters.' : 'Tối thiểu 8 ký tự.'}>
          <Input type="password" required autoComplete="new-password" minLength={8} value={next1} onChange={(e) => setNext1(e.target.value)} />
        </FormField>
        <FormField label={locale === 'en' ? 'Confirm new password' : 'Xác nhận mật khẩu mới'} required>
          <Input type="password" required autoComplete="new-password" minLength={8} value={next2} onChange={(e) => setNext2(e.target.value)} />
        </FormField>
        {err && <ErrorState message={err} />}
        {ok && <SuccessMessage message={locale === 'en' ? 'Password updated.' : 'Đã đổi mật khẩu.'} />}
        <Button type="submit" disabled={busy}>{busy ? '…' : (locale === 'en' ? 'Update' : 'Cập nhật')}</Button>
      </form>
    </Card>
  );
}
