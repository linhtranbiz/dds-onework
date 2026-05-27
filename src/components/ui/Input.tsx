import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'h-10 w-full rounded-lg border border-navy-100 bg-white px-3 text-sm text-ink placeholder:text-ink-muted',
        'focusable focus:border-petroleum',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';
