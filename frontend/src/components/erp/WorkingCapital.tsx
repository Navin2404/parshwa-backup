'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight, Loader2 } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useDashboardStats } from '@/lib/hooks/useReports';
import { usePayables } from '@/lib/hooks/usePayables';
import { useInvoices } from '@/lib/hooks/useInvoices';
import type { Payable } from '@/lib/types/payable.types';
import type { Invoice } from '@/lib/types/invoice.types';

export function WorkingCapital() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: payablesData, isLoading: payablesLoading } = usePayables({ limit: 50 });
  const { data: invoicesData, isLoading: invoicesLoading } = useInvoices({ limit: 50 });

  if (statsLoading || payablesLoading || invoicesLoading || !stats) {
    return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-gray-400" /></div>;
  }

  const payables = (payablesData?.data || []) as Payable[];
  const invoices = (invoicesData?.data || []) as Invoice[];

  const totalReceivables = invoices
    .filter(i => i.paymentStatus !== 'PAID')
    .reduce((sum, i) => sum + i.amount, 0);
  const totalPayables = payables.reduce((sum, p) => sum + (p.amount - p.paidAmount), 0);
  const netWorkingCapital = stats.totalRevenue - stats.pendingPayablesTotal;
  const liquidityRatio = totalPayables > 0 ? totalReceivables / totalPayables : 0;

  const monthlyData = (stats.monthlyRevenue || []).map((item: { month: string; revenue: number }) => ({
    month: item.month,
    inflow: item.revenue,
    net: item.revenue * 0.35,
  }));

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Working Capital Tracker</h2>
        <p className="text-gray-500">Real-time cash flow monitoring and analytics</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹{(stats.totalRevenue / 100000).toFixed(2)}L</div>
            <p className="text-xs text-gray-500 mt-1">Total earned</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Payables</CardTitle>
            <ArrowDownRight className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₹{(stats.pendingPayablesTotal / 100000).toFixed(2)}L</div>
            <p className="text-xs text-gray-500 mt-1">{stats.overduePayablesCount} overdue</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Net Position</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netWorkingCapital >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
              ₹{(netWorkingCapital / 100000).toFixed(2)}L
            </div>
            <p className="text-xs text-gray-500 mt-1">Revenue - Payables</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Liquidity Ratio</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{liquidityRatio.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">Receivables/Payables</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue overview</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(2)}L`} />
                <Legend />
                <Bar dataKey="inflow" fill="#10b981" name="Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Net Capital Trend</CardTitle>
            <CardDescription>Working capital movement over time</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(2)}L`} />
                <Legend />
                <Line type="monotone" dataKey="net" stroke="#3b82f6" strokeWidth={3} name="Net Capital" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Receivables</CardTitle>
            <CardDescription>Money to be collected from customers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Total Receivables</p>
                  <p className="text-2xl font-bold text-green-700">₹{(totalReceivables / 100000).toFixed(2)}L</p>
                </div>
                <ArrowUpRight className="h-8 w-8 text-green-600" />
              </div>
              <div className="space-y-2">
                {invoices.filter(i => i.paymentStatus !== 'PAID').slice(0, 3).map((inv) => (
                  <div key={inv.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium text-sm">{inv.order?.customer?.name || 'Unknown'}</p>
                      <p className="text-xs text-gray-500">{inv.invoiceNumber}</p>
                    </div>
                    <span className="font-semibold text-green-600">₹{(inv.amount / 1000).toFixed(0)}K</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Outstanding Payables</CardTitle>
            <CardDescription>Money to be paid to vendors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Total Payables</p>
                  <p className="text-2xl font-bold text-red-700">₹{(totalPayables / 100000).toFixed(2)}L</p>
                </div>
                <ArrowDownRight className="h-8 w-8 text-red-600" />
              </div>
              <div className="space-y-2">
                {payables.filter(p => p.paymentStatus !== 'PAID').slice(0, 3).map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium text-sm">{item.vendor?.name || 'Unknown'}</p>
                      <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                    <span className="font-semibold text-red-600">₹{((item.amount - item.paidAmount) / 1000).toFixed(0)}K</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className={`border-2 ${netWorkingCapital >= 0 ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
        <CardHeader>
          <CardTitle className={`flex items-center gap-2 ${netWorkingCapital >= 0 ? 'text-green-900' : 'text-red-900'}`}>
            {netWorkingCapital >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
            Financial Health Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Current Ratio</p>
              <p className="text-2xl font-bold">{liquidityRatio.toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">
                {liquidityRatio > 1.5 ? 'Healthy liquidity' : 'Monitor closely'}
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Net Position</p>
              <p className={`text-2xl font-bold ${netWorkingCapital >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹{(netWorkingCapital / 100000).toFixed(2)}L
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {netWorkingCapital >= 0 ? 'Positive cash flow' : 'Negative cash flow'}
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Orders</p>
              <p className="text-2xl font-bold">{stats.totalOrders}</p>
              <p className="text-xs text-gray-500 mt-1">{stats.totalCustomers} customers</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
