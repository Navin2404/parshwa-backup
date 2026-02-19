import type { Metadata } from 'next';
import { LabourTracking } from '@/components/erp/LabourTracking';

export const metadata: Metadata = { title: 'Labour Tracking' };

export default function LabourPage() {
  return <LabourTracking />;
}
