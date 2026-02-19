'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { FileText, Truck, CheckCircle, Clock, Package, Send } from 'lucide-react';
import { mockInvoices } from '@/lib/data/mockData';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { toast } from 'sonner';

export function InvoicingDelivery() {
  const [otpValue, setOtpValue] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'In Transit': return 'bg-blue-100 text-blue-800';
      case 'Preparing': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleVerifyOTP = () => {
    if (selectedInvoice && otpValue === selectedInvoice.deliveryOtp) {
      toast.success('Delivery verified successfully!');
      setOtpValue('');
    } else {
      toast.error('Invalid OTP. Please try again.');
    }
  };

  const handleSendWhatsApp = (invoice: any) => {
    toast.success(`Delivery notification sent to customer via WhatsApp`);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Invoicing & Delivery Management</h2>
        <p className="text-gray-500">Track invoices, delivery challans, and logistics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Invoices</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockInvoices.length}</div>
            <p className="text-xs text-gray-500 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">In Transit</CardTitle>
            <Truck className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {mockInvoices.filter(i => i.status === 'In Transit').length}
            </div>
            <p className="text-xs text-gray-500 mt-1">Active deliveries</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Delivered</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {mockInvoices.filter(i => i.status === 'Delivered').length}
            </div>
            <p className="text-xs text-gray-500 mt-1">OTP verified</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Preparing</CardTitle>
            <Package className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {mockInvoices.filter(i => i.status === 'Preparing').length}
            </div>
            <p className="text-xs text-gray-500 mt-1">Being packed</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoice & Delivery Tracker</CardTitle>
          <CardDescription>Monitor all invoices and delivery status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Challan No.</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Dispatch Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>OTP Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>{invoice.customerName}</TableCell>
                  <TableCell>{invoice.challanNumber}</TableCell>
                  <TableCell>
                    {invoice.vehicleNumber || (
                      <span className="text-gray-400 text-sm">Not assigned</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {invoice.dispatchDate || (
                      <span className="text-gray-400 text-sm">Pending</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {invoice.otpVerified ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-gray-400" />
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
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
                            <DialogDescription>{invoice.id}</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="text-gray-500">Customer Name</Label>
                                <p className="font-medium">{invoice.customerName}</p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Order ID</Label>
                                <p className="font-medium">{invoice.orderId}</p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Invoice Date</Label>
                                <p className="font-medium">{invoice.invoiceDate}</p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Amount</Label>
                                <p className="font-medium">₹{(invoice.amount / 1000).toFixed(0)}K</p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Challan Number</Label>
                                <p className="font-medium">{invoice.challanNumber}</p>
                              </div>
                              <div>
                                <Label className="text-gray-500">Status</Label>
                                <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
                              </div>
                            </div>

                            {invoice.vehicleNumber && (
                              <div className="p-4 bg-blue-50 rounded-lg">
                                <h4 className="font-semibold mb-2 flex items-center gap-2">
                                  <Truck className="h-4 w-4" />
                                  Logistics Information
                                </h4>
                                <div className="grid grid-cols-2 gap-3">
                                  <div>
                                    <Label className="text-gray-500 text-xs">Vehicle Number</Label>
                                    <p className="font-medium">{invoice.vehicleNumber}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-500 text-xs">Dispatch Date</Label>
                                    <p className="font-medium">{invoice.dispatchDate}</p>
                                  </div>
                                  {invoice.deliveryDate && (
                                    <div>
                                      <Label className="text-gray-500 text-xs">Delivery Date</Label>
                                      <p className="font-medium">{invoice.deliveryDate}</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                            {!invoice.otpVerified && invoice.status === 'In Transit' && (
                              <div className="p-4 bg-yellow-50 rounded-lg">
                                <h4 className="font-semibold mb-3">Verify Delivery OTP</h4>
                                <p className="text-sm text-gray-600 mb-3">
                                  Customer OTP: <span className="font-mono font-bold">{invoice.deliveryOtp}</span>
                                </p>
                                <div className="space-y-3">
                                  <div>
                                    <Label>Enter OTP received from customer</Label>
                                    <div className="mt-2 flex justify-center">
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

                            {invoice.otpVerified && (
                              <div className="p-4 bg-green-50 rounded-lg">
                                <div className="flex items-center gap-2 text-green-800">
                                  <CheckCircle className="h-5 w-5" />
                                  <span className="font-semibold">Delivery Verified Successfully</span>
                                </div>
                                <p className="text-sm text-green-700 mt-1">
                                  Delivered on {invoice.deliveryDate}
                                </p>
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

                      {invoice.status !== 'Preparing' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSendWhatsApp(invoice)}
                        >
                          <Send className="h-4 w-4 text-green-600" />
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Delivery Timeline</CardTitle>
            <CardDescription>Recent delivery activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="font-medium text-sm">INV-2026-001 Delivered</p>
                  <p className="text-xs text-gray-500">OTP verified - Elegant Interiors</p>
                  <p className="text-xs text-gray-400">2026-02-10, 3:45 PM</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="font-medium text-sm">INV-2026-002 In Transit</p>
                  <p className="text-xs text-gray-500">Vehicle: MH-12-CD-5678</p>
                  <p className="text-xs text-gray-400">Dispatched: 2026-02-12, 9:00 AM</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="font-medium text-sm">INV-2026-003 Preparing</p>
                  <p className="text-xs text-gray-500">Luxury Living Interiors</p>
                  <p className="text-xs text-gray-400">Expected dispatch: 2026-02-14</p>
                </div>
              </div>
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
                <p className="text-xs text-gray-600">Sent when order is dispatched with vehicle details</p>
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
    </div>
  );
}
