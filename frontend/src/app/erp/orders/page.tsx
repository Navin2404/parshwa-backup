import type { Metadata } from 'next';
import { OrderManagement } from '@/components/erp/OrderManagement';

export const metadata: Metadata = { title: 'Order Management' };

export default function OrdersPage() {
  return <OrderManagement />;
}
