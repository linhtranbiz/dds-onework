'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/States';
import { Link } from '@/i18n/navigation';
import { Search, Phone, Mail, Building2, Users2, ExternalLink } from 'lucide-react';

type Department = {
  id: string;
  nameVi: string;
  nameEn: string;
};

type Employee = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  position: string | null;
  role: string;
  employeeId: string | null;
  department: Department | null;
  profile: {
    workLocation: string | null;
    avatarUrl: string | null;
  } | null;
};

const ROLE_LABEL: Record<string, { vi: string; en: string; tone: 'neutral' | 'success' | 'warning' | 'info' | 'gold' }> = {
  SUPER_ADMIN:  { vi: 'Quản trị', en: 'Super Admin', tone: 'danger' as any },
  IT_ADMIN:     { vi: 'IT Admin', en: 'IT Admin', tone: 'info' },
  DIRECTOR:     { vi: 'Giám đốc', en: 'Director', tone: 'gold' },
  MANAGER:      { vi: 'Quản lý', en: 'Manager', tone: 'warning' },
  DEPT_STAFF:   { vi: 'Nhân viên', en: 'Staff', tone: 'neutral' },
  EMPLOYEE:     { vi: 'Nhân viên', en: 'Employee', tone: 'neutral' },
  PUBLIC:       { vi: 'Khách', en: 'Guest', tone: 'neutral' },
};

function getInitials(name: string) {
  return name
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

const AVATAR_COLORS = [
  'bg-navy text-white',
  'bg-petroleum text-white',
  'bg-amber-600 text-white',
  'bg-green-700 text-white',
  'bg-indigo-700 text-white',
  'bg-rose-700 text-white',
  'bg-teal-700 text-white',
];

function avatarColor(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) & 0xffffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function EmployeeCard({ emp, locale }: { emp: Employee; locale: 'vi' | 'en' }) {
  const initials = getInitials(emp.fullName);
  const deptName = emp.department
    ? locale === 'en' ? emp.department.nameEn : emp.department.nameVi
    : locale === 'en' ? 'No department' : 'Chưa có phòng ban';
  const roleInfo = ROLE_LABEL[emp.role] ?? ROLE_LABEL.EMPLOYEE;

  return (
    <div className="card card-hover group flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <div
          className={`h-12 w-12 shrink-0 rounded-2xl inline-flex items-center justify-center text-base font-bold select-none ${avatarColor(emp.id)}`}
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-navy truncate leading-tight">{emp.fullName}</p>
          {emp.position && (
            <p className="text-xs text-ink-muted truncate mt-0.5">{emp.position}</p>
          )}
          <div className="mt-1 flex flex-wrap gap-1">
            <Badge tone={roleInfo.tone as any}>{locale === 'en' ? roleInfo.en : roleInfo.vi}</Badge>
          </div>
        </div>
      </div>

      <div className="space-y-1.5 text-xs text-ink-muted">
        <div className="flex items-center gap-2">
          <Building2 size={12} className="shrink-0 text-petroleum" />
          <span className="truncate">{deptName}</span>
        </div>
        <a
          href={`mailto:${emp.email}`}
          className="flex items-center gap-2 hover:text-navy transition truncate"
          onClick={(e) => e.stopPropagation()}
        >
          <Mail size={12} className="shrink-0 text-petroleum" />
          <span className="truncate">{emp.email}</span>
        </a>
        {emp.phone && (
          <a
            href={`tel:${emp.phone}`}
            className="flex items-center gap-2 hover:text-navy transition"
            onClick={(e) => e.stopPropagation()}
          >
            <Phone size={12} className="shrink-0 text-petroleum" />
            <span>{emp.phone}</span>
          </a>
        )}
        {emp.profile?.workLocation && (
          <div className="flex items-center gap-2">
            <ExternalLink size={12} className="shrink-0 text-petroleum" />
            <span className="truncate">{emp.profile.workLocation}</span>
          </div>
        )}
      </div>

      {emp.employeeId && (
        <p className="eyebrow">ID: {emp.employeeId}</p>
      )}
    </div>
  );
}

export function DirectoryClient({
  employees,
  departments,
  locale,
  labels,
}: {
  employees: Employee[];
  departments: Department[];
  locale: 'vi' | 'en';
  labels: {
    searchPlaceholder: string;
    allDepts: string;
    noResults: string;
    noResultsDesc: string;
    total: string;
  };
}) {
  const [query, setQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return employees.filter((e) => {
      const matchDept = deptFilter === 'ALL' || e.department?.id === deptFilter;
      if (!matchDept) return false;
      if (!q) return true;
      return (
        e.fullName.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        (e.position?.toLowerCase().includes(q) ?? false) ||
        (e.employeeId?.toLowerCase().includes(q) ?? false) ||
        (e.department?.nameVi.toLowerCase().includes(q) ?? false) ||
        (e.department?.nameEn.toLowerCase().includes(q) ?? false)
      );
    });
  }, [employees, query, deptFilter]);

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" />
          <Input
            type="search"
            placeholder={labels.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="h-10 rounded-lg border border-navy-100 bg-white px-3 text-sm text-ink focusable focus:border-petroleum sm:w-56"
        >
          <option value="ALL">{labels.allDepts}</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {locale === 'en' ? d.nameEn : d.nameVi}
            </option>
          ))}
        </select>
      </div>

      {/* Count */}
      <p className="eyebrow">
        {filtered.length} {labels.total}
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState icon={Users2} title={labels.noResults} description={labels.noResultsDesc} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((emp) => (
            <EmployeeCard key={emp.id} emp={emp} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
