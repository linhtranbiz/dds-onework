import * as React from 'react';
import { cn } from '@/lib/utils/cn';

type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'gold';

const tones: Record<Tone, string> = {
  neutral: 'bg-navy-50 text-navy-700',
  success: 'bg-green-50 text-green-700',
  warning: 'bg-amber-50 text-amber-700',
  danger: 'bg-red-50 text-red-700',
  info: 'bg-blue-50 text-blue-700',
  gold: 'bg-amber-50 text-amber-800 ring-1 ring-energy/30',
};

export function Badge({ tone = 'neutral', className, ...p }: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', tones[tone], className)} {...p} />;
}
