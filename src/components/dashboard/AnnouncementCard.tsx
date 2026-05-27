import { Badge } from '@/components/ui/Badge';
import { Link } from '@/i18n/navigation';
import { Pin, Megaphone } from 'lucide-react';

const CATEGORY_TONE: Record<string, 'info' | 'success' | 'warning' | 'danger' | 'gold' | 'neutral'> = {
  GENERAL: 'info', HR: 'info', FINANCE: 'success', IT: 'neutral', SAFETY: 'warning', EXECUTIVE: 'gold',
};

export function AnnouncementCard({
  id, titleVi, titleEn, summaryVi, summaryEn, category, pinned, publishedAt, locale = 'vi',
}: {
  id: string;
  titleVi: string; titleEn: string;
  summaryVi?: string | null; summaryEn?: string | null;
  category: string; pinned?: boolean;
  publishedAt?: Date | string | null;
  locale?: 'vi' | 'en';
}) {
  const title = locale === 'en' ? titleEn : titleVi;
  const summary = locale === 'en' ? summaryEn : summaryVi;
  const date = publishedAt ? new Date(publishedAt).toLocaleDateString(locale === 'en' ? 'en-US' : 'vi-VN', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
  const tone = CATEGORY_TONE[category] ?? 'info';

  return (
    <Link href={`/announcements/${id}`} className="card card-hover block group">
      <div className="flex items-center gap-2 mb-2.5">
        <Badge tone={tone} className="gap-1"><Megaphone size={11} />{category}</Badge>
        {pinned && <Badge tone="gold" className="gap-1"><Pin size={11} />{locale === 'en' ? 'Pinned' : 'Ghim'}</Badge>}
        {date && <span className="ml-auto text-[11px] text-ink-faint">{date}</span>}
      </div>
      <h3 className="font-semibold text-navy leading-snug group-hover:text-petroleum transition-colors">{title}</h3>
      {summary && <p className="muted mt-1 text-sm line-clamp-2 leading-relaxed">{summary}</p>}
    </Link>
  );
}
