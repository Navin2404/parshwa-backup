'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Users, Settings, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { cn } from '@/lib/utils/cn';

const BOTTOM_NAV = [
  { label: 'Overview', href: '/super-admin', icon: LayoutDashboard, exact: true },
  { label: 'Users', href: '/super-admin/users', icon: Users },
  { label: 'Settings', href: '/super-admin/settings', icon: Settings },
];

export function SuperAdminMobileHeader() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <>
      {/* Top Header */}
      <header className="md:hidden sticky top-0 z-20 bg-violet-950 border-b border-violet-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-semibold text-sm">Super Admin</span>
        </div>
        <button
          onClick={() => logout()}
          className="p-2 text-violet-400 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </header>

      {/* Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-20 bg-violet-950 border-t border-violet-900 flex">
        {BOTTOM_NAV.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors',
                isActive ? 'text-violet-300' : 'text-violet-500 hover:text-violet-300',
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
