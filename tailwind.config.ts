import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // DDS Petro brand — derived from official logo (blue · green · red on white)
        navy: {
          DEFAULT: '#0B1F33',
          50:  '#EEF2F7',
          100: '#D6DEEA',
          200: '#A8B6CB',
          300: '#7A8DAC',
          400: '#4C658D',
          500: '#0B1F33',
          600: '#091A2B',
          700: '#071623',
          800: '#05121C',
          900: '#030B12',
        },
        petroleum: { DEFAULT: '#123C69', 500: '#123C69', 600: '#0F345A', 700: '#0E2F52' },
        // DDS brand blue (the main "D" in the logo)
        ddsBlue: { DEFAULT: '#1E3A8A', 500: '#1E3A8A', 600: '#1D389F' },
        // DDS brand green (middle "D")
        ddsGreen: { DEFAULT: '#16A34A', 500: '#16A34A', 600: '#15803D', 700: '#166534' },
        // DDS brand red (the "S")
        ddsRed: { DEFAULT: '#DC2626', 500: '#DC2626', 600: '#B91C1C' },
        energy: { DEFAULT: '#F59E0B', 500: '#F59E0B', 600: '#D97706' },
        gold: { DEFAULT: '#C8A951', 500: '#C8A951' },
        surface: { DEFAULT: '#F7F9FC', card: '#FFFFFF', muted: '#F1F4F9' },
        ink: { DEFAULT: '#111827', muted: '#6B7280', faint: '#9CA3AF' },
        success: '#16A34A',
        danger: '#DC2626',
        warning: '#F59E0B',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'Manrope', 'Noto Sans', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        nums: ['var(--font-inter)', 'IBM Plex Sans', 'Inter', 'sans-serif'],
      },
      letterSpacing: { tightest: '-0.04em', supertight: '-0.035em' },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 6vw, 5.25rem)', { lineHeight: '0.98', letterSpacing: '-0.035em', fontWeight: '700' }],
        'display-lg': ['clamp(2rem, 4.5vw, 3.75rem)', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-md': ['clamp(1.75rem, 3.5vw, 2.5rem)',  { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '700' }],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,31,51,0.04), 0 1px 3px rgba(11,31,51,0.06)',
        elevated: '0 4px 10px rgba(11,31,51,0.05), 0 12px 32px rgba(11,31,51,0.10)',
        glow: '0 0 0 1px rgba(245,158,11,0.18), 0 8px 24px rgba(245,158,11,0.18)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.07)',
      },
      borderRadius: { xl: '0.875rem', '2xl': '1.125rem' },
      backgroundImage: {
        'hero-grid': "linear-gradient(rgba(255,255,255,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.06) 1px,transparent 1px)",
        'dds-gradient': 'linear-gradient(135deg,#0B1F33 0%,#123C69 50%,#0B1F33 100%)',
        'dds-radial':   'radial-gradient(60% 80% at 20% 20%,rgba(245,158,11,0.18) 0%,transparent 60%),radial-gradient(50% 70% at 80% 70%,rgba(200,169,81,0.18) 0%,transparent 55%)',
      },
      backgroundSize: { 'hero-grid': '32px 32px' },
      animation: {
        'fade-in': 'fadeIn .4s ease-out both',
        'slide-up': 'slideUp .5s cubic-bezier(.2,.7,.2,1) both',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
export default config;
