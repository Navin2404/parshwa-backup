'use client';

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Loader2,
  Search,
  ShoppingCart,
  Package,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';

import { useCreateOrder } from '@/lib/hooks/useOrders';
import { useCustomers } from '@/lib/hooks/useCustomers';
import { useProducts } from '@/lib/hooks/useProducts';
import type {
  CreateOrderPayload,
  CreateOrderItemPayload,
  DeliveryType,
} from '@/lib/types/order.types';

interface OrderItemRow {
  id: string; // client-side unique key
  productId: number;
  quantity: number;
  unitPrice: number;
}

const DELIVERY_TYPES: { value: DeliveryType; label: string }[] = [
  { value: 'IN_HOUSE', label: 'In-House Delivery' },
  { value: 'VENDOR_MANAGED', label: 'Vendor Managed' },
  { value: 'SELF_PICKUP', label: 'Self Pickup' },
];

function generateRowId() {
  return Math.random().toString(36).substring(2, 9);
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function CreateOrderForm() {
  const router = useRouter();
  const createOrder = useCreateOrder();

  // Customer search
  const [customerSearch, setCustomerSearch] = useState('');
  const [customerDropdownOpen, setCustomerDropdownOpen] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    null,
  );

  const { data: customersData, isLoading: customersLoading } = useCustomers({
    search: customerSearch || undefined,
    limit: 20,
  });
  const customers = customersData?.data ?? [];

  // Products
  const { data: productsData, isLoading: productsLoading } = useProducts({
    limit: 100,
  });
  const products = productsData?.data ?? [];
  const productMap = useMemo(() => {
    const map = new Map<number, (typeof products)[number]>();
    products.forEach((p) => map.set(p.id, p));
    return map;
  }, [products]);

  // Order items
  const [items, setItems] = useState<OrderItemRow[]>([
    { id: generateRowId(), productId: 0, quantity: 1, unitPrice: 0 },
  ]);

  // Delivery details
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('IN_HOUSE');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');

  // Other
  const [notes, setNotes] = useState('');
  const [discountAmount, setDiscountAmount] = useState<number>(0);

  // Derived selected customer
  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === selectedCustomerId) ?? null,
    [customers, selectedCustomerId],
  );

  // Calculations
  const subtotal = useMemo(
    () =>
      items.reduce((sum, item) => {
        if (item.productId === 0) return sum;
        return sum + item.quantity * item.unitPrice;
      }, 0),
    [items],
  );

  const taxAmount = useMemo(() => subtotal * 0.18, [subtotal]);
  const grandTotal = useMemo(
    () => subtotal + taxAmount - discountAmount,
    [subtotal, taxAmount, discountAmount],
  );

  // Item handlers
  const addItem = useCallback(() => {
    setItems((prev) => [
      ...prev,
      { id: generateRowId(), productId: 0, quantity: 1, unitPrice: 0 },
    ]);
  }, []);

  const removeItem = useCallback(
    (id: string) => {
      if (items.length <= 1) return;
      setItems((prev) => prev.filter((item) => item.id !== id));
    },
    [items.length],
  );

  const updateItem = useCallback(
    (id: string, field: keyof OrderItemRow, value: number) => {
      setItems((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;

          if (field === 'productId') {
            const product = productMap.get(value);
            return {
              ...item,
              productId: value,
              unitPrice: product?.sellingPrice ?? 0,
            };
          }

          return { ...item, [field]: value };
        }),
      );
    },
    [productMap],
  );

  // Submit
  const handleSubmit = useCallback(
    (status: 'ENQUIRY' | 'PROFORMA_INVOICE') => {
      // Validation
      if (!selectedCustomerId) {
        toast.error('Please select a customer');
        return;
      }

      const validItems = items.filter(
        (item) => item.productId > 0 && item.quantity > 0,
      );
      if (validItems.length === 0) {
        toast.error('Please add at least one product');
        return;
      }

      const payload: CreateOrderPayload & { status: string } = {
        customerId: selectedCustomerId,
        items: validItems.map(
          (item): CreateOrderItemPayload => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          }),
        ),
        deliveryType,
        status,
        ...(deliveryAddress.trim() && { deliveryAddress: deliveryAddress.trim() }),
        ...(deliveryDate && { deliveryDate }),
        ...(notes.trim() && { notes: notes.trim() }),
        ...(discountAmount > 0 && { discountAmount }),
      };

      createOrder.mutate(payload as CreateOrderPayload, {
        onSuccess: (order) => {
          toast.success(
            status === 'ENQUIRY'
              ? `Enquiry ${order.orderNumber} created successfully`
              : `Proforma Invoice ${order.orderNumber} created successfully`,
          );
          router.push('/erp/orders');
        },
        onError: (error) => {
          toast.error(error.message || 'Failed to create order');
        },
      });
    },
    [
      selectedCustomerId,
      items,
      deliveryType,
      deliveryAddress,
      deliveryDate,
      notes,
      discountAmount,
      createOrder,
      router,
    ],
  );

  // Products already used in other rows (to warn, not block)
  const usedProductIds = useMemo(
    () => new Set(items.map((i) => i.productId).filter((id) => id > 0)),
    [items],
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/erp/orders">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Create Order</h1>
          <p className="text-sm text-muted-foreground">
            Fill in the details to create a new order
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Customer</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Label htmlFor="customer-search" className="sr-only">
                  Search customers
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="customer-search"
                    placeholder="Search by name, company, or phone..."
                    value={
                      selectedCustomer && !customerDropdownOpen
                        ? `${selectedCustomer.name}${selectedCustomer.company ? ` - ${selectedCustomer.company}` : ''}`
                        : customerSearch
                    }
                    onChange={(e) => {
                      setCustomerSearch(e.target.value);
                      setCustomerDropdownOpen(true);
                      if (selectedCustomerId) {
                        setSelectedCustomerId(null);
                      }
                    }}
                    onFocus={() => setCustomerDropdownOpen(true)}
                    onBlur={() => {
                      // Delay to allow click on dropdown items
                      setTimeout(() => setCustomerDropdownOpen(false), 200);
                    }}
                    className="pl-9"
                  />
                </div>

                {customerDropdownOpen && (
                  <div className="absolute z-50 mt-1 w-full rounded-md border bg-popover shadow-lg max-h-60 overflow-y-auto">
                    {customersLoading ? (
                      <div className="flex items-center justify-center py-4">
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                        <span className="ml-2 text-sm text-muted-foreground">
                          Loading...
                        </span>
                      </div>
                    ) : customers.length === 0 ? (
                      <div className="py-4 text-center text-sm text-muted-foreground">
                        No customers found
                      </div>
                    ) : (
                      customers.map((customer) => (
                        <button
                          key={customer.id}
                          type="button"
                          className="w-full px-3 py-2 text-left hover:bg-accent transition-colors text-sm"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setSelectedCustomerId(customer.id);
                            setCustomerSearch('');
                            setCustomerDropdownOpen(false);
                          }}
                        >
                          <div className="font-medium">{customer.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {customer.company && `${customer.company} · `}
                            {customer.phone}
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              {selectedCustomer && (
                <div className="mt-3 flex items-center gap-3 rounded-md border bg-muted/50 px-3 py-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">
                    {selectedCustomer.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {selectedCustomer.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {selectedCustomer.company && `${selectedCustomer.company} · `}
                      {selectedCustomer.phone}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedCustomerId(null);
                      setCustomerSearch('');
                    }}
                  >
                    Change
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Order Items</CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addItem}
              >
                <Plus className="mr-1 h-4 w-4" />
                Add Item
              </Button>
            </CardHeader>
            <CardContent>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[40%]">Product</TableHead>
                      <TableHead className="w-[15%]">Qty</TableHead>
                      <TableHead className="w-[20%]">Unit Price</TableHead>
                      <TableHead className="w-[20%] text-right">
                        Line Total
                      </TableHead>
                      <TableHead className="w-[5%]" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item) => {
                      const product = productMap.get(item.productId);
                      const lineTotal = item.quantity * item.unitPrice;

                      return (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Select
                              value={
                                item.productId > 0
                                  ? String(item.productId)
                                  : undefined
                              }
                              onValueChange={(val) =>
                                updateItem(item.id, 'productId', Number(val))
                              }
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select product" />
                              </SelectTrigger>
                              <SelectContent>
                                {productsLoading ? (
                                  <SelectItem value="loading" disabled>
                                    Loading products...
                                  </SelectItem>
                                ) : (
                                  products.map((p) => (
                                    <SelectItem key={p.id} value={String(p.id)}>
                                      <span className="flex items-center gap-2">
                                        <span>{p.name}</span>
                                        <span className="text-xs text-muted-foreground">
                                          ({p.sku})
                                        </span>
                                      </span>
                                    </SelectItem>
                                  ))
                                )}
                              </SelectContent>
                            </Select>
                            {product && (
                              <p className="mt-1 text-xs text-muted-foreground">
                                Stock: {product.currentStock} {product.unit}
                              </p>
                            )}
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min={1}
                              value={item.quantity}
                              onChange={(e) =>
                                updateItem(
                                  item.id,
                                  'quantity',
                                  Math.max(1, Number(e.target.value) || 1),
                                )
                              }
                              className="w-20"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min={0}
                              step={0.01}
                              value={item.unitPrice}
                              onChange={(e) =>
                                updateItem(
                                  item.id,
                                  'unitPrice',
                                  Math.max(0, Number(e.target.value) || 0),
                                )
                              }
                              className="w-28"
                            />
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            {formatCurrency(lineTotal)}
                          </TableCell>
                          <TableCell>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => removeItem(item.id)}
                              disabled={items.length <= 1}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Card Layout */}
              <div className="md:hidden space-y-4">
                {items.map((item, index) => {
                  const product = productMap.get(item.productId);
                  const lineTotal = item.quantity * item.unitPrice;

                  return (
                    <div
                      key={item.id}
                      className="rounded-lg border p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">
                          Item {index + 1}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          disabled={items.length <= 1}
                          className="text-destructive hover:text-destructive h-8 w-8"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div>
                        <Label className="text-xs">Product</Label>
                        <Select
                          value={
                            item.productId > 0
                              ? String(item.productId)
                              : undefined
                          }
                          onValueChange={(val) =>
                            updateItem(item.id, 'productId', Number(val))
                          }
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select product" />
                          </SelectTrigger>
                          <SelectContent>
                            {products.map((p) => (
                              <SelectItem key={p.id} value={String(p.id)}>
                                {p.name} ({p.sku})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {product && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            Stock: {product.currentStock} {product.unit}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-xs">Quantity</Label>
                          <Input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) =>
                              updateItem(
                                item.id,
                                'quantity',
                                Math.max(1, Number(e.target.value) || 1),
                              )
                            }
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">Unit Price</Label>
                          <Input
                            type="number"
                            min={0}
                            step={0.01}
                            value={item.unitPrice}
                            onChange={(e) =>
                              updateItem(
                                item.id,
                                'unitPrice',
                                Math.max(0, Number(e.target.value) || 0),
                              )
                            }
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-1 border-t">
                        <span className="text-sm text-muted-foreground">
                          Line Total
                        </span>
                        <span className="font-medium">
                          {formatCurrency(lineTotal)}
                        </span>
                      </div>
                    </div>
                  );
                })}

                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={addItem}
                >
                  <Plus className="mr-1 h-4 w-4" />
                  Add Item
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Delivery Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="delivery-type">Delivery Type</Label>
                  <Select
                    value={deliveryType}
                    onValueChange={(val) =>
                      setDeliveryType(val as DeliveryType)
                    }
                  >
                    <SelectTrigger id="delivery-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DELIVERY_TYPES.map((dt) => (
                        <SelectItem key={dt.value} value={dt.value}>
                          {dt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="delivery-date">Delivery Date</Label>
                  <Input
                    id="delivery-date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {deliveryType !== 'SELF_PICKUP' && (
                <div className="space-y-2">
                  <Label htmlFor="delivery-address">Delivery Address</Label>
                  <Textarea
                    id="delivery-address"
                    placeholder="Enter delivery address..."
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    rows={3}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Add any internal notes or special instructions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Order Summary */}
        <div className="space-y-6">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Item count */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Package className="h-4 w-4" />
                <span>
                  {items.filter((i) => i.productId > 0).length} item
                  {items.filter((i) => i.productId > 0).length !== 1
                    ? 's'
                    : ''}
                </span>
              </div>

              <Separator />

              {/* Subtotal */}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatCurrency(subtotal)}</span>
              </div>

              {/* Tax */}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">GST (18%)</span>
                <span className="font-medium">
                  {formatCurrency(taxAmount)}
                </span>
              </div>

              {/* Discount */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <Label
                    htmlFor="discount"
                    className="text-muted-foreground font-normal"
                  >
                    Discount
                  </Label>
                </div>
                <Input
                  id="discount"
                  type="number"
                  min={0}
                  step={0.01}
                  value={discountAmount || ''}
                  placeholder="0.00"
                  onChange={(e) =>
                    setDiscountAmount(Math.max(0, Number(e.target.value) || 0))
                  }
                  className="h-8 text-sm"
                />
              </div>

              <Separator />

              {/* Grand Total */}
              <div className="flex justify-between items-center">
                <span className="font-semibold">Grand Total</span>
                <span className="text-lg font-bold text-primary">
                  {formatCurrency(grandTotal)}
                </span>
              </div>

              <Separator />

              {/* Submit Buttons */}
              <div className="space-y-2 pt-2">
                <Button
                  className="w-full"
                  variant="outline"
                  disabled={createOrder.isPending}
                  onClick={() => handleSubmit('ENQUIRY')}
                >
                  {createOrder.isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  Save as Enquiry
                </Button>
                <Button
                  className="w-full"
                  disabled={createOrder.isPending}
                  onClick={() => handleSubmit('PROFORMA_INVOICE')}
                >
                  {createOrder.isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  Create Proforma
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
