import { OrderStatus, PaymentStatus } from '@prisma/client';
import { prisma } from '../config/database';

interface SalesReportParams {
  startDate?: Date;
  endDate?: Date;
}

export class ReportService {
  async getDashboardStats() {
    const [
      totalOrders,
      totalRevenue,
      totalCustomers,
      totalVendors,
      totalProducts,
      recentOrders,
      pendingPayables,
      overduePayables,
      ordersByStatus,
      monthlyRevenue,
    ] = await Promise.all([
      // Total orders
      prisma.order.count(),

      // Total revenue (sum of paid amounts)
      prisma.order.aggregate({
        _sum: { paidAmount: true },
      }),

      // Total customers
      prisma.customer.count(),

      // Total vendors
      prisma.vendor.count(),

      // Total products
      prisma.product.count(),

      // Recent orders (last 5)
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: { select: { id: true, name: true, company: true } },
        },
      }),

      // Pending payables total
      prisma.payable.aggregate({
        where: {
          paymentStatus: { in: [PaymentStatus.PENDING, PaymentStatus.PARTIAL] },
        },
        _sum: { amount: true },
      }),

      // Overdue payables count
      prisma.payable.count({
        where: {
          paymentStatus: PaymentStatus.OVERDUE,
        },
      }),

      // Orders by status
      prisma.order.groupBy({
        by: ['status'],
        _count: { status: true },
      }),

      // Monthly revenue (last 6 months)
      this.getMonthlyRevenue(),
    ]);

    return {
      totalOrders,
      totalRevenue: totalRevenue._sum.paidAmount || 0,
      totalCustomers,
      totalVendors,
      totalProducts,
      recentOrders,
      pendingPayablesTotal: pendingPayables._sum.amount || 0,
      overduePayablesCount: overduePayables,
      ordersByStatus: ordersByStatus.map((item) => ({
        status: item.status,
        count: item._count.status,
      })),
      monthlyRevenue,
    };
  }

  private async getMonthlyRevenue() {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const orders = await prisma.order.findMany({
      where: {
        createdAt: { gte: sixMonthsAgo },
        status: { not: OrderStatus.CANCELLED },
      },
      select: {
        totalAmount: true,
        createdAt: true,
      },
    });

    // Group by month
    const monthlyMap = new Map<string, number>();

    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthlyMap.set(key, 0);
    }

    for (const order of orders) {
      const date = new Date(order.createdAt);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (monthlyMap.has(key)) {
        monthlyMap.set(key, (monthlyMap.get(key) || 0) + order.totalAmount);
      }
    }

    return Array.from(monthlyMap.entries()).map(([month, revenue]) => ({
      month,
      revenue,
    }));
  }

  async getSalesReport(params: SalesReportParams) {
    const where: any = {};

    if (params.startDate || params.endDate) {
      where.createdAt = {};
      if (params.startDate) {
        where.createdAt.gte = params.startDate;
      }
      if (params.endDate) {
        where.createdAt.lte = params.endDate;
      }
    }

    const [orders, aggregate] = await Promise.all([
      prisma.order.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: { select: { id: true, name: true, company: true } },
          _count: { select: { items: true } },
        },
      }),
      prisma.order.aggregate({
        where,
        _sum: { totalAmount: true, paidAmount: true },
        _count: true,
      }),
    ]);

    return {
      orders,
      summary: {
        totalOrders: aggregate._count,
        totalRevenue: aggregate._sum.totalAmount || 0,
        totalCollected: aggregate._sum.paidAmount || 0,
        totalOutstanding:
          (aggregate._sum.totalAmount || 0) - (aggregate._sum.paidAmount || 0),
      },
    };
  }

  async getInventoryReport() {
    const products = await prisma.product.findMany({
      orderBy: { name: 'asc' },
      include: {
        vendor: { select: { id: true, name: true } },
      },
    });

    const report = products.map((product) => ({
      ...product,
      stockStatus:
        product.currentStock <= 0
          ? 'OUT_OF_STOCK'
          : product.currentStock < product.minStock
            ? 'LOW_STOCK'
            : 'IN_STOCK',
    }));

    const summary = {
      totalProducts: products.length,
      outOfStock: report.filter((p) => p.stockStatus === 'OUT_OF_STOCK').length,
      lowStock: report.filter((p) => p.stockStatus === 'LOW_STOCK').length,
      inStock: report.filter((p) => p.stockStatus === 'IN_STOCK').length,
    };

    return { products: report, summary };
  }
}

export const reportService = new ReportService();
