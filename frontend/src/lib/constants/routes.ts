import { UserRole } from '../types/user.types';

// ─────────────────────────────────────────────
// Public Routes (no auth required)
// ─────────────────────────────────────────────
export const PUBLIC_ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  ABOUT: '/about',
  CONTACT: '/contact',
} as const;

// ─────────────────────────────────────────────
// Auth Routes
// ─────────────────────────────────────────────
export const AUTH_ROUTES = {
  LOGIN: '/login',
} as const;

// ─────────────────────────────────────────────
// Dashboard Routes (role-based)
// ─────────────────────────────────────────────
export const DASHBOARD_ROUTES = {
  // Shared
  DASHBOARD: '/dashboard',

  // Admin / Management
  ADMIN: {
    USERS: '/admin/users',
    PRODUCTS: '/admin/products',
    ORDERS: '/admin/orders',
    REPORTS: '/admin/reports',
  },

  // Sales
  SALES: {
    ORDERS: '/sales/orders',
    CUSTOMERS: '/sales/customers',
    INVOICES: '/sales/invoices',
  },

  // Operations
  OPERATIONS: {
    INVENTORY: '/operations/inventory',
    LOGISTICS: '/operations/logistics',
    VENDORS: '/operations/vendors',
    DELIVERY: '/operations/delivery',
  },
} as const;

// Super Admin routes
export const SUPER_ADMIN_ROUTES = {
  DASHBOARD: '/super-admin',
  USERS: '/super-admin/users',
  SETTINGS: '/super-admin/settings',
} as const;

// Default redirect after login per role
export const ROLE_DEFAULT_ROUTE: Record<UserRole, string> = {
  SUPER_ADMIN: '/super-admin',
  ADMIN: '/erp/dashboard',
  MANAGEMENT: '/erp/dashboard',
  SALES: '/erp/dashboard',
  OPERATIONS: '/erp/dashboard',
};
