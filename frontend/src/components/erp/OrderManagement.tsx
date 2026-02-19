'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Plus, Eye, Download, Filter } from 'lucide-react';
import { mockOrders } from '@/lib/data/mockData';

export function OrderManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Approved': return 'bg-yellow-100 text-yellow-800';
      case 'Raised': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-800';
      case 'Partial': return 'bg-orange-100 text-orange-800';
      case 'Pending': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Order Management</h2>
          <p className="text-sm md:text-base text-gray-500">Track and manage all customer orders</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Order
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Order</DialogTitle>
              <DialogDescription>Enter order details to create a new order</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>Customer Name</Label>
                <Input placeholder="Enter customer name" />
              </div>
              <div className="space-y-2">
                <Label>Designer Name</Label>
                <Input placeholder="Enter designer name" />
              </div>
              <div className="space-y-2">
                <Label>City</Label>
                <Input placeholder="Enter city" />
              </div>
              <div className="space-y-2">
                <Label>Total Amount</Label>
                <Input type="number" placeholder="Enter amount" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Materials Required</Label>
                <Input placeholder="Enter materials" />
              </div>
              <div className="space-y-2">
                <Label>Payment Terms</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select terms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="100advance">100% Advance</SelectItem>
                    <SelectItem value="50-50">50% Advance, 50% on Delivery</SelectItem>
                    <SelectItem value="30days">30 Days Credit</SelectItem>
                    <SelectItem value="ondelivery">100% on Delivery</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Expected Delivery Date</Label>
                <Input type="date" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline">Cancel</Button>
              <Button>Create Order</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by order ID or customer name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Status</SelectItem>
                  <SelectItem value="Raised">Raised</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All Orders ({mockOrders.length})</TabsTrigger>
              <TabsTrigger value="active">Active ({mockOrders.filter(o => o.status !== 'Delivered').length})</TabsTrigger>
              <TabsTrigger value="delivered">Delivered ({mockOrders.filter(o => o.status === 'Delivered').length})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-4">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Designer</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.customerName}</TableCell>
                        <TableCell>{order.designer}</TableCell>
                        <TableCell>{order.city}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                        </TableCell>
                        <TableCell>₹{(order.totalAmount / 1000).toFixed(0)}K</TableCell>
                        <TableCell>
                          <Badge className={getPaymentStatusColor(order.paymentStatus)}>
                            {order.paymentStatus}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setSelectedOrder(order)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl">
                              <DialogHeader>
                                <DialogTitle>Order Details - {order.id}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-500">Customer Name</Label>
                                    <p className="font-medium">{order.customerName}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Designer</Label>
                                    <p className="font-medium">{order.designer}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">City</Label>
                                    <p className="font-medium">{order.city}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Enquiry Date</Label>
                                    <p className="font-medium">{order.enquiryDate}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">PI Number</Label>
                                    <p className="font-medium">{order.piNumber}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">PO Number</Label>
                                    <p className="font-medium">{order.poNumber}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Status</Label>
                                    <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Delivery Date</Label>
                                    <p className="font-medium">{order.deliveryDate}</p>
                                  </div>
                                </div>
                                
                                <div>
                                  <Label className="text-gray-500">Materials</Label>
                                  <div className="flex flex-wrap gap-2 mt-2">
                                    {order.materials.map((material, idx) => (
                                      <Badge key={idx} variant="outline">{material}</Badge>
                                    ))}
                                  </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                                  <div>
                                    <Label className="text-gray-500">Total Amount</Label>
                                    <p className="text-xl font-bold">₹{(order.totalAmount / 1000).toFixed(0)}K</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Paid Amount</Label>
                                    <p className="text-xl font-bold text-green-600">₹{(order.paidAmount / 1000).toFixed(0)}K</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500">Due Amount</Label>
                                    <p className="text-xl font-bold text-red-600">₹{(order.dueAmount / 1000).toFixed(0)}K</p>
                                  </div>
                                </div>

                                <div>
                                  <Label className="text-gray-500">Payment Terms</Label>
                                  <p className="font-medium">{order.paymentTerms}</p>
                                </div>

                                <div className="flex gap-2 pt-4">
                                  <Button variant="outline">
                                    <Download className="mr-2 h-4 w-4" />
                                    Download PI
                                  </Button>
                                  <Button variant="outline">
                                    <Download className="mr-2 h-4 w-4" />
                                    Download PO
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="active" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Delivery Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.filter(o => o.status !== 'Delivered').map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                      </TableCell>
                      <TableCell>₹{(order.totalAmount / 1000).toFixed(0)}K</TableCell>
                      <TableCell>{order.deliveryDate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="delivered" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Delivered On</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Payment Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.filter(o => o.status === 'Delivered').map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell>{order.deliveryDate}</TableCell>
                      <TableCell>₹{(order.totalAmount / 1000).toFixed(0)}K</TableCell>
                      <TableCell>
                        <Badge className={getPaymentStatusColor(order.paymentStatus)}>
                          {order.paymentStatus}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}