'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Truck,
  FileText,
  BarChart3,
  Store,
  LogOut,
  Settings,
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { cn } from '@/lib/utils/cn';
import type { UserRole } from '@/lib/types/user.types';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    roles: ['ADMIN', 'MANAGEMENT', 'SALES', 'OPERATIONS'],
  },
  {
    label: 'Orders',
    href: '/admin/orders',
    icon: ShoppingCart,
    roles: ['ADMIN', 'MANAGEMENT'],
  },
  {
    label: 'My Orders',
    href: '/sales/orders',
    icon: ShoppingCart,
    roles: ['SALES'],
  },
  {
    label: 'Customers',
    href: '/sales/customers',
    icon: Users,
    roles: ['ADMIN', 'MANAGEMENT', 'SALES'],
  },
  {
    label: 'Inventory',
    href: '/operations/inventory',
    icon: Package,
    roles: ['ADMIN', 'MANAGEMENT', 'OPERATIONS'],
  },
  {
    label: 'Vendors',
    href: '/operations/vendors',
    icon: Store,
    roles: ['ADMIN', 'MANAGEMENT', 'OPERATIONS'],
  },
  {
    label: 'Logistics',
    href: '/operations/logistics',
    icon: Truck,
    roles: ['ADMIN', 'MANAGEMENT', 'OPERATIONS'],
  },
  {
    label: 'Invoices',
    href: '/sales/invoices',
    icon: FileText,
    roles: ['ADMIN', 'MANAGEMENT', 'SALES'],
  },
  {
    label: 'Reports',
    href: '/admin/reports',
    icon: BarChart3,
    roles: ['ADMIN', 'MANAGEMENT'],
  },
  {
    label: 'Users',
    href: '/admin/users',
    icon: Settings,
    roles: ['ADMIN'],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const filteredNav = NAV_ITEMS.filter(
    (item) => user && item.roles.includes(user.role),
  );

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 flex-col bg-slate-900 border-r border-slate-800 z-30">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-black text-white">P</span>
        </div>
        <div className="min-w-0">
          <p className="text-white font-semibold text-sm truncate">Parshwa</p>
          <p className="text-slate-400 text-xs truncate">Ply & Glass</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {filteredNav.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800',
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Info + Logout */}
      <div className="p-3 border-t border-slate-800">
        {user && (
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-semibold text-slate-200">
                {user.profile?.firstName?.[0] ?? user.email[0].toUpperCase()}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-white text-xs font-medium truncate">
                {user.profile
                  ? `${user.profile.firstName} ${user.profile.lastName}`
                  : user.email}
              </p>
              <p className="text-slate-500 text-xs truncate capitalize">
                {user.role.toLowerCase().replace('_', ' ')}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
