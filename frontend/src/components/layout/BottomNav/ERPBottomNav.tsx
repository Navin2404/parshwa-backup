'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ShoppingCart, Package, CreditCard,
  Users, FileText, Truck, HardHat, TrendingUp, Menu, X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import { cn } from '@/lib/utils/cn';

const MAIN_NAV = [
  { id: 'dashboard', label: 'Dashboard', href: '/erp/dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', href: '/erp/orders', icon: ShoppingCart },
  { id: 'inventory', label: 'Inventory', href: '/erp/inventory', icon: Package },
  { id: 'payments', label: 'Payments', href: '/erp/payments', icon: CreditCard },
];

const ALL_NAV = [
  { id: 'dashboard', label: 'Dashboard', href: '/erp/dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Order Management', href: '/erp/orders', icon: ShoppingCart },
  { id: 'vendors', label: 'Vendor Database', href: '/erp/vendors', icon: Users },
  { id: 'inventory', label: 'Inventory Tracking', href: '/erp/inventory', icon: Package },
  { id: 'invoicing', label: 'Invoicing & Delivery', href: '/erp/invoicing', icon: FileText },
  { id: 'logistics', label: 'Logistics & Tracking', href: '/erp/logistics', icon: Truck },
  { id: 'labour', label: 'Labour Tracking', href: '/erp/labour', icon: HardHat },
  { id: 'payments', label: 'Payments', href: '/erp/payments', icon: CreditCard },
  { id: 'capital', label: 'Working Capital', href: '/erp/capital', icon: TrendingUp },
];

export function ERPBottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <>
      {/* Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="grid grid-cols-5 h-16">
          {MAIN_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 transition-colors',
                  isActive
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50',
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium leading-none">{item.label}</span>
              </Link>
            );
          })}

          {/* More Sheet Trigger */}
          <button
            onClick={() => setSheetOpen(true)}
            className="flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors"
          >
            <Menu className="h-5 w-5" />
            <span className="text-xs font-medium leading-none">More</span>
          </button>
        </div>
      </div>

      {/* More Sheet */}
      {sheetOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sheet Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
              <div>
                <h3 className="font-semibold text-gray-900">All Modules</h3>
                {user && (
                  <p className="text-xs text-gray-500 mt-0.5">
                    Logged in as{' '}
                    <span className="font-medium">{user.profile?.firstName ?? user.email}</span>
                  </p>
                )}
              </div>
              <button
                onClick={() => setSheetOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Grid of modules */}
            <div className="grid grid-cols-2 gap-3 p-4">
              {ALL_NAV.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setSheetOpen(false)}
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-xl text-center transition-all border-2',
                      isActive
                        ? 'bg-blue-50 text-blue-600 border-blue-200 font-semibold'
                        : 'bg-gray-50 text-gray-700 border-transparent hover:border-gray-200',
                    )}
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-xs font-medium leading-tight">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
