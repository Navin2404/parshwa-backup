'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Search, Plus, Eye, Loader2, Trash2, RefreshCw, XCircle } from 'lucide-react';
import { useOrders, useUpdateOrderStatus, useDeleteOrder } from '@/lib/hooks/useOrders';
import { useAuth } from '@/lib/hooks/useAuth';
import type { Order, OrderStatus } from '@/lib/types/order.types';
import { toast } from 'sonner';

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────

const STATUS_LABELS: Record<OrderStatus, string> = {
  ENQUIRY: 'Enquiry',
  PROFORMA_INVOICE: 'Proforma Invoice',
  PURCHASE_ORDER: 'Purchase Order',
  IN_PRODUCTION: 'In Production',
  READY_FOR_DISPATCH: 'Ready for Dispatch',
  DISPATCHED: 'Dispatched',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

const STATUS_COLORS: Record<OrderStatus, string> = {
  ENQUIRY: 'bg-gray-100 text-gray-800',
  PROFORMA_INVOICE: 'bg-purple-100 text-purple-800',
  PURCHASE_ORDER: 'bg-yellow-100 text-yellow-800',
  IN_PRODUCTION: 'bg-blue-100 text-blue-800',
  READY_FOR_DISPATCH: 'bg-cyan-100 text-cyan-800',
  DISPATCHED: 'bg-orange-100 text-orange-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

const PAYMENT_COLORS: Record<string, string> = {
  PENDING: 'bg-red-100 text-red-800',
  PARTIAL: 'bg-orange-100 text-orange-800',
  PAID: 'bg-green-100 text-green-800',
  OVERDUE: 'bg-red-200 text-red-900',
};

// Statuses where workflow is terminal — no further progression or cancellation
const TERMINAL_STATUSES: OrderStatus[] = ['DELIVERED', 'CANCELLED'];

// All 8 workflow statuses in order for the update-status dropdown
const ALL_STATUSES: OrderStatus[] = [
  'ENQUIRY',
  'PROFORMA_INVOICE',
  'PURCHASE_ORDER',
  'IN_PRODUCTION',
  'READY_FOR_DISPATCH',
  'DISPATCHED',
  'DELIVERED',
  'CANCELLED',
];

// ─────────────────────────────────────────────
// Order Detail Dialog (includes status update + cancel)
// ─────────────────────────────────────────────

interface OrderDetailDialogProps {
  order: Order;
  canEdit: boolean;
}

function OrderDetailDialog({ order, canEdit }: OrderDetailDialogProps) {
  const [open, setOpen] = useState(false);
  const [pendingStatus, setPendingStatus] = useState<OrderStatus>(order.status);
  const updateStatus = useUpdateOrderStatus();

  const handleStatusChange = async (newStatus: OrderStatus) => {
    if (newStatus === order.status) return;
    setPendingStatus(newStatus);
    try {
      await updateStatus.mutateAsync({ id: order.id, status: newStatus });
      toast.success(`Status updated to ${STATUS_LABELS[newStatus]}`);
    } catch {
      setPendingStatus(order.status);
      toast.error('Failed to update order status');
    }
  };

  const handleCancel = async () => {
    try {
      await updateStatus.mutateAsync({ id: order.id, status: 'CANCELLED' });
      toast.success('Order has been cancelled');
      setOpen(false);
    } catch {
      toast.error('Failed to cancel order');
    }
  };

  const isTerminal = TERMINAL_STATUSES.includes(order.status);
  const currentDisplayStatus = updateStatus.isPending ? pendingStatus : order.status;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" title="View order details">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Order Details — {order.orderNumber}</DialogTitle>
          <DialogDescription>
            Created on {new Date(order.createdAt).toLocaleDateString('en-IN')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-gray-500">Customer</Label>
              <p className="font-medium">{order.customer?.name || '—'}</p>
              {order.customer?.company && (
                <p className="text-sm text-gray-500">{order.customer.company}</p>
              )}
            </div>
            <div>
              <Label className="text-gray-500">Current Status</Label>
              <div className="mt-1">
                {updateStatus.isPending ? (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Updating…
                  </div>
                ) : (
                  <Badge className={STATUS_COLORS[currentDisplayStatus]}>
                    {STATUS_LABELS[currentDisplayStatus]}
                  </Badge>
                )}
              </div>
            </div>
            <div>
              <Label className="text-gray-500">Delivery Type</Label>
              <p className="font-medium">{order.deliveryType?.replace(/_/g, ' ') || '—'}</p>
            </div>
            <div>
              <Label className="text-gray-500">Payment Status</Label>
              <div className="mt-1">
                <Badge className={PAYMENT_COLORS[order.paymentStatus] || ''}>
                  {order.paymentStatus}
                </Badge>
              </div>
            </div>
            {order.deliveryAddress && (
              <div className="col-span-2">
                <Label className="text-gray-500">Delivery Address</Label>
                <p className="text-sm mt-0.5">{order.deliveryAddress}</p>
              </div>
            )}
          </div>

          {/* Order Items */}
          {order.items && order.items.length > 0 && (
            <div>
              <Label className="text-gray-500 mb-2 block">Order Items</Label>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Unit Price</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.product?.name || `Product #${item.productId}`}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>₹{item.unitPrice.toLocaleString('en-IN')}</TableCell>
                      <TableCell className="text-right">₹{item.total.toLocaleString('en-IN')}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Financials */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <Label className="text-gray-500">Total</Label>
              <p className="text-xl font-bold">₹{order.totalAmount.toLocaleString('en-IN')}</p>
            </div>
            <div>
              <Label className="text-gray-500">Paid</Label>
              <p className="text-xl font-bold text-green-600">₹{order.paidAmount.toLocaleString('en-IN')}</p>
            </div>
            <div>
              <Label className="text-gray-500">Due</Label>
              <p className="text-xl font-bold text-red-600">
                ₹{(order.totalAmount - order.paidAmount).toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div>
              <Label className="text-gray-500">Notes</Label>
              <p className="text-sm mt-1">{order.notes}</p>
            </div>
          )}

          {/* Status Update — admin/management only, non-terminal orders */}
          {canEdit && !isTerminal && (
            <>
              <Separator />
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-gray-500" />
                  <Label className="text-base font-semibold">Update Status</Label>
                </div>
                <div className="flex items-center gap-3">
                  <Select
                    value={order.status}
                    onValueChange={(v) => handleStatusChange(v as OrderStatus)}
                    disabled={updateStatus.isPending}
                  >
                    <SelectTrigger className="w-64">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ALL_STATUSES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {STATUS_LABELS[s]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {updateStatus.isPending && (
                    <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                  )}
                </div>
                <p className="text-xs text-gray-400">
                  Select a new status from the dropdown above to advance the order workflow.
                </p>

                {/* Cancel Order — only for non-terminal, non-enquiry orders */}
                {order.status !== 'ENQUIRY' && (
                  <div className="pt-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                      onClick={handleCancel}
                      disabled={updateStatus.isPending}
                    >
                      {updateStatus.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <XCircle className="h-4 w-4 mr-2" />
                      )}
                      Cancel Order
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────
// Delete Order Dialog (ENQUIRY only)
// ─────────────────────────────────────────────

function DeleteOrderDialog({ order }: { order: Order }) {
  const [open, setOpen] = useState(false);
  const deleteOrder = useDeleteOrder();

  const handleDelete = async () => {
    try {
      await deleteOrder.mutateAsync(order.id);
      toast.success(`Order ${order.orderNumber} has been deleted`);
      setOpen(false);
    } catch {
      toast.error('Failed to delete order');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          title="Delete order"
          className="text-red-500 hover:text-red-700 hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Order</DialogTitle>
          <DialogDescription>
            Only enquiry-stage orders can be permanently deleted. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-800">
          You are about to delete order{' '}
          <span className="font-semibold">{order.orderNumber}</span> for{' '}
          <span className="font-semibold">{order.customer?.name || 'this customer'}</span>.
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteOrder.isPending}
          >
            {deleteOrder.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Delete Order
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────

export function OrderManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const { user } = useAuth();

  const { data, isLoading } = useOrders({
    search: searchTerm || undefined,
    status: statusFilter === 'All' ? undefined : (statusFilter as OrderStatus),
    limit: 50,
  });

  const orders = data?.data || [];
  const canEdit = user?.role != null && ['ADMIN', 'MANAGEMENT'].includes(user.role);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Order Management</h2>
          <p className="text-sm md:text-base text-gray-500">Track and manage all customer orders</p>
        </div>
        <Link href="/erp/orders/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Order
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by order number or customer name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                {ALL_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order: Order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.orderNumber}</TableCell>
                    <TableCell>{order.customer?.name || '—'}</TableCell>
                    <TableCell>
                      <Badge className={STATUS_COLORS[order.status] || ''}>
                        {STATUS_LABELS[order.status] || order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>₹{order.totalAmount.toLocaleString('en-IN')}</TableCell>
                    <TableCell>
                      <Badge className={PAYMENT_COLORS[order.paymentStatus] || ''}>
                        {order.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(order.createdAt).toLocaleDateString('en-IN')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <OrderDetailDialog order={order} canEdit={canEdit} />
                        {canEdit && order.status === 'ENQUIRY' && (
                          <DeleteOrderDialog order={order} />
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {orders.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-400">
                      No orders found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
