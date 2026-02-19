'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, Eye, Star, MapPin, Phone, Mail, FileText, CreditCard, Loader2, Pencil, Trash2 } from 'lucide-react';
import { useVendors, useCreateVendor, useUpdateVendor, useDeleteVendor } from '@/lib/hooks/useVendors';
import { useAuth } from '@/lib/hooks/useAuth';
import type { Vendor, VendorStatus } from '@/lib/types/vendor.types';
import { toast } from 'sonner';

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────

const STATUS_COLORS: Record<VendorStatus, string> = {
  ACTIVE: 'bg-green-100 text-green-800',
  INACTIVE: 'bg-gray-100 text-gray-800',
  BLACKLISTED: 'bg-red-100 text-red-800',
};

const EMPTY_FORM = {
  name: '',
  contactPerson: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  gstNumber: '',
  panNumber: '',
  bankName: '',
  bankAccount: '',
  bankIfsc: '',
};

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
        />
      ))}
      <span className="ml-1 text-sm text-gray-600">{rating.toFixed(1)}</span>
    </div>
  );
}

// ─────────────────────────────────────────────
// Vendor Detail Dialog
// ─────────────────────────────────────────────

function VendorDetailDialog({ vendor }: { vendor: Vendor }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" title="View vendor details">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{vendor.name}</DialogTitle>
          <DialogDescription>Vendor details and documentation</DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="font-medium">{vendor.city || '—'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gray-400 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="font-medium">{vendor.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gray-400 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-medium">{vendor.email || '—'}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">Contact Person</p>
              <p className="font-medium">{vendor.contactPerson || '—'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Rating</p>
              <StarRating rating={vendor.rating} />
            </div>
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <Badge className={STATUS_COLORS[vendor.status]}>{vendor.status}</Badge>
            </div>
          </div>

          {vendor.address && (
            <div>
              <p className="text-xs text-gray-500 mb-1">Address</p>
              <p className="text-sm">{vendor.address}</p>
            </div>
          )}

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              KYC
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500">GST</p>
                <p className="font-medium text-sm">{vendor.gstNumber || '—'}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500">PAN</p>
                <p className="font-medium text-sm">{vendor.panNumber || '—'}</p>
              </div>
            </div>
          </div>

          {(vendor.bankName || vendor.bankAccount) && (
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Banking
              </h4>
              <div className="p-3 bg-gray-50 rounded-lg space-y-1">
                {vendor.bankName && <p className="text-sm">{vendor.bankName}</p>}
                {vendor.bankAccount && <p className="text-sm">A/C: {vendor.bankAccount}</p>}
                {vendor.bankIfsc && <p className="text-sm">IFSC: {vendor.bankIfsc}</p>}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────
// Edit Vendor Dialog
// ─────────────────────────────────────────────

function EditVendorDialog({ vendor }: { vendor: Vendor }) {
  const [open, setOpen] = useState(false);
  const updateVendor = useUpdateVendor();

  const [form, setForm] = useState({
    name: vendor.name,
    contactPerson: vendor.contactPerson ?? '',
    email: vendor.email ?? '',
    phone: vendor.phone,
    address: vendor.address ?? '',
    city: vendor.city ?? '',
    gstNumber: vendor.gstNumber ?? '',
    panNumber: vendor.panNumber ?? '',
    bankName: vendor.bankName ?? '',
    bankAccount: vendor.bankAccount ?? '',
    bankIfsc: vendor.bankIfsc ?? '',
    status: vendor.status,
  });

  const handleOpen = (isOpen: boolean) => {
    if (isOpen) {
      // Reset form to current vendor data each time dialog opens
      setForm({
        name: vendor.name,
        contactPerson: vendor.contactPerson ?? '',
        email: vendor.email ?? '',
        phone: vendor.phone,
        address: vendor.address ?? '',
        city: vendor.city ?? '',
        gstNumber: vendor.gstNumber ?? '',
        panNumber: vendor.panNumber ?? '',
        bankName: vendor.bankName ?? '',
        bankAccount: vendor.bankAccount ?? '',
        bankIfsc: vendor.bankIfsc ?? '',
        status: vendor.status,
      });
    }
    setOpen(isOpen);
  };

  const handleUpdate = async () => {
    if (!form.name || !form.phone) {
      toast.error('Name and phone are required');
      return;
    }
    try {
      await updateVendor.mutateAsync({
        id: vendor.id,
        data: {
          name: form.name,
          contactPerson: form.contactPerson || undefined,
          email: form.email || undefined,
          phone: form.phone,
          address: form.address || undefined,
          city: form.city || undefined,
          gstNumber: form.gstNumber || undefined,
          panNumber: form.panNumber || undefined,
          bankName: form.bankName || undefined,
          bankAccount: form.bankAccount || undefined,
          bankIfsc: form.bankIfsc || undefined,
          status: form.status as VendorStatus,
        },
      });
      toast.success('Vendor updated successfully');
      setOpen(false);
    } catch {
      toast.error('Failed to update vendor');
    }
  };

  const field = (key: keyof typeof form) => ({
    value: form[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [key]: e.target.value })),
  });

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" title="Edit vendor">
          <Pencil className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Vendor</DialogTitle>
          <DialogDescription>Update vendor information</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basic">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="kyc">KYC &amp; Bank</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vendor Name *</Label>
                <Input {...field('name')} placeholder="Enter vendor name" />
              </div>
              <div className="space-y-2">
                <Label>Contact Person</Label>
                <Input {...field('contactPerson')} placeholder="Contact person" />
              </div>
              <div className="space-y-2">
                <Label>City</Label>
                <Input {...field('city')} placeholder="City" />
              </div>
              <div className="space-y-2">
                <Label>Phone *</Label>
                <Input {...field('phone')} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => setForm(f => ({ ...f, status: v as VendorStatus }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="INACTIVE">Inactive</SelectItem>
                    <SelectItem value="BLACKLISTED">Blacklisted</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="contact" className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" {...field('email')} placeholder="vendor@example.com" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Address</Label>
                <Textarea
                  value={form.address}
                  onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                  placeholder="Full address"
                  rows={3}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="kyc" className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>GST Number</Label>
                <Input {...field('gstNumber')} placeholder="GST number" />
              </div>
              <div className="space-y-2">
                <Label>PAN Number</Label>
                <Input {...field('panNumber')} placeholder="PAN number" />
              </div>
              <div className="space-y-2">
                <Label>Bank Name</Label>
                <Input {...field('bankName')} placeholder="Bank name" />
              </div>
              <div className="space-y-2">
                <Label>Account Number</Label>
                <Input {...field('bankAccount')} placeholder="Account number" />
              </div>
              <div className="space-y-2">
                <Label>IFSC Code</Label>
                <Input {...field('bankIfsc')} placeholder="IFSC code" />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleUpdate} disabled={updateVendor.isPending}>
            {updateVendor.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────
// Delete Vendor Dialog
// ─────────────────────────────────────────────

function DeleteVendorDialog({ vendor }: { vendor: Vendor }) {
  const [open, setOpen] = useState(false);
  const deleteVendor = useDeleteVendor();

  const handleDelete = async () => {
    try {
      await deleteVendor.mutateAsync(vendor.id);
      toast.success(`${vendor.name} has been deleted`);
      setOpen(false);
    } catch {
      toast.error('Failed to delete vendor');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" title="Delete vendor" className="text-red-500 hover:text-red-700 hover:bg-red-50">
          <Trash2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Vendor</DialogTitle>
          <DialogDescription>
            This action cannot be undone. The vendor and all associated records will be permanently removed.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-800">
          You are about to delete <span className="font-semibold">{vendor.name}</span>.
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteVendor.isPending}
          >
            {deleteVendor.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Delete Vendor
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────
// Add Vendor Dialog
// ─────────────────────────────────────────────

function AddVendorDialog() {
  const [open, setOpen] = useState(false);
  const createVendor = useCreateVendor();
  const [form, setForm] = useState(EMPTY_FORM);

  const handleCreate = async () => {
    if (!form.name || !form.phone) {
      toast.error('Name and phone are required');
      return;
    }
    try {
      await createVendor.mutateAsync(form as any);
      toast.success('Vendor created successfully');
      setOpen(false);
      setForm(EMPTY_FORM);
    } catch {
      toast.error('Failed to create vendor');
    }
  };

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [key]: e.target.value })),
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Vendor
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Vendor</DialogTitle>
          <DialogDescription>Enter vendor details</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basic">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="kyc">KYC &amp; Bank</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vendor Name *</Label>
                <Input {...field('name')} placeholder="Enter vendor name" />
              </div>
              <div className="space-y-2">
                <Label>Contact Person</Label>
                <Input {...field('contactPerson')} placeholder="Contact person" />
              </div>
              <div className="space-y-2">
                <Label>City</Label>
                <Input {...field('city')} placeholder="City" />
              </div>
              <div className="space-y-2">
                <Label>Phone *</Label>
                <Input {...field('phone')} placeholder="+91 XXXXX XXXXX" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="contact" className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" {...field('email')} placeholder="vendor@example.com" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Address</Label>
                <Textarea
                  value={form.address}
                  onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                  placeholder="Full address"
                  rows={3}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="kyc" className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>GST Number</Label>
                <Input {...field('gstNumber')} placeholder="GST number" />
              </div>
              <div className="space-y-2">
                <Label>PAN Number</Label>
                <Input {...field('panNumber')} placeholder="PAN number" />
              </div>
              <div className="space-y-2">
                <Label>Bank Name</Label>
                <Input {...field('bankName')} placeholder="Bank name" />
              </div>
              <div className="space-y-2">
                <Label>Account Number</Label>
                <Input {...field('bankAccount')} placeholder="Account number" />
              </div>
              <div className="space-y-2">
                <Label>IFSC Code</Label>
                <Input {...field('bankIfsc')} placeholder="IFSC code" />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={createVendor.isPending}>
            {createVendor.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Add Vendor
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────

export function VendorManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const { data, isLoading } = useVendors({ search: searchTerm || undefined, limit: 50 });
  const { user } = useAuth();

  const vendors = (data?.data || []) as Vendor[];
  const canEdit = user?.role != null && ['ADMIN', 'MANAGEMENT'].includes(user.role);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Vendor Database</h2>
          <p className="text-gray-500">Manage vendor information and documentation</p>
        </div>
        {canEdit && <AddVendorDialog />}
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor Name</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendors.map((vendor) => (
                <TableRow key={vendor.id}>
                  <TableCell className="font-medium">{vendor.name}</TableCell>
                  <TableCell>{vendor.city || '—'}</TableCell>
                  <TableCell>{vendor.contactPerson || '—'}</TableCell>
                  <TableCell><StarRating rating={vendor.rating} /></TableCell>
                  <TableCell>
                    <Badge className={STATUS_COLORS[vendor.status]}>{vendor.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <VendorDetailDialog vendor={vendor} />
                      {canEdit && (
                        <>
                          <EditVendorDialog vendor={vendor} />
                          <DeleteVendorDialog vendor={vendor} />
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {vendors.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-400">
                    No vendors found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle>Total Vendors</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">{vendors.length}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Active</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              {vendors.filter(v => v.status === 'ACTIVE').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Avg Rating</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">
              {vendors.length > 0
                ? (vendors.reduce((s, v) => s + v.rating, 0) / vendors.length).toFixed(1)
                : '0'}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
