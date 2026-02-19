export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/v1/auth/login',
    LOGOUT: '/v1/auth/logout',
    ME: '/v1/auth/me',
    CHANGE_PASSWORD: '/v1/auth/change-password',
  },

  // Users
  USERS: {
    BASE: '/v1/users',
    BY_ID: (id: number) => `/v1/users/${id}`,
  },

  // Products
  PRODUCTS: {
    BASE: '/v1/products',
    BY_ID: (id: number) => `/v1/products/${id}`,
  },

  // Orders
  ORDERS: {
    BASE: '/v1/orders',
    BY_ID: (id: number) => `/v1/orders/${id}`,
    STATUS: (id: number) => `/v1/orders/${id}/status`,
  },

  // Customers
  CUSTOMERS: {
    BASE: '/v1/customers',
    BY_ID: (id: number) => `/v1/customers/${id}`,
  },

  // Vendors
  VENDORS: {
    BASE: '/v1/vendors',
    BY_ID: (id: number) => `/v1/vendors/${id}`,
  },

  // Inventory
  INVENTORY: {
    MOVEMENTS: '/v1/inventory/movements',
    ADJUST: '/v1/inventory/adjust',
  },

  // Invoices
  INVOICES: {
    BASE: '/v1/invoices',
    BY_ID: (id: number) => `/v1/invoices/${id}`,
  },

  // Payables
  PAYABLES: {
    BASE: '/v1/payables',
    BY_ID: (id: number) => `/v1/payables/${id}`,
    PAYMENT: (id: number) => `/v1/payables/${id}/payment`,
  },

  // Reports
  REPORTS: {
    DASHBOARD: '/v1/reports/dashboard',
    SALES: '/v1/reports/sales',
    INVENTORY: '/v1/reports/inventory',
  },
} as const;
