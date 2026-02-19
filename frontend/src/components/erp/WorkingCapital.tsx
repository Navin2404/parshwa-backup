'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight, Download } from 'lucide-react';
import { mockWorkingCapital, mockReceivables, mockPayables } from '@/lib/data/mockData';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function WorkingCapital() {
  // Calculate totals
  const totalInflow = mockWorkingCapital
    .filter(w => w.type === 'Inflow')
    .reduce((sum, w) => sum + w.amount, 0);
  
  const totalOutflow = mockWorkingCapital
    .filter(w => w.type === 'Outflow')
    .reduce((sum, w) => sum + w.amount, 0);
  
  const netWorkingCapital = totalInflow - totalOutflow;
  
  const totalReceivables = mockReceivables.reduce((sum, r) => sum + r.balance, 0);
  const totalPayables = mockPayables.reduce((sum, p) => sum + p.amount, 0);

  // Prepare chart data
  const cashFlowData = mockWorkingCapital.map(item => ({
    date: item.date,
    amount: item.type === 'Inflow' ? item.amount : -item.amount,
    type: item.type
  }));

  // Category-wise breakdown
  const categoryData = [
    { 
      name: 'Customer Payments', 
      value: mockWorkingCapital.filter(w => w.category === 'Customer Payment').reduce((sum, w) => sum + w.amount, 0),
      color: '#10b981'
    },
    { 
      name: 'Vendor Payments', 
      value: mockWorkingCapital.filter(w => w.category === 'Vendor Payment').reduce((sum, w) => sum + w.amount, 0),
      color: '#f59e0b'
    },
    { 
      name: 'Labour Payments', 
      value: mockWorkingCapital.filter(w => w.category === 'Labour Payment').reduce((sum, w) => sum + w.amount, 0),
      color: '#3b82f6'
    },
    { 
      name: 'Operating Expenses', 
      value: mockWorkingCapital.filter(w => w.category === 'Operating Expense').reduce((sum, w) => sum + w.amount, 0),
      color: '#8b5cf6'
    }
  ];

  // Monthly trend (mock cumulative data)
  const monthlyTrend = [
    { month: 'Sep', inflow: 850000, outflow: 620000, net: 230000 },
    { month: 'Oct', inflow: 920000, outflow: 680000, net: 240000 },
    { month: 'Nov', inflow: 880000, outflow: 710000, net: 170000 },
    { month: 'Dec', inflow: 1050000, outflow: 780000, net: 270000 },
    { month: 'Jan', inflow: 1120000, outflow: 850000, net: 270000 },
    { month: 'Feb', inflow: 1195000, outflow: 890000, net: 305000 }
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Working Capital Tracker</h2>
        <p className="text-gray-500">Real-time cash flow monitoring and analytics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Inflow</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹{(totalInflow / 100000).toFixed(2)}L</div>
            <p className="text-xs text-gray-500 mt-1">Cash received</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Outflow</CardTitle>
            <ArrowDownRight className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₹{(totalOutflow / 100000).toFixed(2)}L</div>
            <p className="text-xs text-gray-500 mt-1">Cash spent</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Net Working Capital</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netWorkingCapital >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
              ₹{(netWorkingCapital / 100000).toFixed(2)}L
            </div>
            <p className="text-xs text-gray-500 mt-1">Current period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Liquidity Ratio</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {(totalReceivables / totalPayables).toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Receivables/Payables</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Cash Flow Trend</CardTitle>
            <CardDescription>Monthly inflow vs outflow analysis</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(2)}L`} />
                <Legend />
                <Bar dataKey="inflow" fill="#10b981" name="Inflow" />
                <Bar dataKey="outflow" fill="#ef4444" name="Outflow" />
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
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${(Number(value) / 100000).toFixed(2)}L`} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="net" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  name="Net Capital" 
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest cash inflows and outflows</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockWorkingCapital.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="text-sm">{item.date}</TableCell>
                    <TableCell>
                      <Badge 
                        className={item.type === 'Inflow' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                        }
                      >
                        {item.type === 'Inflow' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1" />
                        )}
                        {item.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.category}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{item.description}</TableCell>
                    <TableCell className={`text-right font-medium ${
                      item.type === 'Inflow' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.type === 'Inflow' ? '+' : '-'}₹{(item.amount / 1000).toFixed(0)}K
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
            <CardDescription>Cash flow by category</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name.split(' ')[0]}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${(Number(value) / 1000).toFixed(0)}K`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {categoryData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">₹{(item.value / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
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
                {mockReceivables.filter(r => r.balance > 0).slice(0, 3).map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium text-sm">{item.customerName}</p>
                      <p className="text-xs text-gray-500">{item.invoiceNumber}</p>
                    </div>
                    <span className="font-semibold text-green-600">₹{(item.balance / 1000).toFixed(0)}K</span>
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
                {mockPayables.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium text-sm">{item.vendorName}</p>
                      <p className="text-xs text-gray-500">{item.invoiceNumber}</p>
                    </div>
                    <span className="font-semibold text-red-600">₹{(item.amount / 1000).toFixed(0)}K</span>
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
            {netWorkingCapital >= 0 ? (
              <TrendingUp className="h-5 w-5" />
            ) : (
              <TrendingDown className="h-5 w-5" />
            )}
            Financial Health Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Current Ratio</p>
              <p className="text-2xl font-bold">{(totalReceivables / totalPayables).toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">
                {(totalReceivables / totalPayables) > 1.5 ? 'Healthy liquidity' : 'Monitor closely'}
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
              <p className="text-sm text-gray-600 mb-1">Cash Conversion</p>
              <p className="text-2xl font-bold">{((totalInflow / (totalInflow + totalReceivables)) * 100).toFixed(0)}%</p>
              <p className="text-xs text-gray-500 mt-1">Collection efficiency</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
