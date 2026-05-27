'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils/cn';
import { ChevronDown, ChevronRight, Building2, Users2, MapPin } from 'lucide-react';

export type OrgEmployee = {
  id: string;
  fullName: string;
  position: string | null;
  role: string;
  employeeId: string | null;
  email: string;
  departmentId: string | null;
  reportsToId: string | null;
  department: { id: string; nameVi: string; nameEn: string } | null;
  profile: { workLocation: string | null } | null;
};

export type OrgDepartment = {
  id: string;
  nameVi: string;
  nameEn: string;
  code: string;
};

// ── Avatar helpers ─────────────────────────────────────────────────────────────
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

const ROLE_LABEL: Record<string, { vi: string; en: string; tone: string }> = {
  SUPER_ADMIN: { vi: 'Quản trị', en: 'Admin', tone: 'danger' },
  IT_ADMIN:    { vi: 'IT Admin', en: 'IT Admin', tone: 'info' },
  DIRECTOR:    { vi: 'Giám đốc', en: 'Director', tone: 'gold' },
  MANAGER:     { vi: 'Quản lý', en: 'Manager', tone: 'warning' },
  DEPT_STAFF:  { vi: 'Nhân viên', en: 'Staff', tone: 'neutral' },
  EMPLOYEE:    { vi: 'Nhân viên', en: 'Employee', tone: 'neutral' },
};

