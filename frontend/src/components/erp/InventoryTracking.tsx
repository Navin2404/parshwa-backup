'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Search, Loader2, PackagePlus } from 'lucide-react';
import { toast } from 'sonner';
import { useProducts } from '@/lib/hooks/useProducts';
import { useAdjustStock } from '@/lib/hooks/useInventory';
import { useAuth } from '@/lib/hooks/useAuth';
import type { Product, ProductCategory } from '@/lib/types/product.types';
import type { MovementType } from '@/lib/types/inventory.types';

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function getStockStatus(p: Product) {
  if (p.currentStock <= 0) return 'OUT_OF_STOCK';
  if (p.currentStock < p.minStock) return 'LOW_STOCK';
  return 'IN_STOCK';
}

const STOCK_COLORS: Record<string, string> = {
  IN_STOCK: 'bg-green-100 text-green-800',
  LOW_STOCK: 'bg-yellow-100 text-yellow-800',
  OUT_OF_STOCK: 'bg-red-100 text-red-800',
};

const STOCK_LABELS: Record<string, string> = {
  IN_STOCK: 'In Stock',
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock',
};

const MOVEMENT_LABELS: Record<MovementType, string> = {
  IN: 'Stock In (Add)',
  OUT: 'Stock Out (Subtract)',
  ADJUSTMENT: 'Set Absolute Value',
};

// ─────────────────────────────────────────────
// Adjust Stock Dialog
// ─────────────────────────────────────────────

interface AdjustStockDialogProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

function AdjustStockDialog({ product, open, onClose }: AdjustStockDialogProps) {
  const [movementType, setMovementType] = useState<MovementType>('IN');
  const [quantity, setQuantity] = useState<string>('');
  const [note, setNote] = useState<string>('');

  const adjustStock = useAdjustStock();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsedQty = parseFloat(quantity);
    if (!quantity || isNaN(parsedQty) || parsedQty <= 0) {
      toast.error('Please enter a valid quantity greater than zero.');
      return;
    }

    try {
      await adjustStock.mutateAsync({
        productId: product.id,
        type: movementType,
        quantity: parsedQty,
        note: note.trim() || undefined,
      });
      toast.success(`Stock adjusted successfully for ${product.name}`);
      setQuantity('');
      setNote('');
      setMovementType('IN');
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to adjust stock';
      toast.error(message);
    }
  };

  const quantityLabel =
    movementType === 'ADJUSTMENT'
      ? 'New Absolute Stock Quantity'
      : movementType === 'IN'
        ? 'Quantity to Add'
        : 'Quantity to Remove';

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PackagePlus className="h-5 w-5 text-blue-600" />
            Adjust Stock
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Product name – read only */}
          <div className="space-y-1.5">
            <Label className="text-gray-500">Product</Label>
            <p className="font-medium text-sm bg-gray-50 border rounded-md px-3 py-2">
              {product.name}{' '}
              <span className="text-gray-400 font-normal">({product.sku})</span>
            </p>
            <p className="text-xs text-gray-500">
              Current stock:{' '}
              <span className="font-semibold text-gray-800">
                {product.currentStock} {product.unit}
              </span>
            </p>
          </div>

          {/* Movement type */}
          <div className="space-y-1.5">
            <Label htmlFor="movement-type">Movement Type</Label>
            <Select
              value={movementType}
              onValueChange={(v) => setMovementType(v as MovementType)}
            >
              <SelectTrigger id="movement-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(MOVEMENT_LABELS) as MovementType[]).map((type) => (
                  <SelectItem key={type} value={type}>
                    {MOVEMENT_LABELS[type]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {movementType === 'ADJUSTMENT' && (
              <p className="text-xs text-amber-700 bg-amber-50 rounded px-2 py-1">
                This will override and set the stock to the entered value directly.
              </p>
            )}
          </div>

          {/* Quantity */}
          <div className="space-y-1.5">
            <Label htmlFor="quantity">{quantityLabel}</Label>
            <Input
              id="quantity"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="e.g. 50"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
          </div>

          {/* Note */}
          <div className="space-y-1.5">
            <Label htmlFor="note">Note (optional)</Label>
            <Input
              id="note"
              type="text"
              placeholder="e.g. Received from supplier, Damaged goods..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={adjustStock.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={adjustStock.isPending}>
              {adjustStock.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <PackagePlus className="h-4 w-4 mr-2" />
              )}
              Confirm Adjustment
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

export function InventoryTracking() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [adjustProduct, setAdjustProduct] = useState<Product | null>(null);

  const { user } = useAuth();
  const { data, isLoading } = useProducts({
    search: searchTerm || undefined,
    category:
      categoryFilter === 'All' ? undefined : (categoryFilter as ProductCategory),
    limit: 100,
  });

  const products = (data?.data || []) as Product[];

  const canAdjustStock =
    !!user?.role &&
    (['ADMIN', 'MANAGEMENT', 'OPERATIONS'] as string[]).includes(user.role);

  if (isLoading) {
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
        <h2 className="text-2xl md:text-3xl font-bold">Inventory Tracking</h2>
        <p className="text-gray-500">Monitor stock levels and product inventory</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{products.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">
              {products.filter((p) => getStockStatus(p) === 'LOW_STOCK').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">Out of Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">
              {products.filter((p) => getStockStatus(p) === 'OUT_OF_STOCK').length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Product table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Categories</SelectItem>
                <SelectItem value="PLYWOOD">Plywood</SelectItem>
                <SelectItem value="GLASS">Glass</SelectItem>
                <SelectItem value="VENEER">Veneer</SelectItem>
                <SelectItem value="LAMINATE">Laminate</SelectItem>
                <SelectItem value="HARDWARE">Hardware</SelectItem>
                <SelectItem value="OTHER">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Min</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                {canAdjustStock && <TableHead className="text-right">Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((p) => {
                const status = getStockStatus(p);
                return (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="text-gray-500">{p.sku}</TableCell>
                    <TableCell>{p.category}</TableCell>
                    <TableCell>
                      {p.currentStock} {p.unit}
                    </TableCell>
                    <TableCell>{p.minStock}</TableCell>
                    <TableCell>₹{p.sellingPrice.toLocaleString('en-IN')}</TableCell>
                    <TableCell>
                      <Badge className={STOCK_COLORS[status]}>{STOCK_LABELS[status]}</Badge>
                    </TableCell>
                    {canAdjustStock && (
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setAdjustProduct(p)}
                          className="gap-1.5"
                        >
                          <PackagePlus className="h-3.5 w-3.5" />
                          Adjust Stock
                        </Button>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {products.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={canAdjustStock ? 8 : 7}
                    className="text-center py-8 text-gray-400"
                  >
                    No products found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Adjust Stock Dialog */}
      {adjustProduct && (
        <AdjustStockDialog
          product={adjustProduct}
          open={!!adjustProduct}
          onClose={() => setAdjustProduct(null)}
        />
      )}
    </div>
  );
}
