'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { FormField } from '@/components/ui/FormField';
import { SuccessMessage } from '@/components/ui/States';

export function ForgotForm({ emailLabel, submitLabel, successMessage }: { emailLabel: string; submitLabel: string; successMessage: string }) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/auth/forgot-password', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    setLoading(false); setDone(true);
  }

  if (done) return <SuccessMessage message={successMessage} />;
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <FormField label={emailLabel} htmlFor="email" required>
        <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </FormField>
      <Button type="submit" disabled={loading} className="w-full">{submitLabel}</Button>
    </form>
  );
}
