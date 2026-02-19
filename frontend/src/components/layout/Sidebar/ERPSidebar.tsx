'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ShoppingCart, Users, Package,
  FileText, Truck, HardHat, CreditCard, TrendingUp,
  Settings, LogOut,
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { ROLE_LABELS, ROLE_COLORS } from '@/lib/constants/roles';
import { cn } from '@/lib/utils/cn';
import type { UserRole } from '@/lib/types/user.types';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/erp/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'MANAGEMENT', 'SALES', 'OPERATIONS'] },
  { id: 'orders', label: 'Order Management', href: '/erp/orders', icon: ShoppingCart, roles: ['ADMIN', 'MANAGEMENT', 'SALES'] },
  { id: 'vendors', label: 'Vendor Database', href: '/erp/vendors', icon: Users, roles: ['ADMIN', 'MANAGEMENT', 'OPERATIONS'] },
  { id: 'inventory', label: 'Inventory Tracking', href: '/erp/inventory', icon: Package, roles: ['ADMIN', 'MANAGEMENT', 'OPERATIONS'] },
  { id: 'invoicing', label: 'Invoicing & Delivery', href: '/erp/invoicing', icon: FileText, roles: ['ADMIN', 'MANAGEMENT', 'SALES'] },
  { id: 'logistics', label: 'Logistics & Tracking', href: '/erp/logistics', icon: Truck, roles: ['ADMIN', 'MANAGEMENT', 'OPERATIONS'] },
  { id: 'labour', label: 'Labour Tracking', href: '/erp/labour', icon: HardHat, roles: ['ADMIN', 'MANAGEMENT', 'OPERATIONS'] },
  { id: 'payments', label: 'Payments', href: '/erp/payments', icon: CreditCard, roles: ['ADMIN', 'MANAGEMENT', 'SALES'] },
  { id: 'capital', label: 'Working Capital', href: '/erp/capital', icon: TrendingUp, roles: ['ADMIN', 'MANAGEMENT'] },
];

export function ERPSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const filteredNav = NAV_ITEMS.filter((item) => user && item.roles.includes(user.role));

  return (
    <div className="hidden md:flex fixed inset-y-0 left-0 w-64 flex-col bg-white border-r border-gray-200 z-30">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="font-bold text-xl text-blue-600">Parshwa</h1>
        <p className="text-sm text-gray-500">Ply & Glass Management</p>
      </div>

      {/* Role Badge */}
      {user && (
        <div className="px-4 py-3 border-b border-gray-100">
          <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-1.5">Current Role</p>
          <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-semibold', ROLE_COLORS[user.role])}>
            {ROLE_LABELS[user.role]}
          </span>
        </div>
      )}

      {/* Nav Items */}
      <div className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-0.5">
          {filteredNav.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                )}
              >
                <Icon className={cn('h-4 w-4 flex-shrink-0', isActive ? 'text-blue-600' : 'text-gray-400')} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom — Settings & Logout */}
      <div className="border-t border-gray-200 p-3 space-y-0.5">
        <Link
          href="/dashboard/settings"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <Settings className="h-4 w-4 text-gray-400 flex-shrink-0" />
          Settings
        </Link>
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          Logout
        </button>
      </div>
    </div>
  );
}
