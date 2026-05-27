import { Badge } from '@/components/ui/Badge';
import type { UserRole } from '@/lib/constants';

const TONE: Record<UserRole, 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'gold'> = {
  PUBLIC: 'neutral',
  EMPLOYEE: 'info',
  DEPT_STAFF: 'info',
  MANAGER: 'success',
  DIRECTOR: 'gold',
  IT_ADMIN: 'warning',
  SUPER_ADMIN: 'danger',
};
const LABEL_VI: Record<UserRole, string> = { PUBLIC: 'Khách', EMPLOYEE: 'Nhân viên', DEPT_STAFF: 'NV Phòng ban', MANAGER: 'Quản lý', DIRECTOR: 'Giám đốc', IT_ADMIN: 'IT Admin', SUPER_ADMIN: 'Super Admin' };
const LABEL_EN: Record<UserRole, string> = { PUBLIC: 'Public', EMPLOYEE: 'Employee', DEPT_STAFF: 'Dept Staff', MANAGER: 'Manager', DIRECTOR: 'Director', IT_ADMIN: 'IT Admin', SUPER_ADMIN: 'Super Admin' };

export function RoleBadge({ role, locale = 'vi' }: { role: UserRole; locale?: 'vi' | 'en' }) {
  const label = (locale === 'en' ? LABEL_EN : LABEL_VI)[role];
  return <Badge tone={TONE[role]}>{label}</Badge>;
}
