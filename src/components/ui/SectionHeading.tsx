import { cn } from '@/lib/utils/cn';

export function SectionHeading({
  eyebrow, title, subtitle, align = 'left', tone = 'dark', className, action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-4', className)}>
      <div className={align === 'center' ? 'mx-auto text-center' : ''}>
        {eyebrow && (
          <p className={cn('eyebrow-accent', tone === 'light' && '!text-white before:bg-energy')}>
            {eyebrow}
          </p>
        )}
        <h2 className={cn(
          'mt-3 text-display-md font-display tracking-supertight',
          tone === 'light' ? 'text-white' : 'text-navy',
        )}>{title}</h2>
        {subtitle && (
          <p className={cn(
            'mt-3 max-w-2xl text-base leading-relaxed',
            tone === 'light' ? 'text-white/75' : 'text-ink-muted',
          )}>{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function DdsWave({ className = '', tone = 'navy' }: { className?: string; tone?: 'navy' | 'white' | 'light' }) {
  const fill =
    tone === 'navy' ? '#0B1F33' :
    tone === 'white' ? '#FFFFFF' : '#F4F6FB';
  return (
    <svg
      className={className}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path fill={fill} d="M0,32 C240,80 480,0 720,32 C960,64 1200,16 1440,40 L1440,80 L0,80 Z" />
    </svg>
  );
}
