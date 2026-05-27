'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

export type Slide = {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  caption: string;
};

export function HeroSlider({
  slides, interval = 6000, className, children,
}: {
  slides: Slide[];
  interval?: number;
  className?: string;
  /** CTAs / footer block rendered below the current slide title */
  children?: React.ReactNode;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    timer.current = setInterval(() => setIdx((i) => (i + 1) % slides.length), interval);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [paused, interval, slides.length]);

  const current = slides[idx];

  return (
    <div
      className={cn('relative isolate overflow-hidden', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Backdrop layer — all slides stacked with crossfade */}
      <div className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={cn(
              'absolute inset-0 transition-opacity duration-[1200ms] ease-out',
              i === idx ? 'opacity-100' : 'opacity-0',
            )}
            aria-hidden={i !== idx}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
        {/* Cinematic darken */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/85 via-navy-900/55 to-navy-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/30 to-navy-900/10" />
        <div className="absolute inset-0 bg-dot-grid opacity-15" />
      </div>

      {/* Content layer */}
      <div className="container-app relative pt-24 lg:pt-32 pb-24 lg:pb-32 min-h-[640px] lg:min-h-[760px] flex flex-col justify-end">
        <div className="max-w-3xl">
          {/* Slide-specific text with key for crossfade */}
          <div key={current.src + '-txt'} className="animate-slide-up">
            <p className="eyebrow-accent !text-white before:bg-ddsRed">{current.eyebrow}</p>
            <h1 className="mt-5 text-display-xl font-display text-white drop-shadow-lg">{current.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 drop-shadow">
              {current.caption}
            </p>
          </div>
          {/* Persistent CTAs */}
          {children}
        </div>

        {/* Dots + counter */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Slide ${i + 1}`}
                className={cn(
                  'h-1.5 rounded-full transition-all focusable',
                  i === idx ? 'w-10 bg-ddsRed' : 'w-3 bg-white/40 hover:bg-white/70',
                )}
              />
            ))}
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-white/70 tabular-nums">
            {String(idx + 1).padStart(2, '0')} <span className="text-white/30">/</span> {String(slides.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Bottom progress bar */}
      <div className="absolute z-10 bottom-0 left-0 right-0 h-0.5 bg-white/10">
        <div
          key={idx + (paused ? '-p' : '-r')}
          className={cn('h-full bg-ddsRed', paused ? '' : 'animate-[progress_var(--d)_linear_forwards]')}
          style={{ '--d': `${interval}ms` } as React.CSSProperties}
        />
      </div>

      <style jsx>{`
        @keyframes progress { from { width: 0% } to { width: 100% } }
      `}</style>
    </div>
  );
}
