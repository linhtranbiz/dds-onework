import Image from 'next/image';
import { Link } from '@/i18n/navigation';

export function Logo({ size = 'md', monoLight = false, showWordmark = true }: { size?: 'sm' | 'md' | 'lg'; monoLight?: boolean; showWordmark?: boolean }) {
  const dim = { sm: 28, md: 38, lg: 52 }[size];
  const txtCls = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' }[size];
  const subCls = { sm: 'text-[9px]', md: 'text-[10px]', lg: 'text-xs' }[size];
  const primary = monoLight ? 'text-white' : 'text-navy';
  const sub = monoLight ? 'text-white/70' : 'text-ink-muted';

  return (
    <Link href="/" className="group inline-flex items-center gap-3 focusable rounded-lg -mx-1 px-1 py-0.5">
      <Image
        src="/dds-logo.png"
        alt="DDS Petro"
        width={dim}
        height={dim}
        priority
        className="shrink-0 transition-transform group-hover:scale-[1.03]"
      />
      {showWordmark && (
        <span className="leading-tight">
          <span className={`${txtCls} font-bold tracking-tight ${primary} block`}>
            DDS<span className="text-energy">·</span>OneWork
          </span>
          <span className={`${subCls} uppercase tracking-[0.18em] ${sub} block -mt-0.5`}>ERP Front System</span>
        </span>
      )}
    </Link>
  );
}
