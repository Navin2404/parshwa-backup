import type { Metadata } from 'next';
import { WorkingCapital } from '@/components/erp/WorkingCapital';

export const metadata: Metadata = { title: 'Working Capital' };

export default function CapitalPage() {
  return <WorkingCapital />;
}
