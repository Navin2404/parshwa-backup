import type { Metadata } from 'next';
import { InventoryTracking } from '@/components/erp/InventoryTracking';

export const metadata: Metadata = { title: 'Inventory Tracking' };

export default function InventoryPage() {
  return <InventoryTracking />;
}
