import type { Metadata } from 'next';
import { LandingPage } from '@/components/landing/LandingPage';

export const metadata: Metadata = {
  title: 'Parshwa Ply & Glass – Premium Building Materials Since 2011',
};

export default function HomePage() {
  return <LandingPage />;
}
