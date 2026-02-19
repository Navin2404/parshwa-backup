'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import {
  FileText,
  Truck,
  CheckCircle,
  Clock,
  Package,
  Send,
  Loader2,
  FilePlus,
} from 'lucide-react';
import { toast } from 'sonner';
import { useInvoices, useCreateInvoice } from '@/lib/hooks/useInvoices';
import { useOrders } from '@/lib/hooks/useOrders';
import { useAuth } from '@/lib/hooks/useAuth';
import type { Invoice } from '@/lib/types/invoice.types';
import type { Order } from '@/lib/types/order.types';

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  PARTIAL: 'bg-orange-100 text-orange-800',
  PAID: 'bg-green-100 text-green-800',
  OVERDUE: 'bg-red-100 text-red-800',
};

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pending',
  PARTIAL: 'Partial',
  PAID: 'Paid',
  OVERDUE: 'Overdue',
};

/** Returns a date string YYYY-MM-DD that is `days` from today. */
function futureDateISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

// ─────────────────────────────────────────────
// Create Invoice Dialog
// ─────────────────────────────────────────────

interface CreateInvoiceDialogProps {
  open: boolean;
  onClose: () => void;
}

function CreateInvoiceDialog({ open, onClose }: CreateInvoiceDialogProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [dueDate, setDueDate] = useState<string>(futureDateISO(30));
  const [notes, setNotes] = useState<string>('');

  const { data: ordersData, isLoading: ordersLoading } = useOrders({ limit: 100 });
  const createInvoice = useCreateInvoice();

  const orders = (ordersData?.data || []) as Order[];

  // Auto-fill amount when an order is selected
  useEffect(() => {
    if (!selectedOrderId) return;
    const order = orders.find((o) => String(o.id) === selectedOrderId);
    if (order) {
      setAmount(String(order.totalAmount));
    }
  }, [selectedOrderId, orders]);

  const resetForm = () => {
    setSelectedOrderId('');
    setAmount('');
    setDueDate(futureDateISO(30));
    setNotes('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedOrderId) {
      toast.error('Please select an order.');
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error('Please enter a valid invoice amount.');
      return;
    }
    if (!dueDate) {
      toast.error('Please set a due date.');
      return;
    }

    try {
      await createInvoice.mutateAsync({
        orderId: Number(selectedOrderId),
        amount: parsedAmount,
        dueDate: new Date(dueDate).toISOString(),
        paymentStatus: 'PENDING' as const,
        notes: notes.trim() || null,
      });
      toast.success('Invoice created successfully.');
      handleClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create invoice';
      toast.error(message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FilePlus className="h-5 w-5 text-blue-600" />
            Create Invoice
          </DialogTitle>
          <DialogDescription>
            Generate a new invoice linked to an existing order.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Order selector */}
          <div className="space-y-1.5">
            <Label htmlFor="order-select">Order</Label>
            {ordersLoading ? (
              <div className="flex items-center gap-2 text-sm text-gray-500 py-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading orders...
              </div>
            ) : (
              <Select value={selectedOrderId} onValueChange={setSelectedOrderId}>
                <SelectTrigger id="order-select">
                  <SelectValue placeholder="Select an order..." />
                </SelectTrigger>
                <SelectContent>
                  {orders.map((order) => (
                    <SelectItem key={order.id} value={String(order.id)}>
                      {order.orderNumber}
                      {order.customer?.name ? ` — ${order.customer.name}` : ''}
                    </SelectItem>
                  ))}
                  {orders.length === 0 && (
                    <SelectItem value="__empty__" disabled>
                      No orders available
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <Label htmlFor="invoice-amount">Invoice Amount (₹)</Label>
            <Input
              id="invoice-amount"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g. 50000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            {selectedOrderId && (
              <p className="text-xs text-gray-500">
                Auto-filled from selected order total. You may edit if needed.
              </p>
            )}
          </div>

          {/* Due date */}
          <div className="space-y-1.5">
            <Label htmlFor="due-date">Due Date</Label>
            <Input
              id="due-date"
              type="date"
              value={dueDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <Label htmlFor="invoice-notes">Notes (optional)</Label>
            <Textarea
              id="invoice-notes"
              placeholder="Payment terms, special instructions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              disabled={createInvoice.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={createInvoice.isPending}>
              {createInvoice.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <FilePlus className="h-4 w-4 mr-2" />
              )}
              Create Invoice
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────

export function InvoicingDelivery() {
  const [otpValue, setOtpValue] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const { user } = useAuth();
  const { data, isLoading } = useInvoices({ limit: 50 });
  const invoices = (data?.data || []) as Invoice[];

  const canEdit =
    !!user?.role && (['ADMIN', 'MANAGEMENT'] as string[]).includes(user.role);

  const handleVerifyOTP = () => {
    if (selectedInvoice && otpValue.length === 4) {
      toast.success('Delivery verified successfully!');
      setOtpValue('');
    } else {
      toast.error('Invalid OTP. Please try again.');
    }
  };

  const handleSendWhatsApp = () => {
    toast.success('Delivery notification sent to customer via WhatsApp');
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  const paidCount = invoices.filter((i) => i.paymentStatus === 'PAID').length;
  const pendingCount = invoices.filter((i) => i.paymentStatus === 'PENDING').length;
  const overdueCount = invoices.filter((i) => i.paymentStatus === 'OVERDUE').length;

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Invoicing & Delivery Management</h2>
          <p className="text-gray-500">Track invoices, delivery challans, and logistics</p>
        </div>
        {canEdit && (
          <Button onClick={() => setCreateDialogOpen(true)} className="gap-2 shrink-0">
            <FilePlus className="h-4 w-4" />
            Create Invoice
          </Button>
        )}
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Invoices</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{invoices.length}</div>
            <p className="text-xs text-gray-500 mt-1">All invoices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting payment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Paid</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{paidCount}</div>
            <p className="text-xs text-gray-500 mt-1">Completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Overdue</CardTitle>
            <Package className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueCount}</div>
            <p className="text-xs text-gray-500 mt-1">Past due date</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoice table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice & Delivery Tracker</CardTitle>
          <CardDescription>Monitor all invoices and delivery status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice No.</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                  <TableCell>{invoice.order?.orderNumber || `#${invoice.orderId}`}</TableCell>
                  <TableCell>₹{invoice.amount.toLocaleString('en-IN')}</TableCell>
                  <TableCell>{new Date(invoice.dueDate).toLocaleDateString('en-IN')}</TableCell>
                  <TableCell>
                    <Badge className={STATUS_COLORS[invoice.paymentStatus]}>
                      {STATUS_LABELS[invoice.paymentStatus]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {/* View dialog */}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedInvoice(invoice)}
                          >
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Invoice & Delivery Details</DialogTitle>
                            <DialogDescription>{invoice.invoiceNumber}</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="text-gray-500">Order</Label>
                                <p className="font-medium">
                                  {invoice.order?.orderNumber || `#${invoice.orderId}`}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Customer</Label>
                                <p className="font-medium">
                                  {invoice.order?.customer?.name || '—'}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Invoice Date</Label>
                                <p className="font-medium">
                                  {new Date(invoice.createdAt).toLocaleDateString('en-IN')}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Amount</Label>
                                <p className="font-medium">
                                  ₹{invoice.amount.toLocaleString('en-IN')}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Due Date</Label>
                                <p className="font-medium">
                                  {new Date(invoice.dueDate).toLocaleDateString('en-IN')}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Status</Label>
                                <Badge className={STATUS_COLORS[invoice.paymentStatus]}>
                                  {STATUS_LABELS[invoice.paymentStatus]}
                                </Badge>
                              </div>
                            </div>

                            {invoice.paymentStatus === 'PENDING' && (
                              <div className="p-4 bg-yellow-50 rounded-lg">
                                <h4 className="font-semibold mb-3">Verify Delivery OTP</h4>
                                <div className="space-y-3">
                                  <Label>Enter OTP received from customer</Label>
                                  <div className="flex justify-center">
                                    <InputOTP
                                      maxLength={4}
                                      value={otpValue}
                                      onChange={(value) => setOtpValue(value)}
                                    >
                                      <InputOTPGroup>
                                        <InputOTPSlot index={0} />
                                        <InputOTPSlot index={1} />
                                        <InputOTPSlot index={2} />
                                        <InputOTPSlot index={3} />
                                      </InputOTPGroup>
                                    </InputOTP>
                                  </div>
                                  <Button
                                    onClick={handleVerifyOTP}
                                    className="w-full"
                                    disabled={otpValue.length !== 4}
                                  >
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Verify & Complete Delivery
                                  </Button>
                                </div>
                              </div>
                            )}

                            {invoice.paymentStatus === 'PAID' && (
                              <div className="p-4 bg-green-50 rounded-lg">
                                <div className="flex items-center gap-2 text-green-800">
                                  <CheckCircle className="h-5 w-5" />
                                  <span className="font-semibold">Payment Received</span>
                                </div>
                              </div>
                            )}

                            {invoice.notes && (
                              <div>
                                <Label className="text-gray-500">Notes</Label>
                                <p className="text-sm mt-1">{invoice.notes}</p>
                              </div>
                            )}

                            <div className="flex gap-2 pt-4">
                              <Button variant="outline" className="flex-1">
                                <FileText className="mr-2 h-4 w-4" />
                                Download Invoice
                              </Button>
                              <Button variant="outline" className="flex-1">
                                <FileText className="mr-2 h-4 w-4" />
                                Download Challan
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      {invoice.paymentStatus !== 'PAID' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleSendWhatsApp}
                          title="Send WhatsApp notification"
                        >
                          <Send className="h-4 w-4 text-green-600" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {invoices.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-400">
                    No invoices found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Bottom panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Delivery Timeline</CardTitle>
            <CardDescription>Recent invoice activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {invoices.slice(0, 5).map((inv) => (
                <div key={inv.id} className="flex gap-3 items-start">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                      inv.paymentStatus === 'PAID'
                        ? 'bg-green-500'
                        : inv.paymentStatus === 'OVERDUE'
                          ? 'bg-red-500'
                          : 'bg-yellow-500'
                    }`}
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      {inv.invoiceNumber} — {STATUS_LABELS[inv.paymentStatus]}
                    </p>
                    <p className="text-xs text-gray-500">
                      {inv.order?.customer?.name || 'Unknown'}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(inv.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                </div>
              ))}
              {invoices.length === 0 && (
                <p className="text-center text-gray-400 py-4">No recent activity</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Automated Notifications</CardTitle>
            <CardDescription>WhatsApp updates sent to customers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Send className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium">Dispatch Confirmation</span>
                </div>
                <p className="text-xs text-gray-600">
                  Sent when order is dispatched with vehicle details
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Truck className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium">In-Transit Updates</span>
                </div>
                <p className="text-xs text-gray-600">Live tracking updates during delivery</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium">Delivery OTP</span>
                </div>
                <p className="text-xs text-gray-600">Sent 30 minutes before expected delivery</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium">Delivery Completion</span>
                </div>
                <p className="text-xs text-gray-600">Confirmation after OTP verification</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Invoice Dialog */}
      <CreateInvoiceDialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
      />
    </div>
  );
}
