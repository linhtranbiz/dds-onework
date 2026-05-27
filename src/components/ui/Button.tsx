import * as React from 'react';
import { cn } from '@/lib/utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'gold' | 'outline-light' | 'outline-dark' | 'red';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary:        'bg-navy text-white hover:bg-petroleum',
  secondary:      'bg-white text-navy border border-navy-100 hover:bg-navy-50',
  ghost:          'bg-transparent text-navy hover:bg-navy-50',
  danger:         'bg-danger text-white hover:bg-red-700',
  gold:           'bg-energy text-white hover:bg-energy-600',
  red:            'bg-ddsRed text-white hover:bg-ddsRed-600',
  'outline-light':'bg-transparent text-white ring-1 ring-white/30 hover:bg-white/10',
  'outline-dark': 'bg-transparent text-navy ring-1 ring-navy hover:bg-navy hover:text-white',
};
const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-[15px]',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** Use 'sharp' for editorial/corporate feel, 'rounded' for default */
  shape?: 'rounded' | 'sharp';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', shape = 'rounded', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition focusable',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        shape === 'sharp' ? 'rounded-sm' : 'rounded-lg',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = 'Button';
