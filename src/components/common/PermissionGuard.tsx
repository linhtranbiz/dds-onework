import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import { hasMinRole } from '@/lib/auth/rbac';
import type { UserRole } from '@/lib/constants';

export async function PermissionGuard({ role, locale = 'vi', children }: { role: UserRole; locale?: 'vi' | 'en'; children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect(`/${locale}/login`);
  if (!hasMinRole(session?.role as UserRole, role)) redirect(`/${locale}/dashboard`);
  return <>{children}</>;
}
