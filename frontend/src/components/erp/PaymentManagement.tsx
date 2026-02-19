'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Send,
  Clock,
  Loader2,
  PlusCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { usePayables, useRecordPayment, useCreatePayable } from '@/lib/hooks/usePayables';
import { useInvoices } from '@/lib/hooks/useInvoices';
import { useVendors } from '@/lib/hooks/useVendors';
import { useAuth } from '@/lib/hooks/useAuth';
import type { Payable } from '@/lib/types/payable.types';
import type { Invoice } from '@/lib/types/invoice.types';
import type { Vendor } from '@/lib/types/vendor.types';

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

const PAYABLE_STATUS_COLORS: Record<string, string> = {
  PAID: 'bg-green-100 text-green-800',
  PARTIAL: 'bg-orange-100 text-orange-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  OVERDUE: 'bg-red-100 text-red-800',
};

/** Returns a date string YYYY-MM-DD that is `days` from today. */
function futureDateISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

// ─────────────────────────────────────────────
// Create Payable Dialog
// ─────────────────────────────────────────────

interface CreatePayableDialogProps {
  open: boolean;
  onClose: () => void;
}

function CreatePayableDialog({ open, onClose }: CreatePayableDialogProps) {
  const [vendorId, setVendorId] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [dueDate, setDueDate] = useState<string>(futureDateISO(30));
  const [reference, setReference] = useState<string>('');

  const { data: vendorsData, isLoading: vendorsLoading } = useVendors({ limit: 100 });
  const createPayable = useCreatePayable();

  const vendors = (vendorsData?.data || []) as Vendor[];

  const resetForm = () => {
    setVendorId('');
    setDescription('');
    setAmount('');
    setDueDate(futureDateISO(30));
    setReference('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!vendorId) {
      toast.error('Please select a vendor.');
      return;
    }
    if (!description.trim()) {
      toast.error('Please enter a description.');
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error('Please enter a valid amount.');
      return;
    }
    if (!dueDate) {
      toast.error('Please set a due date.');
      return;
    }

    try {
      await createPayable.mutateAsync({
        vendorId: Number(vendorId),
        description: description.trim(),
        amount: parsedAmount,
        dueDate: new Date(dueDate).toISOString(),
        paymentStatus: 'PENDING' as const,
        reference: reference.trim() || null,
      });
      toast.success('Payable created successfully.');
      handleClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create payable';
      toast.error(message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-blue-600" />
            Add Payable
          </DialogTitle>
          <DialogDescription>
            Record a new vendor bill or payable amount.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Vendor selector */}
          <div className="space-y-1.5">
            <Label htmlFor="vendor-select">Vendor</Label>
            {vendorsLoading ? (
              <div className="flex items-center gap-2 text-sm text-gray-500 py-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading vendors...
              </div>
            ) : (
              <Select value={vendorId} onValueChange={setVendorId}>
                <SelectTrigger id="vendor-select">
                  <SelectValue placeholder="Select a vendor..." />
                </SelectTrigger>
                <SelectContent>
                  {vendors.map((v) => (
                    <SelectItem key={v.id} value={String(v.id)}>
                      {v.name}
                      {v.city ? ` — ${v.city}` : ''}
                    </SelectItem>
                  ))}
                  {vendors.length === 0 && (
                    <SelectItem value="__empty__" disabled>
                      No vendors available
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="payable-description">Description</Label>
            <Input
              id="payable-description"
              type="text"
              placeholder="e.g. Plywood supply — March 2026"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <Label htmlFor="payable-amount">Amount (₹)</Label>
            <Input
              id="payable-amount"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g. 75000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          {/* Due date */}
          <div className="space-y-1.5">
            <Label htmlFor="payable-due-date">Due Date</Label>
            <Input
              id="payable-due-date"
              type="date"
              value={dueDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>

          {/* Reference (optional) */}
          <div className="space-y-1.5">
            <Label htmlFor="payable-reference">Reference (optional)</Label>
            <Input
              id="payable-reference"
              type="text"
              placeholder="e.g. PO-2026-0032"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              disabled={createPayable.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={createPayable.isPending}>
              {createPayable.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <PlusCircle className="h-4 w-4 mr-2" />
              )}
              Add Payable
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

export function PaymentManagement() {
  const [createPayableOpen, setCreatePayableOpen] = useState(false);

  const { user } = useAuth();
  const { data: payablesData, isLoading: payablesLoading } = usePayables({ limit: 50 });
  const { data: invoicesData, isLoading: invoicesLoading } = useInvoices({ limit: 50 });
  const recordPayment = useRecordPayment();

  const payables = (payablesData?.data || []) as Payable[];
  const invoices = (invoicesData?.data || []) as Invoice[];

  const receivables = invoices.filter((i) => i.paymentStatus !== 'PAID');

  const totalPayables = payables.reduce((sum, p) => sum + (p.amount - p.paidAmount), 0);
  const overduePayables = payables.filter((p) => p.paymentStatus === 'OVERDUE');
  const totalReceivables = receivables.reduce((sum, i) => sum + i.amount, 0);
  const overdueReceivables = receivables.filter((i) => i.paymentStatus === 'OVERDUE');

  const canEdit =
    !!user?.role && (['ADMIN', 'MANAGEMENT'] as string[]).includes(user.role);

  const handleSendReminder = (reference: string) => {
    toast.success(`Payment reminder sent for ${reference}`);
  };

  const handleMarkPaid = async (payable: Payable) => {
    const remaining = payable.amount - payable.paidAmount;
    if (remaining <= 0) return;
    try {
      await recordPayment.mutateAsync({ id: payable.id, amount: remaining });
      toast.success('Payment recorded successfully');
    } catch {
      toast.error('Failed to record payment');
    }
  };

  if (payablesLoading || invoicesLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Payment Management</h2>
        <p className="text-gray-500">Track receivables, payables, and automated reminders</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Receivables</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ₹{(totalReceivables / 100000).toFixed(2)}L
            </div>
            <p className="text-xs text-gray-500 mt-1">From {receivables.length} invoices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Overdue Receivables</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueReceivables.length}</div>
            <p className="text-xs text-gray-500 mt-1">Past due date</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Payables</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              ₹{(totalPayables / 100000).toFixed(2)}L
            </div>
            <p className="text-xs text-gray-500 mt-1">From {payables.length} bills</p>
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
              ₹
              {(
                overduePayables.reduce((sum, p) => sum + (p.amount - p.paidAmount), 0) / 1000
              ).toFixed(0)}
              K overdue
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="receivables" className="space-y-4">
        <TabsList>
          <TabsTrigger value="receivables">Bills Receivable</TabsTrigger>
          <TabsTrigger value="payables">Bills Payable</TabsTrigger>
        </TabsList>

        {/* ── Bills Receivable ── */}
        <TabsContent value="receivables">
          <Card>
            <CardHeader>
              <CardTitle>Bills Receivable (Client Payments)</CardTitle>
              <CardDescription>
                Track customer payments and send automated reminders
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice No.</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {receivables.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell className="font-medium">{inv.invoiceNumber}</TableCell>
                      <TableCell>{inv.order?.customer?.name || '—'}</TableCell>
                      <TableCell>₹{inv.amount.toLocaleString('en-IN')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span className="text-sm">
                            {new Date(inv.dueDate).toLocaleDateString('en-IN')}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={PAYABLE_STATUS_COLORS[inv.paymentStatus]}>
                          {inv.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Receivable Details</DialogTitle>
                                <DialogDescription>{inv.invoiceNumber}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-500">Customer</Label>
                                    <p className="font-medium">
                                      {inv.order?.customer?.name || '—'}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Order</Label>
                                    <p className="font-medium">
                                      {inv.order?.orderNumber || `#${inv.orderId}`}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Invoice Amount</Label>
                                    <p className="font-medium">
                                      ₹{inv.amount.toLocaleString('en-IN')}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Due Date</Label>
                                    <p className="font-medium">
                                      {new Date(inv.dueDate).toLocaleDateString('en-IN')}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Status</Label>
                                    <Badge className={PAYABLE_STATUS_COLORS[inv.paymentStatus]}>
                                      {inv.paymentStatus}
                                    </Badge>
                                  </div>
                                </div>
                                <div className="flex gap-2 pt-4">
                                  <Button
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() => handleSendReminder(inv.invoiceNumber)}
                                  >
                                    <Send className="mr-2 h-4 w-4" />
                                    Send Reminder
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSendReminder(inv.invoiceNumber)}
                            title="Send WhatsApp reminder"
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {receivables.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-gray-400">
                        No pending receivables
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Bills Payable ── */}
        <TabsContent value="payables">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <CardTitle>Bills Payable (Vendor Payments)</CardTitle>
                  <CardDescription>Manage vendor payments and track due dates</CardDescription>
                </div>
                {canEdit && (
                  <Button
                    onClick={() => setCreatePayableOpen(true)}
                    className="gap-2 shrink-0"
                    size="sm"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Add Payable
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Reference</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Paid</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payables.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.reference || `PAY-${item.id}`}
                      </TableCell>
                      <TableCell>{item.vendor?.name || '—'}</TableCell>
                      <TableCell className="font-medium">
                        ₹{item.amount.toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell className="text-green-600">
                        ₹{item.paidAmount.toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span className="text-sm">
                            {new Date(item.dueDate).toLocaleDateString('en-IN')}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={PAYABLE_STATUS_COLORS[item.paymentStatus]}>
                          {item.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Payable Details</DialogTitle>
                              <DialogDescription>{item.description}</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-gray-500">Vendor Name</Label>
                                  <p className="font-medium">{item.vendor?.name || '—'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-500">Description</Label>
                                  <p className="font-medium">{item.description}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-500">Total Amount</Label>
                                  <p className="font-medium">
                                    ₹{item.amount.toLocaleString('en-IN')}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-500">Amount Paid</Label>
                                  <p className="font-medium text-green-600">
                                    ₹{item.paidAmount.toLocaleString('en-IN')}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-500">Balance</Label>
                                  <p className="font-medium text-red-600">
                                    ₹{(item.amount - item.paidAmount).toLocaleString('en-IN')}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-500">Due Date</Label>
                                  <p className="font-medium">
                                    {new Date(item.dueDate).toLocaleDateString('en-IN')}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-500">Status</Label>
                                  <Badge className={PAYABLE_STATUS_COLORS[item.paymentStatus]}>
                                    {item.paymentStatus}
                                  </Badge>
                                </div>
                                {item.reference && (
                                  <div>
                                    <Label className="text-gray-500">Reference</Label>
                                    <p className="font-medium">{item.reference}</p>
                                  </div>
                                )}
                              </div>
                              {item.paymentStatus !== 'PAID' && canEdit && (
                                <div className="flex gap-2 pt-4">
                                  <Button
                                    className="flex-1"
                                    onClick={() => handleMarkPaid(item)}
                                    disabled={recordPayment.isPending}
                                  >
                                    {recordPayment.isPending ? (
                                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                    ) : null}
                                    Mark as Paid
                                  </Button>
                                </div>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                  {payables.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-gray-400">
                        No payables found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Overdue alert banner */}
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
                        <span>{item.order?.customer?.name || 'Unknown'}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            ₹{(item.amount / 1000).toFixed(0)}K
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleSendReminder(item.invoiceNumber)}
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
                        <span>{item.vendor?.name || 'Unknown'}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            ₹{((item.amount - item.paidAmount) / 1000).toFixed(0)}K
                          </span>
                          {canEdit && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleMarkPaid(item)}
                              disabled={recordPayment.isPending}
                            >
                              Pay
                            </Button>
                          )}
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

      {/* Automated reminder info */}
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

      {/* Create Payable Dialog */}
      <CreatePayableDialog
        open={createPayableOpen}
        onClose={() => setCreatePayableOpen(false)}
      />
    </div>
  );
}
