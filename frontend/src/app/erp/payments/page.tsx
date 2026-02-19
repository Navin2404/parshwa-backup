import type { Metadata } from 'next';
import { PaymentManagement } from '@/components/erp/PaymentManagement';

export const metadata: Metadata = { title: 'Payment Management' };

export default function PaymentsPage() {
  return <PaymentManagement />;
}
