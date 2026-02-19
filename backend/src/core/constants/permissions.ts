import { Role } from './roles';

// ─────────────────────────────────────────────
// Permission Definitions
// ─────────────────────────────────────────────

export enum Permission {
  // User Management
  USER_VIEW = 'user:view',
  USER_CREATE = 'user:create',
  USER_UPDATE = 'user:update',
  USER_DELETE = 'user:delete',

  // Product Management
  PRODUCT_VIEW = 'product:view',
  PRODUCT_CREATE = 'product:create',
  PRODUCT_UPDATE = 'product:update',
  PRODUCT_DELETE = 'product:delete',

  // Order Management
  ORDER_VIEW = 'order:view',
  ORDER_CREATE = 'order:create',
  ORDER_UPDATE = 'order:update',
  ORDER_DELETE = 'order:delete',
  ORDER_VIEW_ALL = 'order:view_all',

  // Inventory
  INVENTORY_VIEW = 'inventory:view',
  INVENTORY_ADJUST = 'inventory:adjust',

  // Vendor Management
  VENDOR_VIEW = 'vendor:view',
  VENDOR_CREATE = 'vendor:create',
  VENDOR_UPDATE = 'vendor:update',
  VENDOR_DELETE = 'vendor:delete',

  // Financial
  INVOICE_VIEW = 'invoice:view',
  INVOICE_CREATE = 'invoice:create',
  PAYMENT_VIEW = 'payment:view',
  PAYMENT_RECORD = 'payment:record',
  REPORT_VIEW = 'report:view',
  REPORT_EXPORT = 'report:export',

  // Delivery
  DELIVERY_VIEW = 'delivery:view',
  DELIVERY_MANAGE = 'delivery:manage',
  DELIVERY_OTP_VERIFY = 'delivery:otp_verify',
}

// ─────────────────────────────────────────────
// Role → Permissions Mapping
// ─────────────────────────────────────────────

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.SUPER_ADMIN]: Object.values(Permission), // All permissions + system admin

  [Role.ADMIN]: Object.values(Permission), // All permissions

  [Role.MANAGEMENT]: [
    Permission.USER_VIEW,
    Permission.PRODUCT_VIEW,
    Permission.PRODUCT_CREATE,
    Permission.PRODUCT_UPDATE,
    Permission.ORDER_VIEW,
    Permission.ORDER_CREATE,
    Permission.ORDER_UPDATE,
    Permission.ORDER_VIEW_ALL,
    Permission.INVENTORY_VIEW,
    Permission.INVENTORY_ADJUST,
    Permission.VENDOR_VIEW,
    Permission.VENDOR_CREATE,
    Permission.VENDOR_UPDATE,
    Permission.INVOICE_VIEW,
    Permission.INVOICE_CREATE,
    Permission.PAYMENT_VIEW,
    Permission.PAYMENT_RECORD,
    Permission.REPORT_VIEW,
    Permission.REPORT_EXPORT,
    Permission.DELIVERY_VIEW,
    Permission.DELIVERY_MANAGE,
    Permission.DELIVERY_OTP_VERIFY,
  ],

  [Role.SALES]: [
    Permission.PRODUCT_VIEW,
    Permission.ORDER_VIEW,
    Permission.ORDER_CREATE,
    Permission.ORDER_UPDATE,
    Permission.INVOICE_VIEW,
    Permission.INVOICE_CREATE,
    Permission.PAYMENT_VIEW,
    Permission.DELIVERY_VIEW,
    Permission.DELIVERY_OTP_VERIFY,
  ],

  [Role.OPERATIONS]: [
    Permission.PRODUCT_VIEW,
    Permission.ORDER_VIEW,
    Permission.INVENTORY_VIEW,
    Permission.INVENTORY_ADJUST,
    Permission.VENDOR_VIEW,
    Permission.DELIVERY_VIEW,
    Permission.DELIVERY_MANAGE,
    Permission.DELIVERY_OTP_VERIFY,
  ],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
