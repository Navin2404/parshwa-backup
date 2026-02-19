import type { Metadata } from 'next';
import { CreateOrderForm } from '@/components/erp/CreateOrderForm';

export const metadata: Metadata = { title: 'Create Order' };

export default function CreateOrderPage() {
  return <CreateOrderForm />;
}
