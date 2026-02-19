'use client';

import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp, TrendingDown, Package, ShoppingCart,
  AlertTriangle, DollarSign, Truck, Loader2,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useDashboardStats } from '@/lib/hooks/useReports';
import type { UserRole } from '@/lib/types/user.types';

const STATUS_LABELS: Record<string, string> = {
  ENQUIRY: 'Enquiry',
  PROFORMA_INVOICE: 'Proforma',
  PURCHASE_ORDER: 'PO',
  IN_PRODUCTION: 'Production',
  READY_FOR_DISPATCH: 'Ready',
  DISPATCHED: 'Dispatched',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

const STATUS_COLORS: Record<string, string> = {
  ENQUIRY: '#6b7280',
  PROFORMA_INVOICE: '#8b5cf6',
  PURCHASE_ORDER: '#f59e0b',
  IN_PRODUCTION: '#3b82f6',
  READY_FOR_DISPATCH: '#06b6d4',
  DISPATCHED: '#f97316',
  DELIVERED: '#10b981',
  CANCELLED: '#ef4444',
};

export function Dashboard({ userRole = 'ADMIN' }: { userRole?: UserRole }) {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading || !stats) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  const orderStatusData = Object.entries(stats.ordersByStatus || {}).map(([status, count]) => ({
    name: STATUS_LABELS[status] || status,
    value: count as number,
    color: STATUS_COLORS[status] || '#6b7280',
  }));

  const revenueData = (stats.monthlyRevenue || []).map((item: { month: string; revenue: number }) => ({
    month: item.month,
    revenue: item.revenue,
  }));

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-sm md:text-base text-gray-500">
          Welcome back,{' '}
          <span className="font-medium capitalize">
            {userRole.toLowerCase().replace('_', ' ')}
          </span>{' '}
          Team
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalOrders}</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {stats.totalCustomers} customers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(stats.totalRevenue / 100000).toFixed(2)}L</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {stats.totalProducts} products
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Payables</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(stats.pendingPayablesTotal / 100000).toFixed(2)}L</div>
            <p className="text-xs text-orange-600 flex items-center mt-1">
              {stats.overduePayablesCount} overdue
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Vendors</CardTitle>
            <Package className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalVendors}</div>
            <p className="text-xs text-purple-600 flex items-center mt-1">
              Active suppliers
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Order Status Distribution</CardTitle>
            <CardDescription>Current order pipeline overview</CardDescription>
          </CardHeader>
          <CardContent className="h-64 md:h-80">
            {orderStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={90}
                    dataKey="value"
                  >
                    {orderStatusData.map((entry: { color: string }, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No orders yet</div>
            )}
          </CardContent>
        </Card>

        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Last 6 months performance</CardDescription>
          </CardHeader>
          <CardContent className="h-64 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(2)}L`} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest 5 orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {(stats.recentOrders || []).map((order: any) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{order.orderNumber}</p>
                      <p className="text-xs text-gray-500">
                        {order.customer?.name || 'Unknown'} {order.customer?.company ? `• ${order.customer.company}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">₹{(order.totalAmount / 1000).toFixed(0)}K</span>
                    <Badge className="text-xs">
                      {STATUS_LABELS[order.status] || order.status}
                    </Badge>
                  </div>
                </div>
              ))}
              {(!stats.recentOrders || stats.recentOrders.length === 0) && (
                <p className="text-center text-gray-400 py-4">No recent orders</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Summary — Management/Admin only */}
      {(userRole === 'MANAGEMENT' || userRole === 'ADMIN') && (
        <Card>
          <CardHeader>
            <CardTitle>Financial Summary</CardTitle>
            <CardDescription>Current financial position</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <p className="text-sm text-green-700 font-medium">Total Revenue</p>
                <p className="text-2xl font-bold text-green-900 mt-1">
                  ₹{(stats.totalRevenue / 100000).toFixed(2)}L
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl">
                <p className="text-sm text-red-700 font-medium">Pending Payables</p>
                <p className="text-2xl font-bold text-red-900 mt-1">
                  ₹{(stats.pendingPayablesTotal / 100000).toFixed(2)}L
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <p className="text-sm text-blue-700 font-medium">Net Position</p>
                <p className="text-2xl font-bold text-blue-900 mt-1">
                  ₹{((stats.totalRevenue - stats.pendingPayablesTotal) / 100000).toFixed(2)}L
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
