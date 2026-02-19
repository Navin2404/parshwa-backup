'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Users, Settings, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { cn } from '@/lib/utils/cn';

const NAV_ITEMS = [
  { label: 'Overview', href: '/super-admin', icon: LayoutDashboard, exact: true },
  { label: 'User Management', href: '/super-admin/users', icon: Users },
  { label: 'Settings', href: '/super-admin/settings', icon: Settings },
];

export function SuperAdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 flex-col z-30 bg-violet-950 border-r border-violet-900">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-violet-900">
        <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center flex-shrink-0">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-white font-bold text-sm truncate">Super Admin</p>
          <p className="text-violet-400 text-xs truncate">Parshwa Ply & Glass</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-violet-600 text-white'
                  : 'text-violet-300 hover:text-white hover:bg-violet-900',
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="p-3 border-t border-violet-900">
        {user && (
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-violet-700 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-white">
                {user.profile?.firstName?.[0] ?? user.email[0].toUpperCase()}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-white text-xs font-medium truncate">
                {user.profile
                  ? `${user.profile.firstName} ${user.profile.lastName}`
                  : user.email}
              </p>
              <p className="text-violet-400 text-xs">Super Administrator</p>
            </div>
          </div>
        )}
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-violet-300 hover:text-red-400 hover:bg-violet-900 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
