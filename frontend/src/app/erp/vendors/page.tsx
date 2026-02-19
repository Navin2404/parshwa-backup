import type { Metadata } from 'next';
import { VendorManagement } from '@/components/erp/VendorManagement';

export const metadata: Metadata = { title: 'Vendor Database' };

export default function VendorsPage() {
  return <VendorManagement />;
}
