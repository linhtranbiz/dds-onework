import { Button, type ButtonProps } from '@/components/ui/Button';
import { useTranslations } from 'next-intl';

export function OdooAccessButton({ moduleUrl, label, size = 'md', variant = 'gold' }: { moduleUrl?: string; label?: string; size?: ButtonProps['size']; variant?: ButtonProps['variant'] }) {
  const t = useTranslations('erp');
  const href = moduleUrl || process.env.NEXT_PUBLIC_ODOO_WEB_URL || 'https://odoo19.ddspetro.com/odoo';
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <Button size={size} variant={variant}>{label ?? t('openMain')}</Button>
    </a>
  );
}
