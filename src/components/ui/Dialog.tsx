'use client';
import * as React from 'react';
import { cn } from '@/lib/utils/cn';
import { X } from 'lucide-react';

export function Dialog({
  open, onClose, title, description, children, footer, size = 'md',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;

  const widths = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl' };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className={cn('relative w-full bg-white rounded-sm shadow-elevated ring-1 ring-navy-100 animate-slide-up overflow-hidden', widths[size])}>
        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-3 border-b border-navy-100">
          <div>
            <h2 className="text-lg font-semibold text-navy tracking-tight">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-ink-muted">{description}</p>}
          </div>
          <button onClick={onClose} className="h-8 w-8 -mt-1 -mr-1 inline-flex items-center justify-center rounded-md text-ink-muted hover:bg-navy-50 focusable" aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="px-6 py-5 max-h-[70vh] overflow-y-auto">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-navy-100 bg-surface flex items-center justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
