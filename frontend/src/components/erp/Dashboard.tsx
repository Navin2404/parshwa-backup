'use client';

import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp, TrendingDown, Package, ShoppingCart,
  AlertTriangle, DollarSign, Truck,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockOrders, mockInventory, mockPayables, mockReceivables } from '@/lib/data/mockData';
import type { UserRole } from '@/lib/types/user.types';

const revenueTrend = [
  { month: 'Sep', revenue: 850000 },
  { month: 'Oct', revenue: 920000 },
  { month: 'Nov', revenue: 880000 },
  { month: 'Dec', revenue: 1050000 },
  { month: 'Jan', revenue: 1120000 },
  { month: 'Feb', revenue: 1195000 },
];

export function Dashboard({ userRole = 'ADMIN' }: { userRole?: UserRole }) {
  const totalOrders = mockOrders.length;
  const activeOrders = mockOrders.filter(
    (o) => o.status === 'In Progress' || o.status === 'Approved',
  ).length;
  const totalRevenue = mockOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingPayments = mockReceivables.reduce((sum, r) => sum + r.balance, 0);
  const lowStockItems = mockInventory.filter((i) => i.status === 'Low Stock').length;
  const overduePayables = mockPayables.filter((p) => p.status === 'Overdue').length;

  const orderStatusData = [
    { name: 'Delivered', value: mockOrders.filter((o) => o.status === 'Delivered').length, color: '#10b981' },
    { name: 'In Progress', value: mockOrders.filter((o) => o.status === 'In Progress').length, color: '#3b82f6' },
    { name: 'Approved', value: mockOrders.filter((o) => o.status === 'Approved').length, color: '#f59e0b' },
    { name: 'Raised', value: mockOrders.filter((o) => o.status === 'Raised').length, color: '#6b7280' },
  ];

  const materialStats = mockInventory.slice(0, 5).map((item) => ({
    name: item.material.split(' - ')[1] ?? item.material,
    movement: item.monthlyMovement,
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
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {activeOrders} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(totalRevenue / 100000).toFixed(2)}L</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Payments</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(pendingPayments / 100000).toFixed(2)}L</div>
            <p className="text-xs text-orange-600 flex items-center mt-1">
              {mockReceivables.filter((r) => r.status === 'Overdue').length} overdue invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Inventory Alerts</CardTitle>
            <Package className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockItems}</div>
            <p className="text-xs text-red-600 flex items-center mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              Low stock items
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
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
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
              <LineChart data={revenueTrend}>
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

        {/* Top Moving Materials */}
        <Card>
          <CardHeader>
            <CardTitle>Top Moving Materials</CardTitle>
            <CardDescription>Monthly movement analysis</CardDescription>
          </CardHeader>
          <CardContent className="h-64 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={materialStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="movement" fill="#10b981" name="Units Moved" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <Truck className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Order INV-2026-002 in transit</p>
                  <p className="text-xs text-gray-500">Vehicle MH-12-CD-5678 • Expected: 18 Feb</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">{lowStockItems} items below minimum stock</p>
                  <p className="text-xs text-gray-500">Immediate procurement required</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                <DollarSign className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">{overduePayables} overdue vendor payments</p>
                  <p className="text-xs text-gray-500">
                    Total: ₹
                    {(
                      mockPayables
                        .filter((p) => p.status === 'Overdue')
                        .reduce((s, p) => s + p.amount, 0) / 1000
                    ).toFixed(0)}
                    K
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <Package className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">New order approved: ORD-2026-003</p>
                  <p className="text-xs text-gray-500">Luxury Living Interiors • ₹3.25L</p>
                </div>
              </div>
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
                <p className="text-sm text-green-700 font-medium">Total Receivables</p>
                <p className="text-2xl font-bold text-green-900 mt-1">
                  ₹{(mockReceivables.reduce((s, r) => s + r.balance, 0) / 100000).toFixed(2)}L
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl">
                <p className="text-sm text-red-700 font-medium">Total Payables</p>
                <p className="text-2xl font-bold text-red-900 mt-1">
                  ₹{(mockPayables.reduce((s, p) => s + p.amount, 0) / 100000).toFixed(2)}L
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <p className="text-sm text-blue-700 font-medium">Net Working Capital</p>
                <p className="text-2xl font-bold text-blue-900 mt-1">
                  ₹
                  {(
                    (mockReceivables.reduce((s, r) => s + r.balance, 0) -
                      mockPayables.reduce((s, p) => s + p.amount, 0)) /
                    100000
                  ).toFixed(2)}
                  L
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
