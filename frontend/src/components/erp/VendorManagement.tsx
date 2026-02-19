'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Plus, Eye, Star, MapPin, Phone, Mail, FileText, CreditCard } from 'lucide-react';
import { mockVendors } from '@/lib/data/mockData';
import { Textarea } from '@/components/ui/textarea';

export function VendorManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVendor, setSelectedVendor] = useState<any>(null);

  const filteredVendors = mockVendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getKycStatusColor = (status: string) => {
    return status === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800';
  };

  const renderRating = (rating: number) => {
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
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Vendor Database</h2>
          <p className="text-gray-500">Manage vendor information and KYC documentation</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Vendor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Vendor</DialogTitle>
              <DialogDescription>Enter vendor details and upload KYC documents</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <Tabs defaultValue="basic">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="contact">Contact Details</TabsTrigger>
                  <TabsTrigger value="kyc">KYC Documents</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Vendor Name</Label>
                      <Input placeholder="Enter vendor name" />
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Input placeholder="e.g., Plywood Manufacturer" />
                    </div>
                    <div className="space-y-2">
                      <Label>City</Label>
                      <Input placeholder="Enter city" />
                    </div>
                    <div className="space-y-2">
                      <Label>Contact Person</Label>
                      <Input placeholder="Enter contact person name" />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="contact" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input type="email" placeholder="vendor@example.com" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <Label>Address</Label>
                      <Textarea placeholder="Enter complete address" rows={3} />
                    </div>
                    <div className="space-y-2">
                      <Label>Bank Name</Label>
                      <Input placeholder="Enter bank name" />
                    </div>
                    <div className="space-y-2">
                      <Label>Account Number</Label>
                      <Input placeholder="Enter account number" />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="kyc" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>GST Number</Label>
                      <Input placeholder="Enter GST number" />
                    </div>
                    <div className="space-y-2">
                      <Label>PAN Card Number</Label>
                      <Input placeholder="Enter PAN number" />
                    </div>
                    <div className="space-y-2">
                      <Label>Upload GST Certificate</Label>
                      <Input type="file" />
                    </div>
                    <div className="space-y-2">
                      <Label>Upload PAN Card</Label>
                      <Input type="file" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <Label>Upload Other Documents</Label>
                      <Input type="file" multiple />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline">Cancel</Button>
              <Button>Add Vendor</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search vendors by name, category, or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>KYC Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredVendors.map((vendor) => (
                <TableRow key={vendor.id}>
                  <TableCell className="font-medium">{vendor.name}</TableCell>
                  <TableCell>{vendor.category}</TableCell>
                  <TableCell>{vendor.city}</TableCell>
                  <TableCell>{vendor.contactPerson}</TableCell>
                  <TableCell>{renderRating(vendor.rating)}</TableCell>
                  <TableCell>
                    <Badge className={getKycStatusColor(vendor.kycStatus)}>
                      {vendor.kycStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedVendor(vendor)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>{vendor.name}</DialogTitle>
                          <DialogDescription>{vendor.category}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center gap-2 text-gray-600">
                                <MapPin className="h-4 w-4" />
                                <div>
                                  <p className="text-xs text-gray-500">Location</p>
                                  <p className="font-medium text-gray-900">{vendor.city}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Phone className="h-4 w-4" />
                                <div>
                                  <p className="text-xs text-gray-500">Phone</p>
                                  <p className="font-medium text-gray-900">{vendor.phone}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Mail className="h-4 w-4" />
                                <div>
                                  <p className="text-xs text-gray-500">Email</p>
                                  <p className="font-medium text-gray-900">{vendor.email}</p>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div>
                                <p className="text-xs text-gray-500">Contact Person</p>
                                <p className="font-medium text-gray-900">{vendor.contactPerson}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Rating</p>
                                {renderRating(vendor.rating)}
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">KYC Status</p>
                                <Badge className={getKycStatusColor(vendor.kycStatus)}>
                                  {vendor.kycStatus}
                                </Badge>
                              </div>
                            </div>
                          </div>

                          <div>
                            <p className="text-xs text-gray-500 mb-2">Address</p>
                            <p className="text-sm text-gray-900">{vendor.address}</p>
                          </div>

                          <div className="border-t pt-4">
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <FileText className="h-4 w-4" />
                              KYC Documentation
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="p-3 bg-gray-50 rounded-lg">
                                <p className="text-xs text-gray-500">GST Number</p>
                                <p className="font-medium text-sm">{vendor.gstNumber}</p>
                              </div>
                              <div className="p-3 bg-gray-50 rounded-lg">
                                <p className="text-xs text-gray-500">PAN Card</p>
                                <p className="font-medium text-sm">{vendor.panCard}</p>
                              </div>
                            </div>
                          </div>

                          <div className="border-t pt-4">
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <CreditCard className="h-4 w-4" />
                              Banking Details
                            </h4>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-sm">{vendor.bankDetails}</p>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-4">
                            <Button variant="outline" className="flex-1">Edit Details</Button>
                            <Button variant="outline" className="flex-1">View Documents</Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Vendors</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{mockVendors.length}</p>
            <p className="text-sm text-gray-500 mt-1">Across all categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>KYC Verified</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              {mockVendors.filter(v => v.kycStatus === 'Verified').length}
            </p>
            <p className="text-sm text-gray-500 mt-1">Ready for transactions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Average Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">
              {(mockVendors.reduce((sum, v) => sum + v.rating, 0) / mockVendors.length).toFixed(1)}
            </p>
            <p className="text-sm text-gray-500 mt-1">Overall vendor quality</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
