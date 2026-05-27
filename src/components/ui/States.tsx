import { cn } from '@/lib/utils/cn';
import type { LucideIcon } from 'lucide-react';
import { Inbox, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export function EmptyState({ title, description, action, icon: Icon = Inbox, className }: { title: string; description?: string; action?: React.ReactNode; icon?: LucideIcon; className?: string }) {
  return (
    <div className={cn('card text-center py-10', className)}>
      <div className="mx-auto h-12 w-12 rounded-2xl bg-navy-50 text-navy inline-flex items-center justify-center">
        <Icon size={20} />
      </div>
      <h3 className="mt-3 text-base font-semibold text-navy">{title}</h3>
      {description && <p className="muted mt-1 max-w-md mx-auto">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="card flex items-center justify-center py-8 muted">
      <Loader2 className="h-4 w-4 mr-2 animate-spin text-petroleum" />
      {label}
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="card border-red-200 bg-red-50/70 text-red-700 text-sm flex items-start gap-2">
      <AlertCircle size={16} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function SuccessMessage({ message }: { message: string }) {
  return (
    <div className="card border-green-200 bg-green-50/70 text-green-700 text-sm flex items-start gap-2">
      <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

type StatTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
const STAT_TONES: Record<StatTone, { ring: string; iconBg: string; iconText: string; valueText: string }> = {
  neutral: { ring: 'ring-navy-100',   iconBg: 'bg-navy-50',    iconText: 'text-navy',       valueText: 'text-navy' },
  success: { ring: 'ring-green-200',  iconBg: 'bg-green-50',   iconText: 'text-green-700',  valueText: 'text-green-700' },
  warning: { ring: 'ring-amber-200',  iconBg: 'bg-amber-50',   iconText: 'text-amber-700',  valueText: 'text-amber-700' },
  danger:  { ring: 'ring-red-200',    iconBg: 'bg-red-50',     iconText: 'text-red-700',    valueText: 'text-red-700' },
  info:    { ring: 'ring-blue-200',   iconBg: 'bg-blue-50',    iconText: 'text-blue-700',   valueText: 'text-blue-700' },
};

export function StatCard({ label, value, hint, tone = 'neutral', icon: Icon }: { label: string; value: string | number; hint?: string; tone?: StatTone; icon?: LucideIcon }) {
  const c = STAT_TONES[tone];
  return (
    <div className={cn('card relative overflow-hidden')}>
      {Icon && (
        <div className={cn('absolute right-4 top-4 h-9 w-9 rounded-xl inline-flex items-center justify-center', c.iconBg, c.iconText)}>
          <Icon size={16} />
        </div>
      )}
      <p className="eyebrow">{label}</p>
      <p className={cn('mt-1.5 text-3xl font-bold tabular-nums tracking-tight', c.valueText)}>{value}</p>
      {hint && <p className="muted text-xs mt-1">{hint}</p>}
    </div>
  );
}
