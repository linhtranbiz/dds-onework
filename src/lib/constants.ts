// Canonical enums used as string unions across the app.

export const USER_ROLES = ['PUBLIC', 'EMPLOYEE', 'DEPT_STAFF', 'MANAGER', 'DIRECTOR', 'IT_ADMIN', 'SUPER_ADMIN'] as const;
export type UserRole = typeof USER_ROLES[number];

export const ROLE_LEVEL: Record<UserRole, number> = {
  PUBLIC: 0, EMPLOYEE: 10, DEPT_STAFF: 20, MANAGER: 40, DIRECTOR: 60, IT_ADMIN: 80, SUPER_ADMIN: 100,
};

export const USER_STATUSES = ['ACTIVE', 'DISABLED', 'PENDING', 'LOCKED'] as const;
export type UserStatus = typeof USER_STATUSES[number];

export const DEPARTMENT_CODES = ['FINANCE', 'IMPORT_TRADING', 'SALES', 'WAREHOUSE_LOGISTICS', 'HR_ADMIN', 'IT', 'MANAGEMENT', 'BOARD'] as const;
export type DepartmentCode = typeof DEPARTMENT_CODES[number];

export const TICKET_STATUSES = ['OPEN', 'IN_PROGRESS', 'WAITING', 'RESOLVED', 'CLOSED'] as const;
export type TicketStatus = typeof TICKET_STATUSES[number];

export const TICKET_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] as const;
export type TicketPriority = typeof TICKET_PRIORITIES[number];

export const TICKET_CATEGORIES = ['LOGIN', 'ODOO_ACCESS', 'PASSWORD', 'PERMISSION', 'SYSTEM_ERROR', 'DEVICE', 'EMAIL', 'OTHER'] as const;
export type TicketCategory = typeof TICKET_CATEGORIES[number];

export const ACCESS_REQUEST_STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'INFO_REQUIRED'] as const;
export type AccessRequestStatus = typeof ACCESS_REQUEST_STATUSES[number];

export const ANNOUNCEMENT_CATEGORIES = ['GENERAL', 'HR', 'FINANCE', 'IT', 'SAFETY', 'EXECUTIVE'] as const;
export type AnnouncementCategory = typeof ANNOUNCEMENT_CATEGORIES[number];

export const LANGUAGES = ['vi', 'en'] as const;
export type Language = typeof LANGUAGES[number];
export const DEFAULT_LOCALE: Language = 'vi';
