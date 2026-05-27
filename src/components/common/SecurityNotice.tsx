import { useTranslations } from 'next-intl';

export function SecurityNotice({ compact = false }: { compact?: boolean }) {
  const t = useTranslations('security');
  if (compact) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
        {t('intro')}
      </div>
    );
  }
  return (
    <div className="card border-amber-200 bg-amber-50">
      <h3 className="section-title text-amber-900">{t('title')}</h3>
      <p className="muted mt-1 text-amber-900/80">{t('intro')}</p>
      <ul className="mt-3 list-disc pl-5 text-sm text-amber-900 space-y-1">
        <li>{t('rule1')}</li>
        <li>{t('rule2')}</li>
        <li>{t('rule3')}</li>
        <li>{t('rule4')}</li>
        <li>{t('rule5')}</li>
      </ul>
    </div>
  );
}
