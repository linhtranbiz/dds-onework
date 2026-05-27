'use client';
import { useState } from 'react';
import { useRouter } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { FormField } from '@/components/ui/FormField';

export function LoginForm() {
  const t = useTranslations('login');
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await fetch('/api/auth/sign-in', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, password, remember }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setError(j.code === 'LOCKED' ? t('locked') : t('failed'));
        return;
      }
      const redirect = params.get('redirect') || '/dashboard';
      router.replace(redirect.startsWith('/vi') || redirect.startsWith('/en') ? redirect.replace(/^\/(vi|en)/, '') as any : redirect as any);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <FormField label={t('emailLabel')} htmlFor="email" required>
        <Input id="email" name="email" type="email" autoComplete="username"
          value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
      </FormField>
      <FormField label={t('passwordLabel')} htmlFor="password" required>
        <Input id="password" name="password" type="password" autoComplete="current-password"
          value={password} onChange={(e) => setPassword(e.target.value)} required />
      </FormField>
      <label className="flex items-center gap-2 text-sm text-ink">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded border-navy-100" />
        {t('remember')}
      </label>
      {error && <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
      <Button type="submit" size="lg" disabled={loading} className="w-full">
        {loading ? '…' : t('submit')}
      </Button>
    </form>
  );
}
