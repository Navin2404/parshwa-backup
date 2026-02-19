import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: 'Parshwa Ply & Glass',
    template: '%s | Parshwa Ply & Glass',
  },
  description:
    'Premium plywood, glass, veneers, and laminates. Authorized dealer for Greenply, Century, Saint-Gobain and more.',
  keywords: ['plywood', 'glass', 'laminates', 'veneers', 'building materials', 'Mumbai'],
  openGraph: {
    title: 'Parshwa Ply & Glass',
    description: 'Premium building materials since 2011.',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'Parshwa Ply & Glass',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <QueryProvider>
          {children}
          <Toaster position="top-right" richColors />
        </QueryProvider>
      </body>
    </html>
  );
}
