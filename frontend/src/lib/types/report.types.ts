import { Order } from './order.types';

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  totalVendors: number;
  totalProducts: number;
  recentOrders: Order[];
  pendingPayablesTotal: number;
  overduePayablesCount: number;
  ordersByStatus: Record<string, number>;
  monthlyRevenue: { month: string; revenue: number }[];
}

export interface SalesReportParams {
  startDate?: string;
  endDate?: string;
  customerId?: number;
  status?: string;
}

export interface SalesReport {
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
  salesByCategory: Record<string, number>;
  salesByMonth: { month: string; sales: number; orders: number }[];
}

export interface InventoryReport {
  totalProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  totalStockValue: number;
  movementSummary: { type: string; count: number; totalQuantity: number }[];
}
