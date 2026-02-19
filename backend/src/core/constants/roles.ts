export enum Role {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  MANAGEMENT = 'MANAGEMENT',
  SALES = 'SALES',
  OPERATIONS = 'OPERATIONS',
}

export const ROLE_HIERARCHY: Record<Role, number> = {
  [Role.SUPER_ADMIN]: 5,
  [Role.ADMIN]: 4,
  [Role.MANAGEMENT]: 3,
  [Role.SALES]: 2,
  [Role.OPERATIONS]: 1,
};

export const ALL_ROLES = Object.values(Role);

export const SUPER_ROLES: Role[] = [Role.SUPER_ADMIN];

export const ADMIN_ROLES: Role[] = [Role.SUPER_ADMIN, Role.ADMIN, Role.MANAGEMENT];

export const OPERATIONAL_ROLES: Role[] = [
  Role.SUPER_ADMIN,
  Role.ADMIN,
  Role.MANAGEMENT,
  Role.OPERATIONS,
];

// Roles that access the ERP dashboard (not super admin panel)
export const DASHBOARD_ROLES: Role[] = [
  Role.ADMIN,
  Role.MANAGEMENT,
  Role.SALES,
  Role.OPERATIONS,
];
