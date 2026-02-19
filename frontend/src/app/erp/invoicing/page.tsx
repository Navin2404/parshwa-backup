import type { Metadata } from 'next';
import { InvoicingDelivery } from '@/components/erp/InvoicingDelivery';

export const metadata: Metadata = { title: 'Invoicing & Delivery' };

export default function InvoicingPage() {
  return <InvoicingDelivery />;
}
