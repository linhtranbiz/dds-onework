'use client';
import { Link, usePathname } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils/cn';
import {
  LayoutDashboard, Briefcase, Wrench, Megaphone, Users2, FileText, GraduationCap,
  CheckSquare, LifeBuoy, Bell, Sparkles, User2, Building2, ShieldCheck,
  KeyRound, ScrollText, Cog, FolderTree, Network, type LucideIcon,
} from 'lucide-react';

type Item = { href: string; key: string; icon: LucideIcon };

const EMPLOYEE_NAV: Item[] = [
  { href: '/dashboard',     key: 'dashboard',     icon: LayoutDashboard },
  { href: '/directory',     key: 'directory',     icon: Users2 },
  { href: '/org-chart',     key: 'orgChart',      icon: Network },
  { href: '/erp',           key: 'erp',           icon: Briefcase },
  { href: '/tools',         key: 'tools',         icon: Wrench },
  { href: '/announcements', key: 'announcements', icon: Megaphone },
  { href: '/hr',            key: 'hr',            icon: Building2 },
  { href: '/documents',     key: 'documents',     icon: FileText },
  { href: '/training',      key: 'training',      icon: GraduationCap },
  { href: '/approvals',     key: 'approvals',     icon: CheckSquare },
  { href: '/helpdesk',      key: 'helpdesk',      icon: LifeBuoy },
  { href: '/notifications', key: 'notifications', icon: Bell },
  { href: '/culture',       key: 'culture',       icon: Sparkles },
  { href: '/profile',       key: 'profile',       icon: User2 },
];

const ADMIN_NAV: Item[] = [
  { href: '/admin',                 key: 'dashboard',      icon: LayoutDashboard },
  { href: '/admin/users',           key: 'users',          icon: Users2 },
  { href: '/admin/roles',           key: 'roles',          icon: ShieldCheck },
  { href: '/admin/access-requests', key: 'accessRequests', icon: KeyRound },
  { href: '/admin/helpdesk',        key: 'helpdesk',       icon: LifeBuoy },
  { href: '/admin/announcements',   key: 'announcements',  icon: Megaphone },
  { href: '/admin/content',         key: 'modules',        icon: FolderTree },
  { href: '/admin/audit',           key: 'audit',          icon: ScrollText },
  { href: '/admin/settings',        key: 'settings',       icon: Cog },
];

export function Sidebar({ variant }: { variant: 'employee' | 'admin' }) {
  const pathname = usePathname();
  const tNav = useTranslations('nav');
  const tAdmin = useTranslations('admin');
  const items = variant === 'admin' ? ADMIN_NAV : EMPLOYEE_NAV;
  const tr = (k: string) => {
    try { return variant === 'admin' ? tAdmin(k) : tNav(k); } catch { return tNav(k); }
  };

  return (
    <aside className="hidden md:block w-64 shrink-0 border-r border-navy-100/60 bg-white">
      <div className="sticky top-16 py-4">
        <p className="px-5 mb-2 eyebrow">{variant === 'admin' ? 'Admin' : 'Workspace'}</p>
        <nav className="px-3 space-y-0.5 text-sm">
          {items.map((it) => {
            const active = pathname === it.href || pathname.startsWith(it.href + '/');
            const Icon = it.icon;
            return (
              <Link
                key={it.href}
                href={it.href}
                className={cn(
                  'group relative flex items-center gap-2.5 rounded-xl px-3 py-2 transition-all focusable',
                  active
                    ? 'bg-navy text-white shadow-card'
                    : 'text-ink hover:bg-navy-50/70 hover:text-navy',
                )}
              >
                {active && <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-energy" />}
                <Icon size={16} className={active ? 'text-white' : 'text-ink-muted group-hover:text-navy'} />
                <span className="truncate">{tr(it.key)}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
