'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Truck, MapPin, Clock, CheckCircle, Loader2 } from 'lucide-react';
import { useOrders } from '@/lib/hooks/useOrders';
import type { Order } from '@/lib/types/order.types';

const DELIVERY_STATUSES = ['READY_FOR_DISPATCH', 'DISPATCHED', 'DELIVERED'] as const;

export function LogisticsTracking() {
  const { data, isLoading } = useOrders({ limit: 100 });
  const allOrders = (data?.data || []) as Order[];

  const deliveryOrders = allOrders.filter(o =>
    DELIVERY_STATUSES.includes(o.status as any)
  );

  const activeCount = deliveryOrders.filter(o => o.status === 'DISPATCHED').length;
  const readyCount = deliveryOrders.filter(o => o.status === 'READY_FOR_DISPATCH').length;
  const deliveredCount = deliveryOrders.filter(o => o.status === 'DELIVERED').length;

  if (isLoading) {
    return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-gray-400" /></div>;
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold">Logistics & Vehicle Tracking</h2>
        <p className="text-gray-500">Real-time tracking of deliveries and vehicles</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">In Transit</CardTitle>
            <Truck className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{activeCount}</div>
            <p className="text-xs text-gray-500 mt-1">Active deliveries</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Ready for Dispatch</CardTitle>
            <MapPin className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{readyCount}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting dispatch</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Delivered</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{deliveredCount}</div>
            <p className="text-xs text-gray-500 mt-1">Completed</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Delivery Tracking</CardTitle>
          <CardDescription>Orders in the delivery pipeline</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order No.</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Delivery Address</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveryOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>{order.customer?.name || '—'}</TableCell>
                  <TableCell className="max-w-[200px] truncate">{order.deliveryAddress || '—'}</TableCell>
                  <TableCell>₹{order.totalAmount.toLocaleString('en-IN')}</TableCell>
                  <TableCell>
                    {order.status === 'DELIVERED' ? (
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Delivered
                      </Badge>
                    ) : order.status === 'DISPATCHED' ? (
                      <Badge className="bg-blue-100 text-blue-800">
                        <Clock className="h-3 w-3 mr-1" />
                        In Transit
                      </Badge>
                    ) : (
                      <Badge className="bg-yellow-100 text-yellow-800">
                        Ready
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>{new Date(order.updatedAt).toLocaleDateString('en-IN')}</TableCell>
                </TableRow>
              ))}
              {deliveryOrders.length === 0 && (
                <TableRow><TableCell colSpan={6} className="text-center py-8 text-gray-400">No delivery orders found</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Delivery Zones</CardTitle>
            <CardDescription>Coverage and delivery method</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-green-900">Ahmedabad City</h4>
                  <Badge className="bg-green-600 text-white">In-house</Badge>
                </div>
                <p className="text-sm text-green-700">Own delivery fleet - Same day delivery available</p>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-blue-900">Within 300km Radius</h4>
                  <Badge className="bg-blue-600 text-white">In-house</Badge>
                </div>
                <p className="text-sm text-blue-700">Gandhinagar, Vadodara, Rajkot, Surat - 1-2 day delivery</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-purple-900">Beyond 300km</h4>
                  <Badge className="bg-purple-600 text-white">Vendor Managed</Badge>
                </div>
                <p className="text-sm text-purple-700">Outsourced logistics - 3-5 day delivery</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>WhatsApp Notifications</CardTitle>
            <CardDescription>Automated customer updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Truck className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Dispatch Notification</p>
                  <p className="text-xs text-gray-500">Sent when order leaves warehouse with vehicle details</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Live Location Updates</p>
                  <p className="text-xs text-gray-500">Real-time tracking link shared with customer</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="h-4 w-4 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Approaching Delivery</p>
                  <p className="text-xs text-gray-500">Alert sent 30 minutes before arrival</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Delivery OTP</p>
                  <p className="text-xs text-gray-500">One-time password for delivery verification</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
