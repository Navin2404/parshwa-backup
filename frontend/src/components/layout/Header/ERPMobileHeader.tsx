'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';

const PAGE_TITLES: Record<string, string> = {
  '/erp/dashboard': 'Dashboard',
  '/erp/orders': 'Order Management',
  '/erp/vendors': 'Vendor Database',
  '/erp/inventory': 'Inventory Tracking',
  '/erp/invoicing': 'Invoicing & Delivery',
  '/erp/logistics': 'Logistics Tracking',
  '/erp/labour': 'Labour Tracking',
  '/erp/payments': 'Payment Management',
  '/erp/capital': 'Working Capital',
};

export function ERPMobileHeader() {
  const pathname = usePathname();
  const { user } = useAuth();
  const title = PAGE_TITLES[pathname] ?? 'ERP';

  return (
    <header className="md:hidden sticky top-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-xs">P</span>
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">{title}</p>
          <p className="text-xs text-gray-500">Parshwa Ply & Glass</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
        </button>
        {user && (
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-xs font-bold text-blue-700">
              {user.profile?.firstName?.[0] ?? user.email[0].toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
