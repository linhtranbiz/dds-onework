import { Badge } from '@/components/ui/Badge';
import { ExternalLink, Lock,
  Calculator, ShoppingCart, ShoppingBag, Boxes, Users2, FileText, ClipboardList, CheckSquare,
  Target, Truck, LifeBuoy, BarChart3, type LucideIcon } from 'lucide-react';

const MODULE_ICON: Record<string, LucideIcon> = {
  accounting: Calculator,
  sales:      ShoppingCart,
  purchase:   ShoppingBag,
  inventory:  Boxes,
  hr:         Users2,
  documents:  FileText,
  project:    ClipboardList,
  approvals:  CheckSquare,
  crm:        Target,
  fleet:      Truck,
  helpdesk:   LifeBuoy,
  reporting:  BarChart3,
};

export function ModuleCard({
  code, nameVi, nameEn, descVi, descEn, locale = 'vi', odooUrl, requiredRole, hasAccess = true,
  departmentTagsVi, departmentTagsEn,
}: {
  code?: string;
  nameVi: string; nameEn: string;
  descVi?: string | null; descEn?: string | null;
  locale?: 'vi' | 'en';
  odooUrl: string;
  requiredRole?: string;
  hasAccess?: boolean;
  departmentTagsVi?: string[]; departmentTagsEn?: string[];
}) {
  const name = locale === 'en' ? nameEn : nameVi;
  const desc = locale === 'en' ? descEn : descVi;
  const tags = (locale === 'en' ? departmentTagsEn : departmentTagsVi) || [];
  const Icon = (code && MODULE_ICON[code]) || FileText;

  return (
    <article className="card card-hover flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="h-11 w-11 rounded-xl bg-navy text-white inline-flex items-center justify-center shadow-card">
          <Icon size={18} />
        </div>
        {requiredRole && <Badge tone={hasAccess ? 'neutral' : 'warning'}>{requiredRole}</Badge>}
      </div>
      <h3 className="mt-3 text-base font-semibold text-navy leading-snug">{name}</h3>
      <p className="text-[11px] uppercase tracking-wider text-ink-faint">{locale === 'en' ? nameVi : nameEn}</p>
      {desc && <p className="mt-2.5 text-sm text-ink/80 leading-relaxed line-clamp-3">{desc}</p>}
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {tags.slice(0, 3).map((t) => <Badge key={t} tone="info">{t}</Badge>)}
          {tags.length > 3 && <Badge tone="neutral">+{tags.length - 3}</Badge>}
        </div>
      )}
      <div className="flex-1" />
      <div className="mt-4 pt-3 border-t border-navy-100/70">
        {hasAccess ? (
          <a href={odooUrl} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-1.5 text-sm font-semibold text-energy hover:text-energy-600 focusable rounded">
            {locale === 'en' ? 'Open in Odoo' : 'Mở trong Odoo'} <ExternalLink size={13} />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
            <Lock size={13} /> {locale === 'en' ? 'No access' : 'Không có quyền'}
          </span>
        )}
      </div>
    </article>
  );
}
