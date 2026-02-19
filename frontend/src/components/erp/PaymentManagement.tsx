'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DollarSign, AlertTriangle, TrendingUp, Calendar, Send, Clock } from 'lucide-react';
import { mockPayables, mockReceivables } from '@/lib/data/mockData';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function PaymentManagement() {
  const getPayableStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getReceivableStatusColor = (status: string) => {
    switch (status) {
      case 'Received': return 'bg-green-100 text-green-800';
      case 'Partial': return 'bg-orange-100 text-orange-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalPayables = mockPayables.reduce((sum, p) => sum + p.amount, 0);
  const overduePayables = mockPayables.filter(p => p.status === 'Overdue');
  const totalReceivables = mockReceivables.reduce((sum, r) => sum + r.balance, 0);
  const overdueReceivables = mockReceivables.filter(r => r.status === 'Overdue');

  const handleSendReminder = (type: string, reference: string) => {
    toast.success(`Payment reminder sent for ${reference}`);
  };

  const handleMarkPaid = (id: string) => {
    toast.success('Payment marked as completed');
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Payment Management</h2>
        <p className="text-gray-500">Track receivables, payables, and automated reminders</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Receivables</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹{(totalReceivables / 100000).toFixed(2)}L</div>
            <p className="text-xs text-gray-500 mt-1">From {mockReceivables.length} invoices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Overdue Receivables</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueReceivables.length}</div>
            <p className="text-xs text-gray-500 mt-1">
              ₹{(overdueReceivables.reduce((sum, r) => sum + r.balance, 0) / 1000).toFixed(0)}K pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Payables</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">₹{(totalPayables / 100000).toFixed(2)}L</div>
            <p className="text-xs text-gray-500 mt-1">From {mockPayables.length} bills</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Overdue Payables</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overduePayables.length}</div>
            <p className="text-xs text-gray-500 mt-1">
              ₹{(overduePayables.reduce((sum, p) => sum + p.amount, 0) / 1000).toFixed(0)}K overdue
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="receivables" className="space-y-4">
        <TabsList>
          <TabsTrigger value="receivables">Bills Receivable</TabsTrigger>
          <TabsTrigger value="payables">Bills Payable</TabsTrigger>
        </TabsList>

        <TabsContent value="receivables">
          <Card>
            <CardHeader>
              <CardTitle>Bills Receivable (Client Payments)</CardTitle>
              <CardDescription>Track customer payments and send automated reminders</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice No.</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Received</TableHead>
                    <TableHead>Balance</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockReceivables.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.invoiceNumber}</TableCell>
                      <TableCell>{item.customerName}</TableCell>
                      <TableCell>₹{(item.amount / 1000).toFixed(0)}K</TableCell>
                      <TableCell className="text-green-600">₹{(item.received / 1000).toFixed(0)}K</TableCell>
                      <TableCell className="text-red-600 font-medium">₹{(item.balance / 1000).toFixed(0)}K</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span className="text-sm">{item.dueDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getReceivableStatusColor(item.status)}>
                          {item.status}
                          {item.daysOverdue > 0 && ` (+${item.daysOverdue}d)`}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">Details</Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Receivable Details</DialogTitle>
                                <DialogDescription>{item.invoiceNumber}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-500">Customer</Label>
                                    <p className="font-medium">{item.customerName}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Order Reference</Label>
                                    <p className="font-medium">{item.orderId}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Invoice Amount</Label>
                                    <p className="font-medium">₹{(item.amount / 1000).toFixed(0)}K</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Amount Received</Label>
                                    <p className="font-medium text-green-600">₹{(item.received / 1000).toFixed(0)}K</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Balance Due</Label>
                                    <p className="font-medium text-red-600">₹{(item.balance / 1000).toFixed(0)}K</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Due Date</Label>
                                    <p className="font-medium">{item.dueDate}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Status</Label>
                                    <Badge className={getReceivableStatusColor(item.status)}>
                                      {item.status}
                                    </Badge>
                                  </div>
                                  {item.daysOverdue > 0 && (
                                    <div>
                                      <Label className="text-gray-500">Days Overdue</Label>
                                      <p className="font-medium text-red-600">{item.daysOverdue} days</p>
                                    </div>
                                  )}
                                </div>

                                <div className="flex gap-2 pt-4">
                                  {item.balance > 0 && (
                                    <>
                                      <Button 
                                        variant="outline" 
                                        className="flex-1"
                                        onClick={() => handleSendReminder('receivable', item.invoiceNumber)}
                                      >
                                        <Send className="mr-2 h-4 w-4" />
                                        Send Reminder
                                      </Button>
                                      <Button 
                                        className="flex-1"
                                        onClick={() => handleMarkPaid(item.id)}
                                      >
                                        Mark as Paid
                                      </Button>
                                    </>
                                  )}
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>

                          {item.balance > 0 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleSendReminder('receivable', item.invoiceNumber)}
                            >
                              <Send className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payables">
          <Card>
            <CardHeader>
              <CardTitle>Bills Payable (Vendor Payments)</CardTitle>
              <CardDescription>Manage vendor payments and track due dates</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice No.</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPayables.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.invoiceNumber}</TableCell>
                      <TableCell>{item.vendorName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.category}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">₹{(item.amount / 1000).toFixed(0)}K</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span className="text-sm">{item.dueDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getPayableStatusColor(item.status)}>
                          {item.status}
                          {item.daysOverdue > 0 && ` (+${item.daysOverdue}d)`}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">Details</Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Payable Details</DialogTitle>
                                <DialogDescription>{item.invoiceNumber}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-500">Vendor Name</Label>
                                    <p className="font-medium">{item.vendorName}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Category</Label>
                                    <Badge variant="outline">{item.category}</Badge>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Amount</Label>
                                    <p className="font-medium">₹{(item.amount / 1000).toFixed(0)}K</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Order Reference</Label>
                                    <p className="font-medium">{item.orderId}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Due Date</Label>
                                    <p className="font-medium">{item.dueDate}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Status</Label>
                                    <Badge className={getPayableStatusColor(item.status)}>
                                      {item.status}
                                    </Badge>
                                  </div>
                                  {item.daysOverdue > 0 && (
                                    <div className="col-span-2">
                                      <Label className="text-gray-500">Days Overdue</Label>
                                      <p className="font-medium text-red-600">{item.daysOverdue} days</p>
                                    </div>
                                  )}
                                </div>

                                <div className="flex gap-2 pt-4">
                                  {item.status !== 'Paid' && (
                                    <>
                                      <Button 
                                        variant="outline" 
                                        className="flex-1"
                                        onClick={() => handleSendReminder('payable', item.invoiceNumber)}
                                      >
                                        <Send className="mr-2 h-4 w-4" />
                                        Set Reminder
                                      </Button>
                                      <Button 
                                        className="flex-1"
                                        onClick={() => handleMarkPaid(item.id)}
                                      >
                                        Mark as Paid
                                      </Button>
                                    </>
                                  )}
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {(overdueReceivables.length > 0 || overduePayables.length > 0) && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-900">
              <AlertTriangle className="h-5 w-5" />
              Overdue Payments Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {overdueReceivables.length > 0 && (
                <div className="p-4 bg-white rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Overdue Receivables</h4>
                  <div className="space-y-2">
                    {overdueReceivables.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <span>{item.customerName}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">₹{(item.balance / 1000).toFixed(0)}K</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleSendReminder('receivable', item.invoiceNumber)}
                          >
                            <Send className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {overduePayables.length > 0 && (
                <div className="p-4 bg-white rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Overdue Payables</h4>
                  <div className="space-y-2">
                    {overduePayables.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <span>{item.vendorName}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">₹{(item.amount / 1000).toFixed(0)}K</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleMarkPaid(item.id)}
                          >
                            Pay
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Automated Payment Reminders</CardTitle>
          <CardDescription>Configure and track automated reminder system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-blue-600" />
                <span className="font-semibold text-sm">7 Days Before Due</span>
              </div>
              <p className="text-xs text-gray-600">First reminder sent via email & WhatsApp</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-orange-600" />
                <span className="font-semibold text-sm">On Due Date</span>
              </div>
              <p className="text-xs text-gray-600">Second reminder with payment urgency</p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="font-semibold text-sm">After Due Date</span>
              </div>
              <p className="text-xs text-gray-600">Escalation notice sent daily</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