// ── Tree node card ─────────────────────────────────────────────────────────────
function PersonCard({
  emp,
  locale,
  depth,
  hasChildren,
  expanded,
  onToggle,
}: {
  emp: OrgEmployee;
  locale: 'vi' | 'en';
  depth: number;
  hasChildren: boolean;
  expanded: boolean;
  onToggle: () => void;
}) {
  const initials = getInitials(emp.fullName);
  const roleInfo = ROLE_LABEL[emp.role] ?? ROLE_LABEL.EMPLOYEE;
  const deptName = emp.department
    ? locale === 'en' ? emp.department.nameEn : emp.department.nameVi
    : null;

  const isLeader = depth === 0;

  return (
    <div
      className={cn(
        'inline-flex flex-col items-center cursor-default select-none',
        isLeader && 'min-w-[200px]',
      )}
    >
      <div
        className={cn(
          'card relative text-center w-48 transition-all duration-150',
          isLeader && 'ring-2 ring-petroleum/30 shadow-elevated',
          hasChildren && 'cursor-pointer hover:ring-2 hover:ring-petroleum/40 hover:shadow-elevated',
        )}
        onClick={hasChildren ? onToggle : undefined}
      >
        {/* Avatar */}
        <div
          className={cn(
            'h-12 w-12 rounded-2xl mx-auto inline-flex items-center justify-center font-bold text-base',
            avatarColor(emp.id),
          )}
        >
          {initials}
        </div>

        {/* Info */}
        <p className="mt-2 font-semibold text-navy text-sm leading-tight">{emp.fullName}</p>
        {emp.position && (
          <p className="mt-0.5 text-[11px] text-ink-muted leading-snug line-clamp-2">{emp.position}</p>
        )}
        {deptName && (
          <p className="mt-1 text-[10px] text-petroleum font-medium truncate">{deptName}</p>
        )}

        <div className="mt-2 flex justify-center flex-wrap gap-1">
          <Badge tone={roleInfo.tone as any} className="text-[10px] py-0">
            {locale === 'en' ? roleInfo.en : roleInfo.vi}
          </Badge>
        </div>

        {/* Expand indicator */}
        {hasChildren && (
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-white border border-navy-100 shadow-card inline-flex items-center justify-center text-petroleum">
            {expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Recursive tree node ────────────────────────────────────────────────────────
function TreeNode({
  emp,
  allEmployees,
  locale,
  depth,
}: {
  emp: OrgEmployee;
  allEmployees: OrgEmployee[];
  locale: 'vi' | 'en';
  depth: number;
}) {
  const children = allEmployees.filter((e) => e.reportsToId === emp.id);
  const [expanded, setExpanded] = useState(depth < 2);

  return (
    <div className="flex flex-col items-center">
      <PersonCard
        emp={emp}
        locale={locale}
        depth={depth}
        hasChildren={children.length > 0}
        expanded={expanded}
        onToggle={() => setExpanded((x) => !x)}
      />

      {children.length > 0 && expanded && (
        <div className="mt-8 flex flex-wrap justify-center gap-6 relative">
          {/* Vertical connector from parent */}
          <div className="absolute -top-4 left-1/2 -translate-x-px w-px h-4 bg-navy-100" />
          {/* Horizontal connector bar */}
          {children.length > 1 && (
            <div
              className="absolute top-0 h-px bg-navy-100"
              style={{
                left: '50%',
                right: 0,
                width: '100%',
                transform: 'translateX(-50%)',
              }}
            />
          )}
          {children.map((child) => (
            <div key={child.id} className="flex flex-col items-center relative">
              {/* Vertical drop to child */}
              <div className="absolute -top-4 left-1/2 -translate-x-px w-px h-4 bg-navy-100" />
              <TreeNode emp={child} allEmployees={allEmployees} locale={locale} depth={depth + 1} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Department bucket (fallback view) ─────────────────────────────────────────
const DEPT_COLORS: Record<string, string> = {
  FINANCE:             'bg-green-50 border-green-200 text-green-800',
  IMPORT_TRADING:      'bg-blue-50 border-blue-200 text-blue-800',
  SALES:               'bg-amber-50 border-amber-200 text-amber-800',
  WAREHOUSE_LOGISTICS: 'bg-purple-50 border-purple-200 text-purple-800',
  HR_ADMIN:            'bg-pink-50 border-pink-200 text-pink-800',
  IT:                  'bg-indigo-50 border-indigo-200 text-indigo-800',
  MANAGEMENT:          'bg-navy-50 border-navy-200 text-navy-800',
  BOARD:               'bg-rose-50 border-rose-200 text-rose-800',
};

function DepartmentView({
  employees,
  departments,
  locale,
}: {
  employees: OrgEmployee[];
  departments: OrgDepartment[];
  locale: 'vi' | 'en';
}) {
  return (
    <div className="space-y-8">
      {departments.map((dept) => {
        const members = employees.filter((e) => e.departmentId === dept.id);
        if (members.length === 0) return null;
        const colorCls = DEPT_COLORS[dept.code] ?? 'bg-navy-50 border-navy-200 text-navy-800';
        const deptName = locale === 'en' ? dept.nameEn : dept.nameVi;

        return (
          <div key={dept.id}>
            <div className={cn('inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold mb-4', colorCls)}>
              <Building2 size={13} />
              {deptName}
              <span className="ml-1 opacity-70">· {members.length}</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {members.map((emp) => {
                const roleInfo = ROLE_LABEL[emp.role] ?? ROLE_LABEL.EMPLOYEE;
                const initials = getInitials(emp.fullName);
                return (
                  <div key={emp.id} className="card flex items-start gap-3">
                    <div className={cn('h-10 w-10 shrink-0 rounded-xl inline-flex items-center justify-center font-bold text-sm', avatarColor(emp.id))}>
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-navy text-sm truncate">{emp.fullName}</p>
                      {emp.position && <p className="text-[11px] text-ink-muted truncate">{emp.position}</p>}
                      <div className="mt-1 flex flex-wrap gap-1">
                        <Badge tone={roleInfo.tone as any} className="text-[10px] py-0">
                          {locale === 'en' ? roleInfo.en : roleInfo.vi}
                        </Badge>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Main exported component ────────────────────────────────────────────────────
export function OrgChartClient({
  employees,
  departments,
  locale,
}: {
  employees: OrgEmployee[];
  departments: OrgDepartment[];
  locale: 'vi' | 'en';
}) {
  const [view, setView] = useState<'tree' | 'dept'>('tree');

  // Roots = employees with no manager, or whose manager is not in the active list
  const activeIds = new Set(employees.map((e) => e.id));
  const roots = employees.filter(
    (e) => !e.reportsToId || !activeIds.has(e.reportsToId),
  );
  const hasHierarchy = employees.some((e) => e.reportsToId && activeIds.has(e.reportsToId));

  const btnBase =
    'inline-flex items-center gap-1.5 rounded-lg px-3 h-9 text-sm font-medium border transition focusable';
  const btnActive = 'bg-navy text-white border-navy shadow-card';
  const btnIdle   = 'bg-white text-ink border-navy-100 hover:bg-navy-50 hover:text-navy';

  return (
    <div className="space-y-5">
      {/* View toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setView('tree')}
          className={cn(btnBase, view === 'tree' ? btnActive : btnIdle)}
        >
          <Users2 size={14} />
          {locale === 'en' ? 'Hierarchy view' : 'Phân cấp'}
        </button>
        <button
          onClick={() => setView('dept')}
          className={cn(btnBase, view === 'dept' ? btnActive : btnIdle)}
        >
          <Building2 size={14} />
          {locale === 'en' ? 'By department' : 'Theo phòng ban'}
        </button>
      </div>

      {view === 'dept' ? (
        <DepartmentView employees={employees} departments={departments} locale={locale} />
      ) : hasHierarchy ? (
        <div className="overflow-x-auto pb-6">
          <div className="inline-flex flex-col items-center gap-10 min-w-max py-4 px-8">
            {roots.map((root) => (
              <TreeNode key={root.id} emp={root} allEmployees={employees} locale={locale} depth={0} />
            ))}
          </div>
        </div>
      ) : (
        /* No reportsTo data yet — show department view with a hint */
        <div className="space-y-4">
          <div className="card border-amber-200 bg-amber-50/60 text-amber-800 text-sm flex items-start gap-2.5">
            <MapPin size={15} className="shrink-0 mt-0.5" />
            <p>
              {locale === 'en'
                ? 'Reporting-line data has not been configured yet. Showing department view. Admins can set manager relationships in the user profile.'
                : 'Chưa có dữ liệu cấp báo cáo. Đang hiển thị theo phòng ban. Quản trị viên có thể cài đặt quan hệ quản lý trong hồ sơ nhân viên.'}
            </p>
          </div>
          <DepartmentView employees={employees} departments={departments} locale={locale} />
        </div>
      )}
    </div>
  );
}
