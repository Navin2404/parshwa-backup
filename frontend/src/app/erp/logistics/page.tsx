import type { Metadata } from 'next';
import { LogisticsTracking } from '@/components/erp/LogisticsTracking';

export const metadata: Metadata = { title: 'Logistics Tracking' };

export default function LogisticsPage() {
  return <LogisticsTracking />;
}
