import { ROLE_LEVEL, UserRole } from '../constants';

export function hasMinRole(userRole: UserRole | undefined, required: UserRole): boolean {
  if (!userRole) return false;
  return (ROLE_LEVEL[userRole] ?? 0) >= (ROLE_LEVEL[required] ?? 0);
}

export function isAdmin(role: UserRole | undefined): boolean {
  return role === 'IT_ADMIN' || role === 'SUPER_ADMIN';
}

export function canAccessAdmin(role: UserRole | undefined): boolean {
  return isAdmin(role) || role === 'DIRECTOR';
}

export function canManageUsers(role: UserRole | undefined): boolean {
  return isAdmin(role);
}

export function canPublishAnnouncements(role: UserRole | undefined): boolean {
  return isAdmin(role) || role === 'DIRECTOR';
}

export function canApproveAccessRequests(role: UserRole | undefined): boolean {
  return isAdmin(role) || role === 'MANAGER' || role === 'DIRECTOR';
}
