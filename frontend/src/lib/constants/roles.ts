import { UserRole } from '../types/user.types';

export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN' as UserRole,
  ADMIN: 'ADMIN' as UserRole,
  MANAGEMENT: 'MANAGEMENT' as UserRole,
  SALES: 'SALES' as UserRole,
  OPERATIONS: 'OPERATIONS' as UserRole,
} as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Administrator',
  MANAGEMENT: 'Management',
  SALES: 'Sales Team',
  OPERATIONS: 'Operations',
};

export const ROLE_COLORS: Record<UserRole, string> = {
  SUPER_ADMIN: 'bg-violet-100 text-violet-800',
  ADMIN: 'bg-red-100 text-red-800',
  MANAGEMENT: 'bg-purple-100 text-purple-800',
  SALES: 'bg-green-100 text-green-800',
  OPERATIONS: 'bg-orange-100 text-orange-800',
};

export const ADMIN_ROLES: UserRole[] = ['SUPER_ADMIN', 'ADMIN', 'MANAGEMENT'];

// Roles that can access the ERP dashboard (not the super admin panel)
export const DASHBOARD_ROLES: UserRole[] = ['ADMIN', 'MANAGEMENT', 'SALES', 'OPERATIONS'];

// Only super admin accesses the super admin panel
export const SUPER_ADMIN_ONLY: UserRole[] = ['SUPER_ADMIN'];
